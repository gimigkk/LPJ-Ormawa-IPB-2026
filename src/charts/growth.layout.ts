import { pacer } from "@/lib/scale";

export type GrowthRow = { name: string; from: number; to: number };

const DOUBLE = 100; // persen; kenaikan di atas ini tidak ikut menentukan skalanya, supaya yang lain tetap terbaca

/** Perubahan dalam persen, semuanya berangkat dari satu garis nol. Letaknya dalam persen dari lebar bidangnya. */
export function layoutGrowth<D extends GrowthRow>(data: D[]) {
  const rows = data.map((d) => ({ d, change: (d.to / d.from - 1) * 100 }));
  const inside = rows.map((r) => r.change).filter((v) => v <= DOUBLE);
  const most = Math.max(...inside.map(Math.abs));
  const lo = Math.min(0, ...inside);
  const hi = Math.max(0, ...inside, inside.length < rows.length ? 1.5 * most : 0); // yang melewati skala tetap jadi panah terpanjang
  const at = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const speed = pacer(inside.map(Math.abs));
  return {
    zero: at(0),
    rows: rows.map(({ d, change }) => {
      const over = change > DOUBLE;
      return { d, change, from: at(0), to: over ? 100 : at(change), back: change < 0, broken: over, speed: speed(Math.min(Math.abs(change), most)) };
    }),
  };
}
