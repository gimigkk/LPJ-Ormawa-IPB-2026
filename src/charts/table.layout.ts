import { niceTicks, pacer } from "@/lib/scale";
import type { Row } from "./bars.layout";
import type { LegendItem } from "./Legend";

export type Column<D extends Row> = {
  key: keyof D & string;
  title: string;
  /** true = tampil sebagai bar dengan skalanya sendiri, selain itu angka biasa di kanan. */
  bar?: boolean;
  format: (v: number) => string;
  /** Isi kolom tanpa bar kalau bukan angka dari `key`. */
  text?: (d: D) => string;
  /** Kolom berbar jadi dua titik bergaris: dari field ini sampai `key`. `ends` = nama dan warna kedua titiknya. */
  from?: keyof D & string;
  ends?: [LegendItem, LegendItem];
  /** Barnya tanpa angka, karena angkanya sudah punya kolom sendiri. */
  bare?: boolean;
  /** Latar tipis di belakang bar sampai ujung skalanya. */
  track?: boolean;
  /** Di HP: keterangan di bawah nama, di daftar kolom ini. */
  aside?: (d: D) => string;
  note?: (d: D) => string;
  /** Kata tebal setelah angkanya ("tertinggi"). */
  tag?: (d: D) => string | undefined;
  hot?: (d: D) => boolean;
  /** Nilainya persen: barnya selalu penuh, dan sisanya sampai 100% diisi tone ini. */
  rest?: string;
  /** Angka di kolom tanpa bar yang dicetak besar, seperti angka di ujung bar. */
  strong?: boolean;
  /** Kolom tanpa bar yang tetap tampil di tablet. */
  keep?: boolean;
  /** Ujung skalanya kalau bukan nilai terbesarnya, misalnya 5 untuk skor 1 sampai 5. */
  top?: number;
  /** Jumlah garis bantu, dan tulisannya kalau beda dari `format`. */
  axis?: number;
  tick?: (v: number) => string;
  /** Porsi lebar kolom bar. */
  weight?: number;
};

export type BarTableProps<D extends Row> = {
  label: string;
  data: D[];
  columns: Column<D>[];
  /** Judul kolom nama. */
  head?: string;
  sub?: (d: D) => string;
  /** Kolom teks di sebelah nama. */
  lead?: { title: string; text: (d: D) => string };
  strong?: (d: D) => boolean;
  /** Baris abu-abu, di luar perbandingan utama. */
  mute?: (d: D) => boolean;
  /** Baris rapat tanpa garis, angkanya kecil. */
  dense?: boolean;
  tip?: (d: D) => string[];
};

export function layoutTable<D extends Row>(p: BarTableProps<D>) {
  let track = p.lead ? 3 : 2; // kolom grid; 1 = nama, lalu kolom teksnya kalau ada
  const columns = p.columns.map((c) => {
    const at = track;
    track += c.bar ? 2 : 1; // bar + ruang labelnya
    const values = p.data.map((d) => Number(d[c.key]));
    const top = c.top ?? (c.rest ? 100 : Math.max(...values));
    const pos = (v: number) => (v / top) * 100;
    const ticks = c.axis ? niceTicks(top, c.axis).filter((t) => t <= top).map((t) => ({ at: pos(t), text: (c.tick ?? c.format)(t) })) : [];
    return { ...c, at, pos, ticks, speed: pacer(values) };
  });
  const rows = p.data.map((d, r) => {
    const mute = p.mute?.(d) ?? false;
    return {
      d, mute, strong: p.strong?.(d) ?? false,
      cells: columns.map((c) => {
        const value = Number(d[c.key]);
        const hot = c.hot?.(d) ?? false;
        return {
          hot, text: c.text?.(d) ?? c.format(value), from: c.from && c.pos(Number(d[c.from])), note: c.note?.(d), tag: c.tag?.(d), to: c.pos(value), speed: c.speed(value),
          tone: hot ? "accent" : mute ? "mute" : "main", phase: (r * 0.33 + c.at * 0.21 + 0.1) % 1,
        };
      }),
      lines: p.tip?.(d) ?? columns.map((c) => `${c.title}: ${c.format(Number(d[c.key]))}`),
    };
  });
  return { columns, rows };
}
