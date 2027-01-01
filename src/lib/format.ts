import type { Lang } from "./i18n";

/** Satuan uang dari yang terbesar. Jarak ke angkanya spasi yang tidak bisa terpotong. */
const MONEY: Record<Lang, [number, string][]> = {
  id: [[1e9, "\u00a0M"], [1e6, "\u00a0jt"], [1e3, "\u00a0rb"]],
  en: [[1e9, "\u00a0bn"], [1e6, "\u00a0m"], [1e3, "k"]],
};
const LOCALE: Record<Lang, string> = { id: "id-ID", en: "en-GB" };

/** Format angka per bahasa: 10.928 dan 78,0% di Indonesia, 10,928 dan 78.0% di Inggris. */
export function formatter(lang: Lang) {
  const num = (v: number, digits = 0) => v.toLocaleString(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const pct = (v: number, digits = 1) => `${num(v, digits)}%`;
  /** Bagian `n` dari `of`, dalam persen. */
  const share = (n: number, of: number, digits?: number) => pct((n / of) * 100, digits);
  const signed = (v: number, digits = 0) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${num(Math.abs(v), digits)}`;
  /** Rp11,94 M, Rp848,7 jt, Rp806 rb. Ribuan selalu bulat. */
  const rupiah = (v: number, digits?: number) => {
    const [size, unit] = MONEY[lang].find(([s]) => v >= s) ?? [1, ""];
    return `Rp${num(v / size, size < 1e6 ? 0 : (digits ?? (size === 1e9 ? 2 : 1)))}${unit}`;
  };
  return { num, pct, share, signed, rupiah };
}
export type Formatter = ReturnType<typeof formatter>;
