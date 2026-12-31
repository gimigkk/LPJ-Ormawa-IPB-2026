"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { follow } from "@/dither/stage";

/** Gambar yang mengambang tanpa henti. Geraknya tetap ditulis di CSS (`infinite`), tapi dijalankan panggung bareng teksturnya. */
export function Floating({ alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = ref.current!;
    let leave: (() => void) | undefined;
    const start = () => {
      const loop = image.getAnimations().find((a) => a.effect?.getTiming().iterations === Infinity);
      if (!loop || loop.playState === "paused") return;
      leave?.();
      leave = follow(image.parentElement!, loop);
    };
    start(); // kalau sudah jalan sebelum React siap
    image.addEventListener("animationstart", start);
    return () => {
      leave?.();
      image.removeEventListener("animationstart", start);
    };
  }, []);
  return <Image ref={ref} alt={alt} {...props} />;
}
