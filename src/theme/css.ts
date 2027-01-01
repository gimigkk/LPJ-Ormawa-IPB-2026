import { contrast, NEUTRAL, PRINT, SHARED, THEMES, underWhite, type Tone } from "./tones";

/** --main (teks), --main-solid, --main-ramp (dipakai kanvas dither dan gradien cadangannya). */
const vars = (name: string, { ramp, ink, solid }: Tone) => `--${name}:${ink};--${name}-solid:${solid};--${name}-ramp:${ramp.join(",")};`;
const block = (selector: string, body: string) => `${selector}{${body}}`;

/** Sampai posisi mana (0..1) di satu ramp teks putih belum terbaca. Negatif kalau terbaca dari ujung mudanya. */
const tooPale = (ramp: string[]) => (ramp.findIndex((hex) => contrast("#ffffff", hex) >= 3) - 0.4) / (ramp.length - 1);

/** Seluruh warna situs sebagai variabel CSS. Ditulis sekali di <head>; komponen tinggal memakai var(--...). */
export function themeCss() {
  const shared = [
    ...Object.entries(NEUTRAL).map(([name, color]) => `--${name}:${color};`),
    ...Object.entries(SHARED).map(([name, tone]) => vars(name, tone)),
    `--print-ramp:${PRINT.join(",")};`,
  ].join("");
  const themes = Object.entries(THEMES).map(([name, { ink, soft, ...tones }]) => {
    const { main, step1, step3, heat } = tones;
    return block(`[data-theme="${name}"]`, [
      `--ink:${ink};--soft:${soft};`,
      ...Object.entries(tones).map(([key, tone]) => vars(key, tone)),
      `--pale:${main.ramp[1]};--mid:${main.ramp[2]};--glow:${underWhite(step3.ramp[1], step3.ink)};`,
      `--heat-pale:${tooPale(heat.ramp).toFixed(3)};`,
      `--mist-ramp:transparent,${step1.ramp[0]},${step1.ramp[1]};`,
      `--sky-ramp:transparent,${main.ramp[1]},${step1.ramp[2]};`,
      `--veil-ramp:${ink},transparent;`,
      `--edge:color-mix(in srgb,${ink} 14%,#fff);`,
    ].join(""));
  });
  return [block(":root", shared), ...themes].join("\n");
}
