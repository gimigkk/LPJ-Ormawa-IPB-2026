import type { ReactNode } from "react";
import css from "./rich.module.css";

/** "Gambar 1" -> "gambar-1", dipakai sebagai id dan tujuan tautan. */
export const anchor = (label: string) => label.toLowerCase().replaceAll(/[\s.]+/g, "-");

/** Teks naskah: **tebal**, dan rujukan "Gambar 1" / "Panel 2" otomatis jadi tautan. */
export const rich = (text: string): ReactNode[] =>
  text.split(/(\*\*.+?\*\*|(?:Gambar|Figure|Panel) \d+)/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i} className={css.strong}>{part.slice(2, -2)}</strong>;
    return <a key={i} className={css.ref} href={`#${anchor(part)}`}>{part}</a>;
  });

/** Rentang angka (2024–2026) jangan terpotong di ujung baris, panah menempel ke angkanya, dan titik pemisah tidak mengawali baris. */
export const glue = (text: string) => text.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2").replaceAll(" → ", "\u00a0→\u00a0").replaceAll(" · ", "\u00a0· ");
