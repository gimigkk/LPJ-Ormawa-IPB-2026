import { pacer, sum } from "@/lib/scale";

/** `name` null = anonim: kotaknya kosong, dan tooltipnya tidak menyebut nama maupun angkanya. */
export type Dot = { name: string | null; group: string; x: number; y: number };
export type DotGroup = { name: string; tone: string; /** Potongan warnanya, seperti `slice`; bawaannya tiga yang tertua. */ shades?: [number, number?] };

type Placed = { /** 0..100 persen */ x: number; y: number; /** kelompok ke berapa */ rank: number; star: boolean };

const logAxis = (values: number[], format: (v: number) => string) => {
  const from = Math.floor(Math.log10(Math.min(...values)));
  const to = Math.log10(Math.max(...values) * 1.5);
  const pos = (v: number) => ((Math.log10(v) - from) / (to - from)) * 100;
  const ticks = Array.from({ length: Math.floor(to) - from + 1 }, (_, i) => 10 ** (from + i));
  return { pos, ticks: ticks.map((v) => ({ at: pos(v), text: format(v) })) };
};

/** Kedua sumbunya logaritmik. Garis trennya kuadrat terkecil di ruang log. `star` = nama yang ditonjolkan. */
export function layoutPixels(data: Dot[], groups: DotGroup[], star: string, format: (v: number) => string) {
  const [x, y] = (["x", "y"] as const).map((key) => logAxis(data.map((d) => d[key]), format));
  const dots = data.map((d) => ({ d, x: x.pos(d.x), y: y.pos(d.y), rank: groups.findIndex((g) => g.name === d.group), star: d.name === star }));

  const mean = (key: "x" | "y") => sum(dots.map((q) => q[key])) / dots.length;
  const [mx, my] = [mean("x"), mean("y")];
  const slope = sum(dots.map((q) => (q.x - mx) * (q.y - my))) / sum(dots.map((q) => (q.x - mx) ** 2));
  const line = (at: number) => my + slope * (at - mx);
  const [x1, x2] = [Math.min(...dots.map((q) => q.x)), Math.max(...dots.map((q) => q.x))];

  const counts = groups.map((_, i) => dots.filter((q) => q.rank === i).length);
  const speed = pacer(counts);
  return {
    dots, trend: { x1, y1: line(x1), x2, y2: line(x2) }, ticks: { x: x.ticks, y: y.ticks },
    groups: groups.map((g, i) => ({ ...g, shades: g.shades ?? ([-3] as [number]), count: counts[i], speed: speed(counts[i]) })),
  };
}

type Cell = [number, number];

/**
 * Tempat duduk di kisi `cols` × `rows`: satu sel satu data. Mulai dari sel kosong terdekat,
 * lalu pindah dan tukar tempat sampai geseran terjauhnya sekecil mungkin.
 */
export function seat(dots: Placed[], cols: number, rows: number): Cell[] {
  const want = dots.map((q): Cell => [(q.x / 100) * cols - 0.5, (q.y / 100) * rows - 0.5]);
  const cells: Cell[] = [];
  const taken = new Set<string>();
  const free = ([x, y]: Cell) => x >= 0 && y >= 0 && !taken.has(`${x},${y}`);
  const around = (r: number) => Array.from({ length: (2 * r + 1) ** 2 }, (_, i): Cell => [(i % (2 * r + 1)) - r, Math.floor(i / (2 * r + 1)) - r]);
  dots.forEach((q, i) => {
    if (!q.star) return;
    const [x, y] = (cells[i] = want[i].map((v) => Math.max(1, Math.round(v))) as Cell);
    for (const [a, b] of around(2)) taken.add(`${x + a},${y + b}`); // blok 3 × 3 plus celah
  });
  const rest = dots.map((_, i) => i).filter((i) => !dots[i].star);
  const cost = (i: number, [x, y]: Cell) => ((x - want[i][0]) ** 2 + (y - want[i][1]) ** 2) ** 2; // pangkat empat: geseran jauh dihukum berat
  for (const i of rest) {
    const [x, y] = want[i].map((v) => Math.max(0, Math.round(v)));
    let best: Cell | undefined;
    for (let r = 2; !best; r += 3)
      for (const [a, b] of around(r)) {
        const to: Cell = [x + a, y + b];
        if (free(to) && (!best || cost(i, to) < cost(i, best))) best = to;
      }
    cells[i] = best;
    taken.add(best.join());
  }
  for (let pass = 0, moved = true; moved && pass < 12; pass++) {
    moved = false;
    rest.forEach((i, n) => {
      for (const [a, b] of around(2)) {
        const to: Cell = [cells[i][0] + a, cells[i][1] + b];
        if (!free(to) || cost(i, to) >= cost(i, cells[i]) - 1e-6) continue;
        taken.delete(cells[i].join());
        taken.add(to.join());
        cells[i] = to;
        moved = true;
      }
      for (const j of rest.slice(n + 1)) {
        if (cost(i, cells[j]) + cost(j, cells[i]) >= cost(i, cells[i]) + cost(j, cells[j]) - 1e-6) continue;
        [cells[i], cells[j]] = [cells[j], cells[i]];
        moved = true;
      }
    });
  }
  return cells;
}

/** Histogram: kotak ditumpuk per lajur selebar `per`. `first` = kelompok yang ditaruh di dasar. */
export function pile(dots: Placed[], axis: "x" | "y", cells: number, per: number, first: number | null = null) {
  const last = Math.max(0, Math.ceil(cells / per) - 1);
  const order = (q: Placed) => (q.rank === first ? -1 : q.rank);
  const filled: number[] = [];
  const at: Cell[] = [];
  let rows = 0;
  for (const i of dots.map((_, i) => i).sort((a, b) => order(dots[a]) - order(dots[b]))) {
    const lane = Math.min(last, Math.floor((dots[i][axis] / 100) * (cells / per)));
    const n = filled[lane] ?? 0;
    filled[lane] = n + 1;
    at[i] = [lane * per + (n % per), Math.floor(n / per)];
    rows = Math.max(rows, at[i][1] + 1);
  }
  return { at, rows };
}
