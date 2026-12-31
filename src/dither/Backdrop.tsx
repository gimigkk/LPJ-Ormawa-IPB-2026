"use client";

import { useEffect, useRef } from "react";
import { pack, print } from "./engine";
import css from "./dither.module.css";

const CELL = 3; // px CSS

const pictures = new Map<string, Promise<HTMLImageElement>>();
const load = (src: string) => {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
};

const LOCAL = 14; // sel, jarak pembanding untuk kontras setempat

/**
 * Seberapa gelap tiap sel (0..1) saat gambarnya selebar latar, mulai dari baris ke-`skip` gambar itu.
 * Dibandingkan juga dengan sekitarnya, supaya bentuk di daerah yang sama gelap tetap terbaca.
 */
function darkness(image: HTMLImageElement, cols: number, rows: number, height: number, skip: number) {
  const light = (draw: (g: CanvasRenderingContext2D) => void) => {
    const g = Object.assign(document.createElement("canvas"), { width: cols, height: rows }).getContext("2d", { willReadFrequently: true })!;
    draw(g);
    const { data } = g.getImageData(0, 0, cols, rows);
    return (i: number) => (0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2]) / 255;
  };
  const sharp = light((g) => g.drawImage(image, 0, -skip, cols, height));
  const blurred = light((g) => {
    const [c, r] = [Math.ceil(cols / LOCAL), Math.ceil(rows / LOCAL)];
    g.drawImage(image, 0, -skip / LOCAL, cols / LOCAL, height / LOCAL);
    g.globalCompositeOperation = "copy";
    g.drawImage(g.canvas, 0, 0, c, r, 0, 0, c * LOCAL, r * LOCAL);
  });
  return Float32Array.from({ length: cols * rows }, (_, i) => 0.62 * (0.95 - sharp(i)) + 2.6 * (blurred(i) - sharp(i)));
}

export type BackdropProps = {
  /** alamat gambarnya, biasanya ilustrasi pembuka bab */
  src: string;
  /** bagian atas gambar yang dilewati, 0..1 */
  from?: number;
  /** tengahnya dikosongkan, untuk teks yang duduk langsung di atasnya */
  clear?: boolean;
};

/**
 * Ilustrasi bab yang dicetak ulang jadi piksel abu-abu pucat, selebar layar, di belakang isi induknya.
 * Kalau gambarnya habis duluan, ia larut di situ. Digambar sekali saat hampir terlihat, lalu diam. Induknya harus `position: relative`, di dalam sesuatu yang `isolation: isolate`.
 */
export function Backdrop({ src, from = 0, clear = false }: BackdropProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    let near = false;
    let gone = false;
    const paint = async () => {
      if (!near) return;
      if (!pictures.has(src)) pictures.set(src, load(src));
      const image = await pictures.get(src)!.catch(() => undefined); // tanpa gambar, latarnya polos saja
      const [cols, rows] = [Math.ceil(host.offsetWidth / CELL), Math.ceil(host.offsetHeight / CELL)];
      if (gone || !image || !cols || !rows) return;
      const colors = pack(getComputedStyle(canvas).getPropertyValue("--print-ramp").split(",").map((c) => c.trim()));
      Object.assign(canvas, { width: cols, height: rows });
      Object.assign(canvas.style, { width: `${cols * CELL}px`, height: `${rows * CELL}px`, opacity: "1" });
      const g = canvas.getContext("2d")!;
      const out = g.createImageData(cols, rows);
      const height = (cols / image.width) * image.height;
      const skip = from * height;
      print(new Uint32Array(out.data.buffer), colors, darkness(image, cols, rows, height, skip), { cols, end: height - skip, clear });
      g.putImageData(out, 0, 0);
    };
    const size = new ResizeObserver(paint);
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      view.disconnect();
      size.observe(host);
    }, { rootMargin: "600px" });
    view.observe(host);
    return () => { gone = true; size.disconnect(); view.disconnect(); };
  }, [src, from, clear]);
  return <i className={css.backdrop} data-clear={clear || undefined} aria-hidden><canvas ref={ref} width={0} height={0} className={css.canvas} /></i>;
}
