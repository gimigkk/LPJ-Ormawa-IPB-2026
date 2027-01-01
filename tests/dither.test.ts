import { expect, test } from "vitest";
import { compile, pack, print, render, type Shape } from "@/dither/engine";
import { hills } from "@/dither/hills";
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
