import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import bab1 from "@/chapters/bab1";
import * as Bab1 from "@/chapters/bab1/data";
import bab2 from "@/chapters/bab2";
import bab3 from "@/chapters/bab3";
import * as D from "@/chapters/bab3/data";
import { pengikut } from "@/chapters/bab3/pengikut";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

const total = (rows: readonly { n: number }[]) => sum(rows.map((d) => d.n));
const pelapor = (id: string) => { const d = D.frekuensi.find((k) => k.id === id)!; return sum(D.FREKUENSI.map((key) => d[key])); };

test("kolaborasi dan mitra saling cocok antar-gambar", () => {
  expect(D.PELAPOR).toBe(Bab1.PELAPOR);
  for (const d of D.frekuensi) expect(pelapor(d.id), d.id).toBe(Bab1.kepengurusan.find((k) => k.id === d.id)!.n);
  const kali = D.FREKUENSI.map((key) => sum(D.frekuensi.map((d) => d[key])));
  expect(kali).toEqual([7, 42, 42, 65]);
  expect(sum(kali.map((n, i) => n * [0, 1, 3, 6][i]))).toBe(558); // batas bawah tiap jawaban

  expect(total(D.mitra)).toBe(469);
  expect(sum(D.mitra.map((d) => d.lalu))).toBeCloseTo(100, 0);
  const n = Object.fromEntries(D.jenisMitra.map((d) => [d.id, d.n]));
  expect(n.ormawa + n.akademik).toBe(D.mitra[0].n);
  expect(n.swasta + n.konsultan).toBe(D.mitra[1].n);
  /* porsi tiap klaster, dikali pelapornya, kembali ke jumlah Ormawa yang memilih */
  for (const d of D.jenisMitra) expect(sum(d.klaster.map((p, i) => Math.round((p / 100) * pelapor(D.KLASTER[i])))), d.id).toBe(d.n);
});

test("manfaat, pilihan mitra, dan indikator digital saling cocok", () => {
  for (const d of D.manfaat) expect(Math.abs((d.wawasan + d.program) / 2 - d.indeks), d.id).toBeLessThan(0.011); // dari angka yang sudah dibulatkan
  for (const key of ["dampak", "mudah"] as const) expect(sum(D.pilihan.map((d) => d[key])), key).toBe(D.PELAPOR);
  for (const d of D.pilihan) expect(d.sama, d.id).toBeLessThanOrEqual(Math.min(d.dampak, d.mudah));
  expect(sum(D.pilihan.map((d) => d.sama))).toBe(82);

  expect(total(D.jangkauan)).toBe(D.PELAPOR);
  expect(sum(Object.values(D.partisipasi))).toBe(D.PELAPOR);
  expect(sum(Object.values(D.partisipasi2025))).toBeCloseTo(100, 0);
  expect(sum(Object.values(D.interaksi))).toBe(D.PELAPOR);
  expect(D.metrik.find((d) => d.id === "interaksi")!.n).toBe(D.interaksi.valid);
});

test("enam pencilan tetap tanpa nama, dan yang nol tidak ikut ke skala logaritmik", () => {
  expect(pengikut).toHaveLength(D.PELAPOR - 4);
  expect(pengikut.filter((d) => d.name === null)).toHaveLength(6);
  expect(pengikut.every((d) => d.x > 0 && d.y > 0 && D.KLASTER.includes(d.group as (typeof D.KLASTER)[number]))).toBe(true);
});

const html = renderToStaticMarkup(<bab3.Page lang="id" />);

test("semua Gambar, Panel, dan subbab ada, dan tidak ada id kembar", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const range = (from: number, to: number, name: string) => Array.from({ length: to - from + 1 }, (_, i) => `${name}-${from + i}`);
  expect(ids).toEqual(expect.arrayContaining([...range(15, 21, "gambar"), ...range(30, 39, "panel"), ...range(1, 6, "3")]));
});

test("tiap rujukan di teks menuju bagian yang ada, termasuk yang ke Bab 1 dan 2", () => {
  const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  expect(refs.length).toBeGreaterThan(20);
  for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);

  for (const [slug, { Page }] of [["lanskap", bab1], ["kinerja", bab2]] as const) {
    const there = renderToStaticMarkup(<Page lang="id" />);
    const across = [...html.matchAll(new RegExp(`href="/${slug}#([^"]+)"`, "g"))].map((m) => m[1]);
    expect(across.length, slug).toBeGreaterThan(0);
    for (const ref of across) expect(there, ref).toContain(` id="${ref}"`);
  }
});

test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal atau tautan", () => {
  for (const text of ["68,6%", "107 dari 156 Ormawa", "50,5%", "95,5%", "72%", "turun 12,0 poin", "4,44", "85,9%", "70,5%", "82 dari 156 Ormawa", "3,9", "Tidak lagi signifikan", "98,7%", "73,1%", "ρ = 0,406", "HIMAGA", "Ormawa anonim", "−0,014", "3,0%"])
    expect(html.replaceAll("\u00a0", " "), text).toContain(text);
  expect(html).not.toMatch(/\*\*|\]\(|undefined|NaN/);
});
