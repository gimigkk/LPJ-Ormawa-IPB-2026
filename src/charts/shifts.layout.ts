import { layoutRange } from "./range.layout";

export type ShiftRow = {
  name: string;
  /** Simpulan barisnya, di kolom terakhir. */
  status: string;
  /** Yang dibahas; panah yang lain abu-abu. */
  strong: boolean;
  /** Satu perubahan untuk tiap kolom. */
  cells: { from: number; to: number; note?: string }[];
};

/** Semua kolomnya satu sumbu, jadi boleh dibandingkan ke samping. `span` = sumbu yang tidak mulai dari nol. */
export function layoutShifts(data: ShiftRow[], axis: number, span?: [number, number]) {
  const all = data.flatMap((d) => d.cells.map((c) => ({ ...c, name: d.name })));
  const { ticks, rows } = layoutRange(all, axis, span);
  const cols = data[0].cells.length;
  return { ticks, rows: data.map((d, i) => ({ d, cells: rows.slice(i * cols, (i + 1) * cols) })) };
}
