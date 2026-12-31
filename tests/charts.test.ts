import { expect, test } from "vitest";
import { layoutBars } from "@/charts/bars.layout";
import { layoutDonut, sector } from "@/charts/donut.layout";
import { layoutRange } from "@/charts/range.layout";
import { layoutScatter } from "@/charts/scatter.layout";
import { layoutTable } from "@/charts/table.layout";
import { layoutBridge, layoutUnits } from "@/charts/units.layout";
import { formatter } from "@/lib/format";
import { niceTicks, pacer, wait } from "@/lib/scale";

const { num, pct, signed } = formatter("id");

test("format angka ikut bahasa", () => {
  expect([num(10928), pct(78), signed(16), signed(-2), signed(24.32, 1)]).toEqual(["10.928", "78,0%", "+16", "−2", "+24,3"]);
  expect([formatter("en").num(10928), formatter("en").pct(78)]).toEqual(["10,928", "78.0%"]);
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

test("bagian dari 100% menyambung tanpa celah, nilai nol dilewat", () => {
  const { rows } = layoutBars({ label: "", format: num, data: [{ name: "x", a: 18, b: 0, c: 26 }], series: [{ key: "a", name: "A", tone: "main" }, { key: "b", name: "B", tone: "mute" }, { key: "c", name: "C", tone: "mute" }] });
  const [a, c] = rows[0].segs;
  expect(rows[0].segs).toHaveLength(2);
  expect(c.from).toBe(a.to);
  expect(c.to).toBeCloseTo(100);
});

test("sisa ber-dither: baris mulai setelah bar, kolom berdiri di belakangnya, angka pindah ke ujung sisa", () => {
  const props = { label: "", format: num, track: "dither" as const, trackTo: 100, data: [{ name: "x", value: 40 }, { name: "penuh", value: 100 }] };
  const [row, full] = layoutBars(props).rows;
  expect(row.track).toMatchObject({ from: 40, to: 100, behind: false });
  expect(row.label?.at).toBe(100);
  expect(full.track).toBeUndefined();
  expect(layoutBars({ ...props, dir: "v" }).rows[0].track).toMatchObject({ from: 0, to: 100, start: 0.4, behind: true });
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

test("sorotan bisa memakai tone lain", () => {
  const { rows } = layoutBars({ label: "", format: num, data: [{ name: "a", value: 1 }, { name: "b", value: 2 }, { name: "c", value: 3 }], hot: (d) => (d.name === "a" ? "accent2" : d.name === "b") });
  expect(rows.map((r) => [r.hot, r.segs[0].tone])).toEqual([[true, "accent2"], [true, "accent"], [false, "main"]]);
});

test("kelompok kotak: bagiannya menyambung, kolom dibulatkan ke atas", () => {
  const [d] = layoutUnits([{ name: "x", value: "", parts: [{ n: 37, tone: "main" }, { n: 0, tone: "mute" }, { n: 9, tone: "accent" }] }], 3);
  expect(d.parts.map((p) => [p.from, p.to])).toEqual([[0, 37], [37, 46]]);
  expect(d.cols).toBe(16);
});

test("tangga: tiap langkah mulai di ujung yang sebelumnya, juga saat turun", () => {
  const view = layoutBridge(184, [{ name: "a", delta: 18 }, { name: "b", delta: -1 }, { name: "c", delta: -1 }]);
  expect(view).toMatchObject({ span: 18, from: 0, to: 16 });
  expect(view.steps.map((s) => [s.start, s.n])).toEqual([[0, 18], [17, 1], [16, 1]]);
});

test("rentang tahu kalau arahnya terbalik", () => {
  const { rows, ticks } = layoutRange([{ name: "naik", from: 50, to: 100 }, { name: "turun", from: 75, to: 25 }], 4);
  expect(rows.map((r) => [r.from, r.to, r.back])).toEqual([[50, 100, false], [75, 25, true]]);
  expect(ticks).toHaveLength(5);
});

test("sebaran memakai domainnya sendiri di tiap sumbu", () => {
  const axis = { label: "", ticks: [20], format: num };
  const view = layoutScatter([{ name: "a", x: 20, y: 50 }], { ...axis, domain: [10, 30] }, { ...axis, domain: [0, 200] });
  expect(view.dots[0]).toMatchObject({ x: 50, y: 25 });
  expect(view.ticksX).toEqual([{ at: 50, text: "20" }]);
});

test("donut: juring menutup satu putaran, bentuknya berawal dari pusat", () => {
  const slices = layoutDonut([{ name: "a", value: 69, tone: "main" }, { name: "b", value: 87, tone: "mute" }]);
  expect(slices[0].share * 100).toBeCloseTo(44.2, 1);
  expect([slices[0].from, slices[1].from, slices[1].to]).toEqual([0, slices[0].to, 1]);
  expect(sector(0, 0.25)).toMatch(/^polygon\(50% 50%,/);
});
