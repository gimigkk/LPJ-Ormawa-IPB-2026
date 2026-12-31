"use client";

import type { ComponentProps, ElementType } from "react";

/** Cukup terlihat: 35% tingginya, atau (kalau lebih tinggi dari layar) 40% layar terisi. */
const seen = (e: IntersectionObserverEntry) => e.intersectionRatio >= 0.35 || e.intersectionRect.height > innerHeight * 0.4;

let observer: IntersectionObserver | undefined;
function watch(node: Element | null) {
  if (!node) return;
  observer ??= new IntersectionObserver((entries) => entries.filter(seen).forEach(({ target }) => {
    target.setAttribute("data-in", "");
    observer!.unobserve(target);
  }), { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
  observer.observe(node);
  return () => observer!.unobserve(node);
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
