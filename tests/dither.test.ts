import { expect, test, vi } from "vitest";
import { BAYER, compile, pack, print, render, type Shape } from "@/dither/engine";
import { flow } from "@/dither/flow";
import { hills } from "@/dither/hills";
import { drawVeil } from "@/dither/OpenVeil";
import { VEIL } from "@/dither/surfaces";

const colors = ["#dbeafe", "#5ba0e8", "#0066cc", "#0a3a82", "#071770"];
const draw = (shape: Shape, travel = 0, gain = 0, cols = 80, rows = 40) => {
  const tex = compile({ cols, rows, shape, levels: colors.length });
  const out = new Uint32Array(cols * rows);
  render(tex, out, pack(colors), travel, gain);
  return { tex, out };
};
const share = (out: Uint32Array, hex: string) => out.filter((v) => v === pack([hex])[0]).length / out.length;

test("bar mengisi semua sel dan cuma memakai warna ramp", () => {
  const { tex, out } = draw({ type: "bar" });
  expect(tex.index.length).toBe(80 * 40);
  expect(new Set(out).isSubsetOf(new Set(pack(colors)))).toBe(true);
});

test("bar makin tua ke ujungnya, ke kanan maupun ke atas", () => {
  const right = draw({ type: "bar" }).out;
  const col = (from: number, to: number) => right.filter((_, i) => i % 80 >= from && i % 80 < to);
  expect(share(col(60, 80), colors[4])).toBeGreaterThan(share(col(0, 20), colors[4]));
  const up = draw({ type: "bar", dir: "up" }).out;
  expect(share(up.slice(0, 800), colors[4])).toBeGreaterThan(share(up.slice(-800), colors[4]));
});

test("gelombang mengubah gambar, dan kembali sama setelah satu putaran", () => {
  const still = draw({ type: "bar" }).out;
  expect(draw({ type: "bar" }, 0.3, 0.13).out).not.toEqual(still);
  expect(draw({ type: "bar" }, 1, 0.13).out).toEqual(draw({ type: "bar" }, 0, 0.13).out);
});

test("latar yang memudar menyisakan sel kosong", () => {
  const { tex } = draw({ type: "mist" });
  expect(tex.index.length).toBeGreaterThan(0);
  expect(tex.index.length).toBeLessThan(80 * 40);
});

test("bukit mengisi penuh, dan cuma berjalan kalau diberi drift", () => {
  const at = (drift: number, time: number, entered = 1) => {
    const out = new Uint32Array(80 * 40);
    hills({ cols: 80, rows: 40, levels: colors.length, wavelength: 75, seed: 0.3, drift })(out, pack(colors), { time, travel: 0, gain: 0, entered });
    return out;
  };
  expect(new Set(at(1, 5)).isSubsetOf(new Set(pack(colors)))).toBe(true); // tidak ada sel kosong
  expect(at(0, 5)).toEqual(at(0, 0));
  expect(at(1, 5)).not.toEqual(at(1, 0));
  expect(at(1, 0, 0)).not.toEqual(at(1, 0));
});

test("arus: cuma mengisi pitanya, makin tua ke ujung, dan mengalir ke arah ujungnya", () => {
  const [cols, rows] = [120, 60];
  const paint = flow({ cols, rows, levels: colors.length, from: 0.5, to: 0, size: 0.5, pace: 20 });
  const at = (time: number) => { const out = new Uint32Array(cols * rows); paint(out, pack(colors), { time }); return out; };
  const still = at(0);
  expect([still[0], still[rows * cols - 1]]).toEqual([0, 0]); // pojok kiri atas dan kanan bawah di luar pita
  expect(Array.from({ length: cols }, (_, x) => [...still].filter((v, i) => i % cols === x && v).length).every((n) => n >= rows / 2)).toBe(true); // tidak ada kolom yang bolong

  const dark = (out: Uint32Array, x: number) => [...out].reduce((sum, v, i) => sum + (i % cols === x ? pack(colors).indexOf(v) + 1 : 0), 0); // 0 = kosong
  const part = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => dark(still, from + i) / rows).reduce((a, b) => a + b);
  expect(part(90, 120)).toBeGreaterThan(part(0, 30));

  // sesudah sebentar, polanya lebih mirip pola awal yang digeser ke kanan daripada yang digeser ke kiri
  const tall = paintFlat(20);
  const gapTo = (shift: number) => tall.before.slice(20, 100).reduce((sum, v, i) => sum + Math.abs(tall.after[20 + i + shift] - v), 0);
  expect(gapTo(6)).toBeLessThan(gapTo(-6));
});

test("arus yang beloknya selesai lebih awal, sisanya lurus", () => {
  const [cols, rows] = [120, 60];
  const out = new Uint32Array(cols * rows);
  flow({ cols, rows, levels: colors.length, from: 0.5, to: 0, size: 0.5, bend: 0.5, pace: 20 })(out, pack(colors), { time: 0 });
  const filled = (x: number) => Array.from({ length: rows }, (_, y) => +!!out[y * cols + x]).join("");
  expect(new Set([70, 90, 119].map(filled)).size).toBe(1);
  expect(filled(10)).not.toBe(filled(70));
});

