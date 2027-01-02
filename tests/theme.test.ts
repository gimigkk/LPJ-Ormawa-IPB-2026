import { expect, test } from "vitest";
import { themeCss } from "@/theme/css";
import { contrast, inside, THEMES } from "@/theme/tones";

const all = Object.entries(THEMES);

test("teks terbaca di kertas, di pita, dan di atas latar tua (4,5:1)", () => {
  for (const [name, t] of all) {
    for (const tone of [t.main, t.accent, t.mute]) expect(contrast(tone.ink, "#ffffff"), name).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t.ink, t.soft), name).toBeGreaterThanOrEqual(4.5);
    for (const hex of t.deep.ramp) expect(contrast("#ffffff", hex), `${name} deep ${hex}`).toBeGreaterThanOrEqual(4.5);
  }
});

test("semua tema punya peran yang sama, dan cahaya banner aman untuk teks putih", () => {
  const roles = Object.keys(THEMES.blue).sort();
  for (const [name, t] of all) expect(Object.keys(t).sort(), name).toEqual(roles);
  const glows = [...themeCss().matchAll(/--glow:(#\w{6})/g)].map((m) => m[1]);
  expect(glows).toHaveLength(all.length);
  for (const glow of glows) expect(contrast("#ffffff", glow)).toBeGreaterThanOrEqual(4.5);
});

test("angka di dalam bar bertumpuk terbaca di tengah ramp-nya (4:1)", () => {
  for (const [name, t] of all) for (const key of ["step1", "step2", "step3", "step4", "mute"] as const) {
    const { ramp } = t[key];
    expect(contrast(inside(t[key], t.ink), ramp[Math.floor(ramp.length / 2)]), `${name} ${key}`).toBeGreaterThanOrEqual(4);
  }
});

test("angka heatmap terbaca di seluruh ramp: warna bab di empat warna mudanya, putih di empat warna tuanya (4,5:1)", () => {
  for (const [name, { ink, heat }] of all) {
    expect(heat.ramp).toHaveLength(8);
    heat.ramp.forEach((hex, i) => expect(contrast(i < 4 ? ink : "#ffffff", hex), `${name} heat ${hex}`).toBeGreaterThanOrEqual(4.5));
  }
});
