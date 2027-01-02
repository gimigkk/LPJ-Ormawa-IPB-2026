import { course } from "@/dither/flow";
import { pacer, sum } from "@/lib/scale";

/** parts = isi tiap sumber untuk tujuan ini, urutannya sama dengan daftar sumbernya. */
export type SankeyRow = { name: string; parts: number[] };

/* semuanya px CSS */
const LEAST = 2; // aliran paling tipis, supaya yang terkecil tetap kelihatan
const ROOMY = 60; // tujuan setebal ini memuat tulisannya sendiri
const STEPS = 28; // titik di tiap tepi pita

const WIDE = {
  tall: 240, // tinggi seluruh dananya
  row: 46, // jatah terkecil satu tujuan, cukup untuk dua baris tulisannya
  gap: 8, // antartujuan
  head: 0, // ruang tulisan di atas tiap tujuan; 0 = tulisannya di samping
  up: 0.3, // letak sumbernya: 0 = rata atas, 0,5 = di tengah. Sedikit di atas tengah, jadi pita terbesar hampir mendatar
  bend: { thin: 1, roomy: 1 }, // di bagian mana beloknya selesai; sesudahnya lurus
};
/** Untuk HP: alirannya selebar kartu, dan tulisannya duduk di atas ujung alirannya yang sudah lurus. */
export const SLIM: typeof WIDE = { tall: 168, row: 0, gap: 10, head: 23, up: 0.36, bend: { thin: 0.55, roomy: 0.68 } };
const SPLIT = 8; // antarsumber

const round = (v: number) => Math.round(v * 100) / 100;

/** Pita bertebal tetap dari `from` ke `to` (tepi atasnya), sebagai clip-path: mendatarnya persen, tegaknya px. */
function ribbon(from: number, to: number, size: number, bend: number) {
  const top = Math.min(from, to);
  const edge = Array.from({ length: STEPS + 1 }, (_, i) => {
    const [x, y] = course(i / STEPS);
    return [round(100 * bend * x), from + (to - from) * y - top] as const;
  });
  if (bend < 1) edge.push([100, to - top]);
  const path = [...edge.map(([x, y]) => [x, y] as const), ...edge.toReversed().map(([x, y]) => [x, y + size] as const)];
  const height = Math.abs(to - from) + size;
  const part = (v: number) => Math.round((v / height) * 1e4) / 1e4;
  return { top: round(top), height: round(height), path: { from: part(from - top), to: part(to - top), size: part(size), bend }, clip: `polygon(${path.map(([x, y]) => `${x}% ${round(y)}px`).join()})` };
}

/** Aliran dari beberapa sumber ke beberapa tujuan. Tebalnya sebanding nilainya. */
export function layoutSankey<D extends SankeyRow>(data: D[], { tall, row, gap, head, up, bend } = WIDE) {
  const values = data.flatMap((d) => d.parts);
  const total = sum(values);
  const speed = pacer(values);
  const thick = (v: number) => (v > 0 ? Math.max(LEAST, (v / total) * tall) : 0);

  let floor = 0;
  const targets = data.map((d) => {
    const size = sum(d.parts.map(thick));
    const roomy = size >= ROOMY;
    const above = roomy ? 0 : head;
    const slot = Math.max(size, row);
    const top = floor + above + (slot - size) / 2;
    floor += above + slot + gap;
    return { d, top, size, roomy };
  });
  const height = floor - gap;

  const sizes = data[0].parts.map((_, k) => sum(data.map((d) => thick(d.parts[k]))));
  let at = (height - sum(sizes) - SPLIT * (sizes.length - 1)) * up;
  const sources = sizes.map((size) => {
    const top = at;
    at += size + SPLIT;
    return { top: round(top), size: round(size) };
  });

  const used = sources.map((s) => s.top);
  return {
    height: round(height),
    sources,
    targets: targets.map(({ d, top, size, roomy }) => {
      let arrive = top;
      const flows = d.parts.flatMap((v, source) => {
        if (!v) return [];
        const thickness = thick(v);
        const shape = ribbon(used[source], arrive, thickness, roomy ? bend.roomy : bend.thin);
        const flow = { source, size: round(thickness), at: round(arrive - top), speed: round(24 + 0.6 * speed(v)), ...shape, top: round(shape.top - top) };
        used[source] += thickness;
        arrive += thickness;
        return [flow];
      });
      return { d, top: round(top), size: round(size), roomy, flows };
    }),
  };
}
