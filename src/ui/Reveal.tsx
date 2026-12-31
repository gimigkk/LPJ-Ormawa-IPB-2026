"use client";

import type { ComponentProps, ElementType } from "react";

/** Cukup terlihat: 35% tingginya, atau (kalau lebih tinggi dari layar) 40% layar terisi. */
const seen = (e: IntersectionObserverEntry) => e.intersectionRatio >= 0.35 || e.intersectionRect.height > innerHeight * 0.4;

/** Sudah lewat dari layar: gerak masuknya langsung diselesaikan, tidak ada yang melihat. Yang tanpa henti dibiarkan. */
const settle = (node: Element) => {
  for (const a of node.getAnimations({ subtree: true })) if (a.effect?.getTiming().iterations !== Infinity) a.finish();
};

let observers: { enter: IntersectionObserver; leave: IntersectionObserver } | undefined;
function watch(node: Element | null) {
  if (!node) return;
  observers ??= {
    enter: new IntersectionObserver((entries) => entries.filter(seen).forEach(({ target }) => {
      target.setAttribute("data-in", "");
      observers!.enter.unobserve(target);
      observers!.leave.observe(target);
    }), { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }),
    leave: new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) return;
      settle(target);
      observers!.leave.unobserve(target);
    }), { rootMargin: "40px" }), // karakter banner boleh keluar sedikit dari kotaknya
  };
  observers.enter.observe(node);
  return () => Object.values(observers!).forEach((o) => o.unobserve(node));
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
