"use client";

import { useEffect, useRef } from "react";
import { Texture, type TextureOptions } from "./stage";
import css from "./dither.module.css";

export type DitherProps = Omit<TextureOptions, "ramp"> & {
  /** Nama tone; warnanya dibaca dari variabel CSS --<tone>-ramp milik tema terdekat. */
  tone: string;
  /** Potongan warna yang dipakai, seperti `slice`; bawaannya semua. */
  shades?: [number, number?];
};

/** Warna-warna satu tone di tema tempat elemennya berada. */
export const rampOf = (at: Element, tone: string) => getComputedStyle(at).getPropertyValue(`--${tone}-ramp`).split(",").map((c) => c.trim());

/** Tekstur dither yang mengisi elemen induknya (induk harus `position` dan `overflow: hidden`). */
export function Dither({ tone, shades = [0], ...options }: DitherProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify({ shades, options });
  useEffect(() => {
    const canvas = ref.current!;
    const { shades, options } = JSON.parse(key) as { shades: [number, number?]; options: Omit<TextureOptions, "ramp"> };
    const texture = new Texture(canvas, { ...options, ramp: rampOf(canvas, tone).slice(...shades) });
    return () => texture.destroy();
  }, [tone, key]);
  return <canvas ref={ref} width={0} height={0} className={css.canvas} aria-hidden suppressHydrationWarning />; // OpenVeil menggambarnya sebelum React jalan
}
