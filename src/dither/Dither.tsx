"use client";

import { useEffect, useRef } from "react";
import { Texture, type TextureOptions } from "./stage";
import css from "./dither.module.css";

export type DitherProps = Omit<TextureOptions, "ramp"> & {
  /** Nama tone; warnanya dibaca dari variabel CSS --<tone>-ramp milik tema terdekat. */
  tone: string;
};

/** Tekstur dither yang mengisi elemen induknya (induk harus `position` dan `overflow: hidden`). */
export function Dither({ tone, ...options }: DitherProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(options);
  useEffect(() => {
    const canvas = ref.current!;
    const ramp = getComputedStyle(canvas).getPropertyValue(`--${tone}-ramp`).split(",").map((c) => c.trim());
    const texture = new Texture(canvas, { ...JSON.parse(key), ramp });
    return () => texture.destroy();
  }, [tone, key]);
  return <canvas ref={ref} width={0} height={0} className={css.canvas} aria-hidden />;
}
