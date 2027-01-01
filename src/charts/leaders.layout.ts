import type { StaticImageData } from "next/image";
import { pacer } from "@/lib/scale";

export type Leader = { name: string; value: number; logo?: StaticImageData };
export type LeaderGroup = { name: string; note?: string; top: Leader[] };

/** Lebar kelompok ke-i dalam grid 12 kolom, `per` kelompok sebaris. Baris terakhir melebar supaya penuh, dan tidak pernah berisi satu saja. */
export function spanOf(i: number, n: number, per: number) {
  const rest = n % per;
  const last = rest === 1 && n > per ? per + 1 : rest;
  return i >= n - last ? 12 / last : 12 / per;
}

/** Satu skala untuk semua kelompok, jadi panjang barnya boleh dibandingkan antarkelompok. */
export function layoutLeaders(data: LeaderGroup[]) {
  const values = data.flatMap((g) => g.top.map((d) => d.value));
  const max = Math.max(...values);
  const speed = pacer(values);
  return data.map((g, i) => ({
    ...g, wide: spanOf(i, data.length, 4), mid: spanOf(i, data.length, 2),
    top: g.top.map((d) => ({ ...d, to: (d.value / max) * 100, speed: speed(d.value) })),
  }));
}
