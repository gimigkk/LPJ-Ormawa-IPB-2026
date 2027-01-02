"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Wadah yang tahu apakah di baliknya ilustrasi pembuka (`data-over`) atau kertas, supaya kacanya bisa bening atau pekat. Halaman bab dikirim dengan `data-over` sudah terpasang, karena selalu mulai dari ilustrasinya. */
export function Glass(props: Omit<ComponentProps<"div">, "ref"> & { "data-over"?: "" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const art = document.querySelector("main [data-full]");
    if (!art) return;
    const spy = new IntersectionObserver(([e]) => ref.current?.toggleAttribute("data-over", e.isIntersecting), { rootMargin: "-5% 0px -94% 0px" });
    spy.observe(art);
    return () => spy.disconnect();
  }, []);
  return <div ref={ref} {...props} />;
}
