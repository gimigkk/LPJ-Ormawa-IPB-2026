"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { BAYER } from "./engine";
import { Veil, VEIL, VEIL_CELL } from "./surfaces";

type Wave = typeof VEIL;

/**
 * Frame pertama tirai (gelombangnya masih diam), hasilnya sama persis dengan mesin dithernya. Dikirim sebagai teks ke <script>
 * di bawah, jadi tidak boleh memakai apa pun dari luar fungsinya.
 */
export function drawVeil(canvas: HTMLCanvasElement, bayer: number[], w: Wave, size: number) {
  const dpr = devicePixelRatio || 1;
  const cell = Math.max(1, Math.round(size * dpr)) / dpr;
  const { offsetWidth, offsetHeight } = canvas.parentElement!;
  const cols = Math.ceil(offsetWidth / cell - 0.01);
  const rows = Math.ceil(offsetHeight / cell - 0.01);
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  canvas.width = cols;
  canvas.height = rows;
  canvas.style.width = `${cols * cell}px`;
  canvas.style.height = `${rows * cell}px`;
  pen.fillStyle = getComputedStyle(canvas).getPropertyValue("--ink");
  for (let y = 0; y < rows; y++) {
    const a = (rows - y - 0.5) / rows;
    for (let x = 0; x < cols; x++) {
      const c = (x + 0.5) / cols;
      const t = w.base + w.along * a + w.skew * c + w.amp * Math.sin(2 * Math.PI * (w.kc * c + w.ka * a));
      if (Math.round((t + bayer[((y & 3) << 2) | (x & 3)]) * 256) < 256) pen.fillRect(x, y, 1, 1); // pembulatannya ikut mesinnya
    }
  }
}

const ARGS = [Array.from(BAYER), VEIL, VEIL_CELL] as const;
const still = () => () => {};

/**
 * Tirai di puncak halaman. Digambar skrip kecil tepat di belakangnya selagi halamannya dibaca, jadi dithernya sudah ada di
 * frame pertama, tidak menunggu skrip utama. Waktu pindah bab tidak ada HTML yang dibaca: React yang menggambarnya, sebelum tampil.
 */
export function OpenVeil({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const reading = useSyncExternalStore(still, () => false, () => true);
  useLayoutEffect(() => {
    const canvas = box.current!.querySelector("canvas")!;
    if (!canvas.width) drawVeil(canvas, ...ARGS);
  }, []);
  return (
    <div ref={box}>
      <Veil className={className} />
      {reading && <script dangerouslySetInnerHTML={{ __html: `(${drawVeil})(document.currentScript.previousElementSibling.firstChild,${ARGS.map((v) => JSON.stringify(v)).join()})` }} />}
    </div>
  );
}
