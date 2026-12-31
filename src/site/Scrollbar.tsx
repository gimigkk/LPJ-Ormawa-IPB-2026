"use client";

import { useEffect, useRef } from "react";
import css from "./scrollbar.module.css";

const GAP = 4; // px, jarak dari ujung layar
const SHORT = 40; // px, sependek-pendeknya
const REST = 900; // ms diam sebelum menghilang
const NEAR = 20; // px dari tepi kanan

/**
 * Scrollbar tipis yang mengambang di atas halaman: muncul saat menggulir atau kursornya mendekat, dan bisa ditarik.
 * Yang asli disembunyikan di globals.css, hanya di perangkat berkursor.
 */
export function Scrollbar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thumb = ref.current!;
    const page = document.documentElement;
    let range = 0; // px halaman yang bisa digulir
    let track = 0; // px yang bisa ditempuh batangnya
    let timer = 0;
    let near = false; // kursornya di tepi kanan
    let held: { y: number; from: number } | undefined;

    const place = () => { thumb.style.translate = `0 ${range ? (scrollY / range) * track : 0}px`; };
    const measure = () => {
      const view = innerHeight;
      const size = Math.max(SHORT, (view * view) / page.scrollHeight);
      range = page.scrollHeight - view;
      track = view - size - 2 * GAP;
      thumb.style.height = `${size}px`;
      thumb.hidden = range < 1;
      place();
    };
    const show = () => {
      thumb.dataset.on = "";
      clearTimeout(timer);
      if (!near && !held) timer = window.setTimeout(() => { delete thumb.dataset.on; }, REST);
    };

    const events = new AbortController();
    const { signal } = events;
    addEventListener("scroll", () => { place(); show(); }, { passive: true, signal });
    addEventListener("resize", measure, { signal });
    const approach = (now: boolean) => {
      if (now === near) return;
      near = now;
      show();
    };
    addEventListener("pointermove", (e) => approach(e.pointerType === "mouse" && e.clientX > innerWidth - NEAR), { passive: true, signal });
    page.addEventListener("pointerleave", () => approach(false), { signal });
    thumb.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault(); // jangan sampai menyorot teks
      thumb.setPointerCapture(e.pointerId);
      held = { y: e.clientY, from: scrollY };
      thumb.dataset.held = "";
    }, { signal });
    thumb.addEventListener("pointermove", (e) => {
      if (held) scrollTo({ top: held.from + ((e.clientY - held.y) / track) * range, behavior: "instant" });
    }, { signal });
    thumb.addEventListener("lostpointercapture", () => { held = undefined; delete thumb.dataset.held; show(); }, { signal });

    const grown = new ResizeObserver(measure); // tinggi halaman berubah: huruf datang, jendela dilebarkan
    grown.observe(document.body);
    return () => { events.abort(); grown.disconnect(); clearTimeout(timer); };
  }, []);

  return <div ref={ref} className={css.thumb} hidden aria-hidden />;
}
