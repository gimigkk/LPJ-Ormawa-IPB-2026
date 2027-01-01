import type { StaticImageData } from "next/image";
import { pacer } from "@/lib/scale";

export type Leader = { name: string; value: number; logo?: StaticImageData };
export type LeaderGroup = { name: string; note?: string; top: Leader[] };

/** Satu skala untuk semua kelompok, jadi panjang barnya boleh dibandingkan antarkelompok. */
export function layoutLeaders(data: LeaderGroup[]) {
  const values = data.flatMap((g) => g.top.map((d) => d.value));
  const max = Math.max(...values);
  const speed = pacer(values);
  return data.map((g) => ({ ...g, top: g.top.map((d) => ({ ...d, to: (d.value / max) * 100, speed: speed(d.value) })) }));
}
