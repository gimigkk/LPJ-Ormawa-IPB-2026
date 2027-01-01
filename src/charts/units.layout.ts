import { pacer, sum } from "@/lib/scale";

export type UnitPart = { n: number; tone: string };
export type UnitItem = {
  name: string;
  /** Keterangan di bawah nama. */
  sub?: string;
  /** Angka yang ditonjolkan, dan catatan kecilnya. */
  value: string;
  note?: string;
  /** Sebelum dan sesudahnya, di bawah nama; `label` untuk pembaca layar. */
  change?: { from: string; to: string; label: string };
  /** Pengganti `value` di layar: beberapa angka setara, masing-masing satu kolom. `tag` = kenapa angkanya disorot. */
  figures?: { value: string; tag?: string }[];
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

export type Change = { name: string; delta: number };

/** Naik dan turun dari satu garis nol. `left` dan `right` = ruang yang dibutuhkan di tiap sisinya, dalam kotak. */
export function layoutChanges(data: Change[]) {
  const speed = pacer(data.map((d) => Math.abs(d.delta)));
  const left = Math.max(0, ...data.map((d) => -d.delta));
  return {
    left,
    right: Math.max(0, ...data.map((d) => d.delta)),
    total: sum(data.map((d) => d.delta)),
    rows: data.map((d) => ({ ...d, n: Math.abs(d.delta), start: d.delta < 0 ? left + d.delta : left, speed: speed(Math.abs(d.delta)) })),
  };
}
