import { clamp, pacer } from "@/lib/scale";

export type HeatRow = { name: string; /** Nilainya, seurut kolomnya. */ cells: number[] };

/** `level` 0..1 di dalam `domain` menentukan pekatnya sel. */
export function layoutHeat(data: HeatRow[], [lo, hi]: [number, number]) {
  const speed = pacer(data.flatMap((d) => d.cells));
  return data.map((d) => ({ name: d.name, cells: d.cells.map((value) => ({ value, level: clamp((value - lo) / (hi - lo)), speed: speed(value) })) }));
}
