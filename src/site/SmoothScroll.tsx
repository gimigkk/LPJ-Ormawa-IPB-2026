"use client";

import type Lenis from "lenis";
import { useEffect } from "react";
import { getMotion, onMotion } from "@/lib/motion";

const GRIP = 0.12; // bagian jarak yang dikejar tiap frame; 1 = langsung sampai, bawaan Lenis 0.1

/**
 * Melembutkan gulir roda mouse, sedikit di bawah bawaan Lenis. Sentuhan, keyboard, dan tautan di dalam halaman tetap milik browser.
 * Mati kalau perangkatnya minta gerak dikurangi, dan tidur sendiri saat halamannya diam.
 * Di HP tidak dipasang sama sekali: Lenis ikut mendengarkan sentuhan, dan browsernya jadi menunggu skrip di tiap awal gulir.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | undefined;
    let gone = false;
    const follow = async () => {
      if (getMotion() === "still") return void (lenis = void lenis?.destroy());
      const { default: Lenis } = await import("lenis");
      if (!gone && getMotion() === "flow") lenis ??= new Lenis({ autoRaf: true, lerp: GRIP });
    };
    // menekan apa pun menghentikan sisa luncurannya, supaya tidak berebut dengan tautan atau scrollbar yang ditarik
    const stop = () => { if (lenis?.isScrolling === "smooth") lenis.reset(); };
    let off: (() => void) | undefined;
    const start = () => {
      follow();
      off = onMotion(follow);
      addEventListener("pointerdown", stop, true);
    };
    const mouse = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    if (mouse.matches) start();
    else mouse.addEventListener("change", start, { once: true }); // mouse-nya baru dicolok
    return () => {
      gone = true;
      mouse.removeEventListener("change", start);
      off?.();
      removeEventListener("pointerdown", stop, true);
      lenis?.destroy();
    };
  }, []);
  return null;
}
