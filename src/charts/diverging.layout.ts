import { pacer } from "@/lib/scale";

/** Nilai kiri, tengah, dan kanan dalam satuan yang sama; jumlahnya dianggap 100%. */
export type DivergingRow = { name: string; parts: readonly [number, number, number] };

/**
 * Tengah bagian netral semua baris berdiri di satu garis, jadi yang terbaca condongnya ke mana.
 * Semua posisi dalam persen 0..100 dari plot, dan satu skala untuk semua baris.
 */
export function layoutDiverging<D extends DivergingRow>(data: D[]) {
  const rows = data.map((d) => {
    const total = d.parts.reduce((s, v) => s + v, 0) || 1;
    const size = d.parts.map((v) => (v / total) * 100);
    return { d, size, left: size[0] + size[1] / 2, right: size[1] / 2 + size[2] };
  });
  const axis = Math.max(...rows.map((r) => r.left));
  const width = axis + Math.max(...rows.map((r) => r.right));
  const pos = (v: number) => (v / width) * 100;
  const speed = pacer(rows.flatMap((r) => r.size));
  return {
    zero: pos(axis),
    rows: rows.map(({ d, size, left, right }) => ({
      d, size, speed: size.map(speed),
      from: pos(axis - left), to: pos(axis + right),
      /* kedua tepi bagian tengah, tempat judul sisinya menempel */
      mid: [pos(axis - size[1] / 2), pos(axis + size[1] / 2)],
      /* garis tengahnya dalam persen lebar bar itu sendiri, tempat geraknya mulai */
      heart: (left / (left + right)) * 100,
    })),
  };
}