/** Pita lurus sebelum dan sesudah 0,3 detik: tua rata-rata tiap kolom. */
function paintFlat(pace: number) {
  const [cols, rows] = [120, 60];
  const paint = flow({ cols, rows, levels: colors.length, from: 0, to: 0, size: 1, pace });
  const mean = (time: number) => {
    const out = new Uint32Array(cols * rows);
    paint(out, pack(colors), { time });
    return Array.from({ length: cols }, (_, x) => Array.from({ length: rows }, (_, y) => pack(colors).indexOf(out[y * cols + x])).reduce((a, b) => a + b) / rows);
  };
  return { before: mean(0), after: mean(0.3) };
}

test("kotak satuan: jumlahnya pas, kolom demi kolom, dan tidak saling menempel", () => {
  const filled = (from: number, to: number) => new Set(compile({ cols: 40, rows: 20, levels: 5, shape: { type: "units", down: 2, from, to } }).index);
  const cells = 9 * 9; // sisi 10 sel, satu di antaranya celah
  expect(filled(0, 3).size).toBe(3 * cells);
  expect(filled(0, 3).isDisjointFrom(filled(3, 8))).toBe(true);
  expect([filled(1, 2).has(10 * 40), filled(1, 2).has(0)]).toEqual([true, false]); // kotak kedua ada di bawah yang pertama
});

test("jajaran: satu kolom satu nilai dari dasar, yang terkecil tetap kelihatan, dan antarkolom ada celah", () => {
  const [cols, rows] = [12, 10];
  const { index } = compile({ cols, rows, levels: 5, shape: { type: "stacks", heights: [1, 0.5, 0.01] } });
  const tall = Array.from({ length: cols }, (_, x) => [...index].filter((i) => i % cols === x).length);
  expect(tall).toEqual([10, 10, 10, 0, 5, 5, 5, 0, 1, 1, 1, 0]);
  expect([...index].filter((i) => i % cols === 8)).toEqual([(rows - 1) * cols + 8]);
});

test("juring donut cuma mengisi bagiannya, tanpa sel di luar lingkaran", () => {
  const half = compile({ cols: 60, rows: 60, levels: 5, shape: { type: "arc", from: 0, to: 0.5, inner: 0.6 } });
  const right = half.index.filter((i) => i % 60 >= 30).length;
  expect(right / half.index.length).toBeGreaterThan(0.94);
  expect(half.index).not.toContain(59);
});

test("warna dikemas RGBA dan transparent jadi kosong", () => {
  const bytes = new Uint8Array(pack(["#0066cc", "transparent"]).buffer);
  expect([...bytes]).toEqual([0x00, 0x66, 0xcc, 0xff, 0, 0, 0, 0]);
});

test("warna yang dipendekkan jadi tiga digit tetap terbaca", () => {
  expect([...pack(["#fff", "#1af"])]).toEqual([...pack(["#ffffff", "#11aaff"])]);
});

test("tepi yang larut: baris terbawah selalu tertutup penuh, baris teratas selalu bersih", () => {
  const [cols, rows] = [230, 21];
  const tex = compile({ cols, rows, shape: { type: "bar", dir: "up" }, wave: VEIL, spread: 1, levels: 2, wavelength: 50 });
  const out = new Uint32Array(cols * rows);
  const veil = pack(["#ffffff", "transparent"]);
  for (let step = 0; step < 16; step++) {
    render(tex, out, veil, step / 16, 0.1);
    expect(out.slice(-cols).every((v) => v === veil[0])).toBe(true);
    expect(out.slice(0, cols).every((v) => v === 0)).toBe(true);
  }
});

test("tirai di frame pertama sama persis dengan hasil mesinnya, jadi tidak berkedip waktu skrip utamanya mulai", () => {
  const [cols, rows] = [230, 64];
  const drawn = new Set<number>();
  const pen = { fillStyle: "", fillRect: (x: number, y: number) => drawn.add(y * cols + x) };
  const canvas = { parentElement: { offsetWidth: cols * 3, offsetHeight: rows * 3 }, getContext: () => pen, style: {} };
  vi.stubGlobal("devicePixelRatio", 1);
  vi.stubGlobal("getComputedStyle", () => ({ getPropertyValue: () => "#ffffff" }));
  drawVeil(canvas as unknown as HTMLCanvasElement, [...BAYER], VEIL, 3);
  vi.unstubAllGlobals();

  const out = new Uint32Array(cols * rows);
  render(compile({ cols, rows, shape: { type: "bar", dir: "up" }, wave: VEIL, spread: 1, levels: 2 }), out, pack(["#ffffff", "transparent"]), 0, 0);
  expect([...out.keys()].filter((i) => (out[i] !== 0) !== drawn.has(i))).toEqual([]);
  expect(drawn.size).toBeGreaterThan(cols);
});

test("cetakan latar: larut di tepi dan di ujung gambar, tengahnya kosong untuk teks", () => {
  const [cols, rows] = [200, 300];
  const out = new Uint32Array(cols * rows);
  const inked = (y: number, x = 0, n = cols) => out.slice(y * cols + x, y * cols + x + n).some((v) => v !== 0);
  const gray = pack(["transparent", "#f5f5f5", "#e0e0e0"]);
  const dark = new Float32Array(cols * rows).fill(1);
  print(out, gray, dark, { cols });
  expect([inked(0), inked(150), inked(rows - 1)]).toEqual([false, true, false]);
  print(out, gray, dark, { cols, end: 180, clear: true });
  expect([inked(90, 0, 20), inked(90, 85, 30), inked(181)]).toEqual([true, false, false]);
});
