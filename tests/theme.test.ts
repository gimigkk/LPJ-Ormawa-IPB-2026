import { expect, test } from "vitest";
import { themeCss } from "@/theme/css";
import { contrast, SHARED, THEMES } from "@/theme/tones";

const all = Object.entries(THEMES);

test("teks terbaca di kertas, di pita, dan di atas latar tua (4,5:1)", () => {
  for (const [name, t] of all) {
    for (const tone of [t.main, t.accent, SHARED.mute]) expect(contrast(tone.ink, "#ffffff"), name).toBeGreaterThanOrEqual(4.5);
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
