import { expect, test } from "vitest";
import { layoutBars } from "@/charts/bars.layout";
import { layoutDiverging } from "@/charts/diverging.layout";
import { layoutDonut, sector } from "@/charts/donut.layout";
import { layoutHeat } from "@/charts/heat.layout";
import { layoutLeaders } from "@/charts/leaders.layout";
import { layoutPixels, pile, seat, type Dot } from "@/charts/pixels.layout";
import { layoutRange } from "@/charts/range.layout";
import { layoutGrowth } from "@/charts/growth.layout";
import { layoutSankey, SLIM } from "@/charts/sankey.layout";
import { layoutShifts } from "@/charts/shifts.layout";
import { layoutTable } from "@/charts/table.layout";
import { layoutChanges, layoutUnits } from "@/charts/units.layout";
import { formatter } from "@/lib/format";
import { niceTicks, pacer, wait } from "@/lib/scale";

const { num, pct, signed } = formatter("id");

test("format angka ikut bahasa", () => {
  expect([num(10928), pct(78), signed(16), signed(-2), signed(24.32, 1)]).toEqual(["10.928", "78,0%", "+16", "−2", "+24,3"]);
  expect([formatter("en").num(10928), formatter("en").pct(78)]).toEqual(["10,928", "78.0%"]);
});

test("rupiah memakai satuan yang pas, dan satuannya ikut bahasa", () => {
  const { rupiah } = formatter("id");
  expect([rupiah(11936232037), rupiah(848691500), rupiah(806202), rupiah(0), rupiah(2001903, 2)].map((t) => t.replace("\u00a0", " "))).toEqual(["Rp11,94 M", "Rp848,7 jt", "Rp806 rb", "Rp0", "Rp2,00 jt"]);
  expect(formatter("en").rupiah(11936232037)).toBe("Rp11.94\u00a0bn");
});

test("garis bantu bulat dan mencakup nilai terbesar", () => {
  expect(niceTicks(200)).toEqual([0, 50, 100, 150, 200]);
  expect(niceTicks(76)).toEqual([0, 20, 40, 60, 80]);
});

test("nilai lebih besar, gelombang lebih cepat; baris terakhir tidak telat lama", () => {
  const speed = pacer([3, 46, 76]);
  expect([speed(3), speed(76), speed(0)]).toEqual([10, 120, 0]);
  expect(speed(46)).toBeGreaterThan(speed(3));
  expect(wait(1, 3)).toBe(70);
  expect(wait(14, 15)).toBe(350);
});

test("bar tunggal: panjang sebanding nilai, angka di ujungnya", () => {
  const { rows, ticks } = layoutBars({ label: "", format: num, axis: 4, data: [{ name: "a", value: 80 }, { name: "b", value: 20 }] });
  expect(rows.map((r) => r.segs[0].to)).toEqual([100, 25]);
  expect(rows[1].label).toMatchObject({ at: 25, text: "20" });
  expect(ticks.at(-1)).toEqual({ at: 100, text: "80" });
});

test("bar pembanding dan garis acuan memakai skala yang sama dengan barnya", () => {
  const { rows, refs } = layoutBars({ label: "", format: num, data: [{ name: "x", value: 50, lalu: 100 }, { name: "y", value: 10, lalu: 20 }], past: (d) => d.lalu, refs: [{ at: 25, text: "median" }], mute: (d) => d.name === "y" });
  expect(rows.map((r) => [r.segs[0].to, r.past?.to, r.past?.text])).toEqual([[50, 100, "100"], [10, 20, "20"]]);
  expect(rows.map((r) => r.segs[0].tone)).toEqual(["main", "mute"]);
  expect(refs).toEqual([{ at: 25, text: "median" }]);
});

