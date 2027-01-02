"use client";

import { useEffect, useRef } from "react";
import { breathe } from "@/lib/calm";
import { pack, print } from "./engine";
import css from "./dither.module.css";

const CELL = 3; // px CSS

/** Dibuka di luar jalur utama: di HP lemot, membuka ilustrasi sebesar ini membekukan halaman seperempat detik. */
const load = async (src: string) => createImageBitmap(await (await fetch(src)).blob());

const LOCAL = 14; // sel, jarak pembanding untuk kontras setempat

/**
 * Seberapa gelap tiap sel (0..1) saat gambarnya selebar `wide` sel dan di tengah, mulai dari baris ke-`skip` gambar itu.
 * Dibandingkan juga dengan sekitarnya, supaya bentuk di daerah yang sama gelap tetap terbaca.
 * Dicicil, karena seluruhnya makan beberapa frame.
 */
async function darkness(image: ImageBitmap, cols: number, rows: number, wide: number, height: number, skip: number) {
  const left = (wide - cols) / 2;
  const light = (draw: (g: CanvasRenderingContext2D) => void) => {
    const g = Object.assign(document.createElement("canvas"), { width: cols, height: rows }).getContext("2d", { willReadFrequently: true })!;
    g.imageSmoothingQuality = "medium"; // gambarnya mengecil belasan kali; tanpa ini garis tipisnya putus-putus
    draw(g);
    const { data } = g.getImageData(0, 0, cols, rows);
    const out = new Float64Array(cols * rows);
    for (let i = 0; i < out.length; i++) out[i] = (0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2]) / 255;
    return out;
  };
  const sharp = light((g) => g.drawImage(image, -left, -skip, wide, height));
  await breathe();
  const blurred = light((g) => {
    const [c, r] = [Math.ceil(cols / LOCAL), Math.ceil(rows / LOCAL)];
    g.drawImage(image, -left / LOCAL, -skip / LOCAL, wide / LOCAL, height / LOCAL);
    g.globalCompositeOperation = "copy";
    g.drawImage(g.canvas, 0, 0, c, r, 0, 0, c * LOCAL, r * LOCAL);
  });
  await breathe();
  const dark = new Float32Array(cols * rows);
  for (let i = 0; i < dark.length; i++) dark[i] = 0.62 * (0.95 - sharp[i]) + 2.6 * (blurred[i] - sharp[i]);
  return dark;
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
 * Kalau gambarnya habis duluan, ia larut di situ. Digambar sekali saat hampir terlihat, lalu diam. Induknya harus `position: relative` dan tidak boleh `isolation: isolate`: lapisannya milik seluruh bab, supaya tidak menimpa teks tetangganya.
 */
export function Backdrop({ src, from = 0, clear = false }: BackdropProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    let gone = false;
    const paint = async () => {
      const image = await load(src).catch(() => undefined); // tanpa gambar, latarnya polos saja
      const [cols, rows] = [Math.ceil(host.offsetWidth / CELL), Math.ceil(host.offsetHeight / CELL)];
      if (gone || !image || !cols || !rows) return image?.close();
      const colors = pack(getComputedStyle(canvas).getPropertyValue("--print-ramp").split(",").map((c) => c.trim()));
      const wide = Math.max(cols, rows * 1.6); // di HP digedein, supaya garis cakrawala di tengah gambarnya tidak memotong layar
      const height = (wide / image.width) * image.height;
      const skip = from * height;
      const dark = await darkness(image, cols, rows, wide, height, skip);
      image.close();
      const out = new ImageData(cols, rows);
      print(new Uint32Array(out.data.buffer), colors, dark, { cols, end: height - skip, clear });
      await breathe();
      if (gone) return;
      Object.assign(canvas, { width: cols, height: rows });
      Object.assign(canvas.style, { width: `${cols * CELL}px`, height: `${rows * CELL}px`, opacity: "1" });
      canvas.getContext("2d", { willReadFrequently: true })!.putImageData(out, 0, 0); // kanvas CPU digambar bersama latarnya; kanvas GPU jadi lapisan sendiri, dan seluruh isi halaman di atasnya ikut digandakan
    };

    let busy = false;
    let again = false; // ukurannya berubah lagi selagi mencetak
    const size = new ResizeObserver(async () => {
      again = true;
      if (busy) return;
      busy = true;
      while (again && !gone) {
        again = false;
        await paint();
      }
      busy = false;
    });
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      view.disconnect();
      size.observe(host);
    }, { rootMargin: "600px" });
    view.observe(host);
    return () => { gone = true; size.disconnect(); view.disconnect(); };
  }, [src, from, clear]);
  return <i className={css.backdrop} data-clear={clear || undefined} aria-hidden><canvas ref={ref} width={0} height={0} className={css.canvas} /></i>;
}
