"use client";

import type { ComponentProps, ElementType } from "react";
import { roll } from "./roll";

/** Cukup terlihat: 35% tingginya, atau (kalau lebih tinggi dari layar) 40% layar terisi. */
const seen = (e: IntersectionObserverEntry) => e.intersectionRatio >= 0.35 || e.intersectionRect.height > innerHeight * 0.4;

/** Sudah lewat dari layar: gerak masuknya langsung diselesaikan, tidak ada yang melihat. Yang tanpa henti dibiarkan. */
const settle = (node: Element) => {
  for (const a of node.getAnimations({ subtree: true })) if (a.effect?.getTiming().iterations !== Infinity) a.finish();
};

const waiting = new Set<Element>(); // belum bergerak masuk
let observers: { enter: IntersectionObserver; leave: IntersectionObserver } | undefined;
function watch(node: Element | null) {
  if (!node) return;
  observers ??= {
    enter: new IntersectionObserver((entries) => {
      const cards = new Set(entries.filter(seen).map((e) => e.target)); // satu kartu bisa dikabarkan dua kali sekaligus kalau halamannya sedang sibuk
      const fresh = [...cards].filter((card) => !card.hasAttribute("data-in"));
      for (const card of cards) {
        card.setAttribute("data-in", "");
        waiting.delete(card);
        observers!.enter.unobserve(card);
        observers!.leave.observe(card);
      }
      fresh.forEach(roll);
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }),
    leave: new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) return;
      settle(target);
      observers!.leave.unobserve(target);
    }), { rootMargin: "40px" }), // karakter banner boleh keluar sedikit dari kotaknya
  };
  waiting.add(node);
  observers.enter.observe(node);
  return () => {
    waiting.delete(node);
    Object.values(observers!).forEach((o) => o.unobserve(node));
  };
}

let arrive: (() => void) | undefined;
/**
 * Dipanggil saat tautan di dalam halaman mulai melompat. Gulirannya halus, dan yang cuma dilewati tidak ikut bergerak masuk,
 * jadi animasinya masih utuh waktu pembacanya sampai di sana. Selesai begitu lompatannya berhenti atau pembacanya mengambil alih.
 */
export function jump() {
  arrive?.();
  const page = document.documentElement;
  const patience = "onscrollend" in window ? 1500 : 300; // ms; cadangan kalau tidak ada kabar berhenti: browser lama, atau memang sudah di tempatnya
  const events = new AbortController();
  const done = () => {
    events.abort();
    clearTimeout(timer);
    delete page.dataset.jump;
    waiting.forEach((node) => observers?.enter.observe(node));
    arrive = undefined;
  };
  const wait = () => setTimeout(done, patience);
  let timer = wait();
  waiting.forEach((node) => observers?.enter.unobserve(node));
  page.dataset.jump = "";
  page.getClientRects(); // tanpa ini Chrome belum melihat scroll-behavior yang baru
  addEventListener("scroll", () => { clearTimeout(timer); timer = wait(); }, { passive: true, signal: events.signal });
  for (const type of ["scrollend", "wheel", "touchmove", "pointerdown"]) addEventListener(type, done, { passive: true, signal: events.signal });
  arrive = done;
}

/**
 * Penanda gerak masuk: menambah `data-in` begitu elemennya terlihat. Gerakannya ditulis di CSS komponen:
 *   :root[data-motion="flow"] [data-reveal]:not([data-in]) .x { visibility: hidden }
 *   :root[data-motion="flow"] [data-in] .x { animation: ... }
 */
export function Reveal<T extends ElementType = "div">({ as, ...props }: { as?: T } & Omit<ComponentProps<T>, "as" | "ref">) {
  const Tag: ElementType = as ?? "div";
  return <Tag ref={watch} data-reveal="" {...props} />;
}
