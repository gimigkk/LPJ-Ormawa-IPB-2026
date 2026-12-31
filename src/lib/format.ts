import type { Lang } from "./i18n";

const LOCALE: Record<Lang, string> = { id: "id-ID", en: "en-GB" };

/** Format angka per bahasa: 10.928 dan 78,0% di Indonesia, 10,928 dan 78.0% di Inggris. */
export function formatter(lang: Lang) {
  const num = (v: number, digits = 0) => v.toLocaleString(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const pct = (v: number, digits = 1) => `${num(v, digits)}%`;
  const signed = (v: number, digits = 0) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${num(Math.abs(v), digits)}`;
  return { num, pct, signed };
}
