import { niceTicks, pacer } from "@/lib/scale";

export type RangeRow = { name: string; from: number; to: number; /** Baris ringkasan: ditebalkan dan dipisah garis dari yang lain. */ lead?: boolean };

/** Posisi dalam persen 0..100. Garisnya selalu dari kiri ke kanan; `back` kalau nilai akhirnya lebih kecil. `span` = sumbu yang tidak mulai dari nol. */
export function layoutRange<D extends RangeRow>(data: D[], axis: number, span?: [number, number]) {
  const ticks = span
    ? Array.from({ length: axis + 1 }, (_, i) => span[0] + ((span[1] - span[0]) * i) / axis)
    : niceTicks(Math.max(...data.flatMap((d) => [d.from, d.to])), axis);
  const pos = (v: number) => ((v - ticks[0]) / (ticks[ticks.length - 1] - ticks[0])) * 100;
  const speed = pacer(data.map((d) => Math.abs(d.to - d.from)));
  return {
    ticks: ticks.map((v) => ({ at: pos(v), v })),
    rows: data.map((d) => ({ d, from: pos(d.from), to: pos(d.to), back: d.to < d.from, speed: speed(Math.abs(d.to - d.from)) })),
  };
}
