"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { getMotion, onMotion } from "@/lib/motion";

const GRIP = 0.12; // bagian jarak yang dikejar tiap frame; 1 = langsung sampai, bawaan Lenis 0.1

/**
 * Melembutkan gulir roda mouse, sedikit di bawah bawaan Lenis. Sentuhan, keyboard, dan tautan di dalam halaman tetap milik browser.
 * Mati kalau perangkatnya minta gerak dikurangi, dan tidur sendiri saat halamannya diam.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | undefined;
    const follow = () => {
      if (getMotion() === "still") lenis = void lenis?.destroy();
      else lenis ??= new Lenis({ autoRaf: true, lerp: GRIP });
    };
    follow();
    const off = onMotion(follow);
    // menekan apa pun menghentikan sisa luncurannya, supaya tidak berebut dengan tautan atau scrollbar yang ditarik
    const stop = () => { if (lenis?.isScrolling === "smooth") lenis.reset(); };
    addEventListener("pointerdown", stop, true);
    return () => {
      off();
      removeEventListener("pointerdown", stop, true);
      lenis?.destroy();
    };
  }, []);
  return null;
}