test("bar dua arah: tengah netralnya selalu di satu garis, dan satu skala untuk semua baris", () => {
  const { rows, zero } = layoutDiverging([{ name: "a", parts: [10, 20, 70] }, { name: "b", parts: [2, 6, 2] }]);
  for (const r of rows) {
    expect((r.mid[0] + r.mid[1]) / 2).toBeCloseTo(zero);
    expect(r.from + ((r.to - r.from) * r.heart) / 100).toBeCloseTo(zero);
  }
  expect(rows[1].size).toEqual([20, 60, 20]);
  expect(rows[0].to - rows[0].from).toBeCloseTo(rows[1].to - rows[1].from);
  expect([Math.min(...rows.map((r) => r.from)), Math.max(...rows.map((r) => r.to))]).toEqual([0, 100]);
});

test("bar tumpuk menurut nilai: panjangnya mengikuti jumlahnya, angkanya di ujung", () => {
  const { rows } = layoutBars({ label: "", format: num, absolute: true, data: [{ name: "x", a: 60, b: 40 }, { name: "y", a: 0, b: 50 }], series: [{ key: "a", name: "A", tone: "main" }, { key: "b", name: "B", tone: "mute" }] });
  expect(rows[0].segs.map((s) => [s.from, s.to])).toEqual([[0, 60], [60, 100]]);
  expect(rows[1].segs.map((s) => [s.from, s.to])).toEqual([[0, 50]]);
  expect(rows.map((r) => [r.label?.at, r.label?.text])).toEqual([[100, "100"], [50, "50"]]);
});

test("tiga teratas: satu skala untuk semua kelompok", () => {
  const [a, b] = layoutLeaders([{ name: "a", top: [{ name: "x", value: 40 }] }, { name: "b", top: [{ name: "y", value: 10 }] }]);
  expect([a.top[0].to, b.top[0].to]).toEqual([100, 25]);
  expect(a.top[0].speed).toBeGreaterThan(b.top[0].speed);
});

test("bagian dari 100% menyambung tanpa celah, nilai nol dilewat", () => {
  const { rows } = layoutBars({ label: "", format: num, data: [{ name: "x", a: 18, b: 0, c: 26 }], series: [{ key: "a", name: "A", tone: "main" }, { key: "b", name: "B", tone: "mute" }, { key: "c", name: "C", tone: "mute" }] });
  const [a, c] = rows[0].segs;
  expect(rows[0].segs).toHaveLength(2);
  expect(c.from).toBe(a.to);
  expect(c.to).toBeCloseTo(100);
});

test("sisa ber-dither berdiri di belakang bar, gradasinya mulai di ujung bar, dan angka pindah ke ujung sisa", () => {
  const props = { label: "", format: num, track: "dither" as const, trackTo: 100, data: [{ name: "x", value: 40 }, { name: "penuh", value: 100 }] };
  const [row, full] = layoutBars(props).rows;
  expect(row.track).toEqual({ to: 100, start: 0.4 });
  expect(row.label?.at).toBe(100);
  expect(full.track).toBeUndefined();
});

test("tabel: tiap kolom punya skala dan sorotan sendiri", () => {
  const { rows, columns } = layoutTable({
    label: "", data: [{ name: "x", a: 10, b: 900 }, { name: "y", a: 5, b: 300 }],
    columns: [{ key: "a", title: "A", bar: true, format: num }, { key: "b", title: "B", bar: true, format: num, hot: (d) => d.name === "x" }],
  });
  expect(rows[1].cells.map((c) => Math.round(c.to))).toEqual([50, 33]);
  expect(rows[0].cells.map((c) => c.tone)).toEqual(["main", "accent"]);
  expect(columns.map((c) => c.at)).toEqual([2, 4]);
});

test("kolom tabel bersisa: nilainya persen, jadi skalanya selalu 0 sampai 100", () => {
  const { rows } = layoutTable({ label: "", data: [{ name: "x", a: 55 }, { name: "y", a: 80 }], columns: [{ key: "a", title: "A", bar: true, format: num, rest: "accent" }] });
  expect(rows.map((r) => Math.round(r.cells[0].to))).toEqual([55, 80]);
});

test("sorotan bisa memakai tone lain", () => {
  const { rows } = layoutBars({ label: "", format: num, data: [{ name: "a", value: 1 }, { name: "b", value: 2 }, { name: "c", value: 3 }], hot: (d) => (d.name === "a" ? "accent2" : d.name === "b") });
  expect(rows.map((r) => [r.hot, r.segs[0].tone])).toEqual([[true, "accent2"], [true, "accent"], [false, "main"]]);
});

