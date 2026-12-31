import { pacer, sum } from "@/lib/scale";

export type UnitPart = { n: number; tone: string };
export type UnitItem = {
  name: string;
  /** Keterangan di bawah nama. */
  sub?: string;
  /** Angka yang ditonjolkan, dan catatan kecilnya. */
  value: string;
  note?: string;
  /** Bagian-bagiannya, berurutan dari kiri. */
  parts: UnitPart[];
  tip?: string[];
};

/** Kotak diisi kolom demi kolom setinggi `down`, jadi tiap kelompok terbaca seperti bar. */
export function layoutUnits(data: UnitItem[], down: number) {
  const speed = pacer(data.flatMap((d) => d.parts.map((p) => p.n)));
  return data.map((d) => {
    let at = 0;
    const parts = d.parts.filter((p) => p.n > 0).map((p) => ({ ...p, from: at, to: (at += p.n), speed: speed(p.n) }));
    return { ...d, parts, cols: Math.ceil(at / down) };
  });
}

export type BridgeStep = { name: string; delta: number };

/** Tangga dari satu jumlah ke jumlah lain. `start` dan `n` dalam satuan, dihitung dari titik terendah. */
export function layoutBridge(from: number, steps: BridgeStep[]) {
  const totals = [from];
  for (const s of steps) totals.push(totals[totals.length - 1] + s.delta);
  const low = Math.min(...totals);
  const speed = pacer(steps.map((s) => Math.abs(s.delta)));
  return {
    span: Math.max(...totals) - low,
    from: from - low,
    to: from + sum(steps.map((s) => s.delta)) - low,
    steps: steps.map((s, i) => ({ ...s, start: Math.min(totals[i], totals[i + 1]) - low, n: Math.abs(s.delta), speed: speed(Math.abs(s.delta)) })),
  };
}
