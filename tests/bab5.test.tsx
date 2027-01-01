import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import * as Bab1 from "@/chapters/bab1/data";
import bab2 from "@/chapters/bab2";
import * as Bab2 from "@/chapters/bab2/data";
import * as Bab3 from "@/chapters/bab3/data";
import * as Bab4 from "@/chapters/bab4/data";
import bab5 from "@/chapters/bab5";
import * as D from "@/chapters/bab5/data";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

const persen = (n: number, of: number) => Math.round((n / of) * 1000) / 10;

test("prestasi per klaster berjumlah 375, dan rata-ratanya cocok dengan pelapornya", () => {
  expect(D.PELAPOR).toBe(Bab1.PELAPOR);
  expect(sum(D.klaster.map((d) => d.total))).toBe(D.PRESTASI);
  expect(sum(D.klaster.map((d) => d.n))).toBe(D.PELAPOR);
  for (const d of D.klaster) {
    expect(Math.round((d.total / d.n) * 100) / 100, d.id).toBe(d.rata);
    expect(d.n, d.id).toBe(Bab2.programOf(d.id).n);
  }
});

test("jajaran tiap Ormawa menjumlah ke total klasternya, dan sepuluh teratas memegang 56,8%", () => {
  for (const d of D.klaster) {
    const values = D.jajaran[d.id];
    expect(sum(values), d.id).toBe(d.total);
    expect(values, d.id).toEqual(values.toSorted((a, b) => b - a));
    const all = [...values, ...Array(d.n - values.length).fill(0)];
    expect((all[Math.ceil(d.n / 2) - 1] + all[Math.floor(d.n / 2)]) / 2, d.id).toBe(d.median);
  }
  const semua = Object.values(D.jajaran).flat().toSorted((a, b) => b - a);
  expect(semua.length).toBe(D.BERPRESTASI);
  expect(semua[0]).toBe(D.pencilan.n);
  expect(sum(semua.slice(0, D.sepuluh.n))).toBe(D.sepuluh.prestasi);
  expect(persen(D.sepuluh.prestasi, D.PRESTASI)).toBe(56.8);
});

test("prestasi yang tidak cocok dengan rincian skalanya sama dengan selisih totalnya", () => {
  expect(sum(Object.values(D.skala)) + D.selisih.lebih.jumlah - D.selisih.kurang.jumlah).toBe(D.PRESTASI);
  expect(persen(D.selisih.lebih.n + D.selisih.kurang.n, D.PELAPOR)).toBe(30.1);
});

test("bidang dan peringkat sama-sama 268 deskripsi, dan persennya seperti di naskah", () => {
  const [bidang, peringkat] = [sum(D.bidang.map((d) => d.n)), sum(D.peringkat.map((d) => d.n))];
  expect([bidang, peringkat]).toEqual([268, 268]);
  expect(persen(D.bidang[0].n + D.bidang[1].n, bidang)).toBe(48.5);
  expect(persen(D.peringkat[0].n + D.peringkat[1].n, peringkat)).toBe(63.4);
  expect(sum(D.JUARA)).toBe(D.peringkat[0].n);
  expect(D.pencilan.nasional + D.pencilan.internasional).toBe(D.pencilan.n);
  expect(D.pencilan.nasional * 2 + D.pencilan.internasional * 3).toBe(D.pencilan.skor);
});

test("sembilan pelapor internasional dan delapan belas kandidat", () => {
  expect([sum(D.sorotan.map((d) => d.internasional)), sum(D.sorotan.map((d) => d.kandidat))]).toEqual([9, 18]);
  expect(sum(D.pilar.map((d) => d.n))).toBe(2993);
});

test("angka dari bab lain sama dengan asalnya", () => {
  const prestasi = Bab3.kaitan.find((d) => d.id === "prestasi")!.cells;
  expect(D.korelasi.filter((d) => "kendali" in d).map((d) => [d.rho, d.kendali])).toEqual(prestasi.map((d) => [d.from, d.to]));
  const program = Bab2.program;
  expect(D.rekap).toEqual({
    cakupan: persen(Bab1.PELAPOR, Bab1.TERDAFTAR),
    realisasi: persen(sum(program.map((d) => d.realisasi)), sum(program.map((d) => d.rencana))),
    kolaborasi: persen(sum(Bab3.frekuensi.map((d) => d.sedang + d.sering)), Bab3.PELAPOR),
    agenda: 5,
    kepuasan: Bab4.indeks.skor,
  });
});

const html = renderToStaticMarkup(<bab5.Page lang="id" />);

test("semua Gambar, Panel, profil, dan subbab ada, dan tidak ada id kembar", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const range = (from: number, to: number, name: string) => Array.from({ length: to - from + 1 }, (_, i) => `${name}-${from + i}`);
  expect(ids).toEqual(expect.arrayContaining([...range(29, 33, "gambar"), ...range(47, 52, "panel"), ...range(1, 4, "5"), ...D.profil.map((d) => `profil-${d.id}`)]));
});

test("tiap rujukan di teks menuju bagian yang ada, termasuk yang ke Bab 2", () => {
  const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  expect(refs.length).toBeGreaterThan(16);
  for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);
  const there = renderToStaticMarkup(<bab2.Page lang="id" />);
  const across = [...html.matchAll(/href="\/kinerja#([^"]+)"/g)].map((m) => m[1]);
  expect(across.length).toBeGreaterThan(0);
  for (const ref of across) expect(there, ref).toContain(` id="${ref}"`);
});

test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal atau tautan", () => {
  for (const text of ["375", "48,1%", "2.993", "51,9%", "5,19", "4,67", "70,0%", "5,2%", "56,8%", "0,81", "16,8% dari total 375", "63 entri", "26,1%", "63,4%", "0,68", "Kendali pengurus: 0,15", "5 dari 9", "50 dari 76", "213 prestasi", "36,6%", "965", "64,0%", "26 Jul", "474", "156 pelapor, 2.993 program", "68,6% kolaborasi, 5 agenda", "Kepuasan 3,62/5", "(56, 37, 48)", "75 dari 156", "9 dari 36 pelapor", "1.000"])
    expect(html.replaceAll("\u00a0", " "), text).toContain(text);
  expect(html).not.toMatch(/\*\*|\]\(|undefined|NaN/);
});
