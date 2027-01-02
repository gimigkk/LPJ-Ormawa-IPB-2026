import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import bab1 from "@/chapters/bab1";
import * as Bab1 from "@/chapters/bab1/data";
import bab2 from "@/chapters/bab2";
import * as D from "@/chapters/bab2/data";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

const total = (rows: readonly { n: number }[]) => sum(rows.map((d) => d.n));

test("program, peserta, dan kegiatan saling cocok antar-gambar", () => {
  expect(D.PELAPOR).toBe(Bab1.PELAPOR);
  for (const d of D.program) expect(d.n, d.id).toBe(Bab1.kepengurusan.find((k) => k.id === d.id)!.n);
  expect(sum(D.program.map((d) => d.rencana))).toBe(D.RENCANA);
  expect(sum(D.program.map((d) => d.realisasi))).toBe(D.REALISASI);
  expect(sum(Object.values(D.capaian))).toBe(D.PELAPOR);
  expect((D.tanpaLebih.realisasi / D.tanpaLebih.rencana) * 100).toBeCloseTo(91.6, 1);
  expect(total(D.skala)).toBe(2903);
  expect(total(D.jangkauan)).toBe(D.PELAPOR);
  expect(total(D.peserta)).toBe(D.PARTISIPASI);

  const kegiatan = total(D.orientasi);
  expect(kegiatan).toBe(3839);
  expect(sum(D.orientasiKlaster.map((d) => d.total))).toBe(kegiatan);
  for (const id of ["kompetensi", "kepemimpinan"] as const) expect(sum(D.orientasiKlaster.map((d) => d[id])), id).toBe(D.orientasi.find((d) => d.id === id)!.n);
  for (const d of D.orientasi) expect(d.top.map(([, n]) => n), d.id).toEqual(d.top.map(([, n]) => n).toSorted((a, b) => b - a));
  expect(total(D.bentuk)).toBe(kegiatan);

  expect(total(D.sdg)).toBe(5026);
  expect(total(D.lingkungan)).toBe(D.sdg.find((d) => d.id === "lingkungan")!.n);
  expect(total(D.kaitan)).toBe(D.PELAPOR);
});

test("dana, skor, dan kelompoknya saling cocok", () => {
  expect(sum(D.dana.map((d) => d.bpptn + d.non))).toBe(D.TOTAL_DANA);
  expect(sum(D.dana.map((d) => d.tanpa))).toBe(37);
  for (const d of D.dana) expect(d.tanpa, d.id).toBeLessThanOrEqual(D.programOf(d.id).n);
  expect(D.dana2025.non + D.dana2025.bpptn).toBeCloseTo(D.dana2025.total, -6);
  expect((sum(D.teratas.map((d) => d.non + d.bpptn)) / D.TOTAL_DANA) * 100).toBeCloseTo(39.2, 1);
  expect(total(D.konsentrasi)).toBe(D.PELAPOR);
  expect(sum(D.konsentrasi.map((d) => d.porsi))).toBeCloseTo(100, 1);

  expect(sum(D.skor)).toBe(D.PELAPOR);
  expect(sum(D.skor.map((n, i) => n * (i + 1))) / D.PELAPOR).toBeCloseTo(4.27, 2);
  expect(total(D.biaya)).toBe(154);
  expect(total(D.biayaSkor)).toBe(154);
  expect(total(D.kelompokDana)).toBe(D.PELAPOR);
  expect(sum(D.kelompokDana.map((d) => d.nPersen))).toBe(154);
  expect(Math.abs(sum(D.kelompokDana.map((d) => d.program * d.n)) - D.REALISASI)).toBeLessThan(10); // rata-ratanya dibulatkan
});

const html = renderToStaticMarkup(<bab2.Page lang="id" />);

test("semua Gambar, Panel, dan subbab ada, dan tidak ada id kembar", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const range = (from: number, to: number, name: string) => Array.from({ length: to - from + 1 }, (_, i) => `${name}-${from + i}`);
  expect(ids).toEqual(expect.arrayContaining([...range(6, 14, "gambar"), ...range(13, 29, "panel"), ...range(1, 7, "2")]));
});

test("tiap rujukan di teks menuju bagian yang ada, termasuk yang ke Bab 1", () => {
  const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  expect(refs.length).toBeGreaterThan(25);
  for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);

  const first = renderToStaticMarkup(<bab1.Page lang="id" />);
  const across = [...html.matchAll(/href="\/lanskap#([^"]+)"/g)].map((m) => m[1]);
  expect(across.length).toBeGreaterThan(0);
  for (const ref of across) expect(first, ref).toContain(` id="${ref}"`);
});

test("ikon ketujuh belas SDG lengkap di Gambar 11, dan semuanya ada di berkas gambarnya", () => {
  const used = [...html.matchAll(/gambar\.svg#g(\d+)"/g)].map((m) => +m[1]).sort((a, b) => a - b);
  expect(used).toEqual(Array.from({ length: 17 }, (_, i) => i + 1));
  const shapes = readFileSync("src/assets/sdg/gambar.svg", "utf8");
  for (const n of used) expect(shapes).toContain(`id="g${n}"`);
});

test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal atau tautan", () => {
  for (const text of ["92,4%", "turun 0,8 poin", "202.303", "70,2%", "HIMPRO HKSA", "1.238", "80,1%", "Rp11,94 M", "Rp848,7 jt", "4/7", "Peringkat 1, 37 kegiatan", "14,8 poin", "2,3", "4 dari 5 Ormawa berdana nol", "0,74", "4,27", "Rp806 rb", "0,68"])
    expect(html.replaceAll("\u00a0", " "), text).toContain(text);
  expect(html).not.toMatch(/\*\*|\]\(|undefined|NaN/);
});
