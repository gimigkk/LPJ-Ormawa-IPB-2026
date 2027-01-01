import { clamp, pacer } from "@/lib/scale";

export type HeatRow = { name: string; /** Nilainya, seurut kolomnya. */ cells: number[] };

/**
 * `level` 0..1 di dalam `domain` menentukan pekatnya sel. Warnanya dua keluarga yang tidak pernah bercampur di satu sel,
 * muda di bawah tengah skala dan tua (`deep`) dari tengah ke atas, supaya angka di atasnya selalu kontras. `at` = posisi di dalam keluarganya.
 */

export function layoutHeat(data: HeatRow[], [lo, hi]: [number, number]) {
  const speed = pacer(data.flatMap((d) => d.cells));
  return data.map((d) => ({
    name: d.name,
    cells: d.cells.map((value) => {
      const level = clamp((value - lo) / (hi - lo));
      const deep = level >= 0.5;
      return { value, level, deep, at: deep ? level * 2 - 1 : level * 2, speed: speed(value) };
    }),
  }));
}