test("kelompok kotak: bagiannya menyambung, kolom dibulatkan ke atas", () => {
  const [d] = layoutUnits([{ name: "x", value: "", parts: [{ n: 37, tone: "main" }, { n: 0, tone: "mute" }, { n: 9, tone: "accent" }] }], 3);
  expect(d.parts.map((p) => [p.from, p.to])).toEqual([[0, 37], [37, 46]]);
  expect(d.cols).toBe(16);
});

test("naik ke kanan garis nol, turun ke kirinya, dan totalnya pas", () => {
  const view = layoutChanges([{ name: "a", delta: 9 }, { name: "b", delta: -2 }, { name: "c", delta: -1 }]);
  expect(view).toMatchObject({ left: 2, right: 9, total: 6 });
  expect(view.rows.map((d) => [d.start, d.n])).toEqual([[2, 9], [0, 2], [1, 1]]);
});

test("rentang tahu kalau arahnya terbalik", () => {
  const { rows, ticks } = layoutRange([{ name: "naik", from: 50, to: 100 }, { name: "turun", from: 75, to: 25 }], 4);
  expect(rows.map((r) => [r.from, r.to, r.back])).toEqual([[50, 100, false], [75, 25, true]]);
  expect(ticks).toHaveLength(5);
});

test("donut: juring menutup satu putaran, bentuknya berawal dari pusat", () => {
  const slices = layoutDonut([{ name: "a", value: 69, tone: "main" }, { name: "b", value: 87, tone: "mute" }]);
  expect(slices[0].share * 100).toBeCloseTo(44.2, 1);
  expect([slices[0].from, slices[1].from, slices[1].to]).toEqual([0, slices[0].to, 1]);
  expect(sector(0, 0.25)).toMatch(/^polygon\(50% 50%,/);
});

test("heatmap: pekatnya sebanding nilai di dalam rentangnya", () => {
  const [row] = layoutHeat([{ name: "a", cells: [0, 50, 100, 120] }], [0, 100]);
  expect(row.cells.map((c) => c.level)).toEqual([0, 0.5, 1, 1]);
  expect(row.cells.map((c) => c.deep)).toEqual([false, true, true, true]);
  expect(row.cells.map((c) => c.at)).toEqual([0, 0, 1, 1]);
  expect(row.cells[2].speed).toBeGreaterThan(row.cells[1].speed);
});

test("panah perubahan: semua kolomnya satu sumbu", () => {
  const { rows, ticks } = layoutShifts([
    { name: "a", status: "", strong: true, cells: [{ from: 0.4, to: 0.2 }, { from: 0.6, to: 0.3 }] },
    { name: "b", status: "", strong: false, cells: [{ from: 0.2, to: 0 }, { from: 0, to: 0.1 }] },
  ], 3);
  expect(rows.map((r) => r.cells.length)).toEqual([2, 2]);
  expect(rows[0].cells[0].to).toBeCloseTo(rows[1].cells[0].from); // 0,2 di kolom mana pun letaknya sama
  expect(ticks[0].v).toBe(0);
});

const dots = (n: number): Dot[] => Array.from({ length: n }, (_, i) => ({ name: `o${i}`, group: i % 3 ? "A" : "B", x: 10 ** (1 + (i % 7) / 3), y: 10 ** (1 + (i % 5) / 2) }));

test("sebaran: sumbunya logaritmik dan kelompoknya terhitung", () => {
  const { dots: placed, ticks, groups } = layoutPixels([...dots(30), { name: "bintang", group: "A", x: 1000, y: 1000 }], [{ name: "A", tone: "a" }, { name: "B", tone: "b" }], "bintang", num);
  expect(ticks.x.map((t) => t.text).slice(0, 3)).toEqual(["10", "100", "1.000"]);
  expect(ticks.x[2].at - ticks.x[1].at).toBeCloseTo(ticks.x[1].at - ticks.x[0].at);
  expect(groups.map((g) => g.count)).toEqual([21, 10]);
  expect(placed.filter((d) => d.star)).toHaveLength(1);
});

test("sebaran: satu kotak satu tempat, dan histogramnya memuat semuanya", () => {
  const { dots: placed } = layoutPixels(dots(60), [{ name: "A", tone: "a" }, { name: "B", tone: "b" }], "o7", num);
  const cells = seat(placed, 60, 40);
  expect(new Set(cells.map(String)).size).toBe(60);
  expect(cells.flat().every((v) => v >= 0)).toBe(true);
  const { at, rows } = pile(placed, "x", 60, 3, 1);
  expect(new Set(at.map(String)).size).toBe(60);
  expect(rows).toBe(Math.max(...at.map(([, y]) => y)) + 1);
  /* kelompok yang dipilih duduk di dasar lajurnya */
  const lane = (i: number) => Math.floor(at[i][0] / 3);
  placed.forEach((d, i) => { if (d.rank === 1) for (const [j, e] of placed.entries()) if (e.rank !== 1 && lane(j) === lane(i)) expect(at[j][1]).toBeGreaterThanOrEqual(at[i][1]); });
});

test("perubahan: semua panah berangkat dari garis nol, dan yang melonjak tidak menggencet yang lain", () => {
  const { zero, rows } = layoutGrowth([{ name: "naik", from: 100, to: 110 }, { name: "turun", from: 100, to: 50 }, { name: "melonjak", from: 1, to: 17 }]);
  expect(rows.map((r) => r.from)).toEqual([zero, zero, zero]);
  expect(rows.map((r) => [r.back, r.broken])).toEqual([[false, false], [true, false], [false, true]]);
  expect(rows[1].to).toBe(0);
  expect(rows[2].to).toBe(100);
  expect((rows[0].to - zero) / (zero - rows[1].to)).toBeCloseTo(10 / 50); // skalanya sama ke kiri dan ke kanan
  expect(rows[2].to - zero).toBeGreaterThan(zero - rows[1].to); // yang melonjak panahnya paling panjang
  expect(rows[2].change).toBe(1600);
});

test("aliran: tebalnya sebanding nilainya, menyambung di kedua ujung, dan yang nol tidak digambar", () => {
  const { sources, targets, height } = layoutSankey([{ name: "a", parts: [10, 70] }, { name: "b", parts: [5, 15] }, { name: "c", parts: [0, 0.01] }]);
  const [a, b, c] = targets;
  expect(a.flows[1].size / b.flows[0].size).toBeCloseTo(70 / 5, 1);
  expect(a.flows[1].at).toBeCloseTo(a.flows[0].size); // di tujuan, pita kedua tepat di bawah yang pertama
  expect(c.flows.map((f) => f.source)).toEqual([1]);
  expect(c.flows[0].size).toBe(2); // yang terkecil tetap kelihatan
  expect(sources[1].size).toBeCloseTo(a.flows[1].size + b.flows[1].size + 2, 1);
  expect(c.top + c.size).toBeLessThanOrEqual(height);
  expect(a.flows[1].speed).toBeGreaterThan(b.flows[1].speed);
});

test("aliran di HP: tiap tujuan yang tipis punya ruang tulisan di atasnya, dan pitanya sudah lurus di sana", () => {
  const { targets } = layoutSankey([{ name: "a", parts: [10, 70] }, { name: "b", parts: [5, 15] }, { name: "c", parts: [0, 0.01] }], SLIM);
  const [a, b, c] = targets;
  expect([a.roomy, b.roomy, c.roomy]).toEqual([true, false, false]); // yang tebal memuat tulisannya sendiri
  for (const [above, below] of [[a, b], [b, c]]) expect(below.top - above.top - above.size).toBeCloseTo(SLIM.gap + SLIM.head, 1);
  const edge = b.flows[1].clip.slice(8, -1).split(",").map((p) => p.split(" ").map(parseFloat)).filter(([x]) => x >= 100 * SLIM.bend.thin);
  expect(new Set(edge.map(([, y]) => y)).size).toBe(2); // tinggal tepi atas dan tepi bawahnya
});
