"use client"; // supaya kiriman halamannya cukup berisi angkanya, bukan semua gulungannya

import css from "./num.module.css";

const isWords = (text: string) => !/\d/.test(text) || /[a-z]/i.test(text); // "LPJ 2027" bukan jumlah

/** Satu gulungan: angka ke-n berputar n kali sebelum berhenti; huruf cukup naik dari dua baris di bawah. */
function Reel({ char, turn, words }: { char: string; turn: number; words: boolean }) {
  const last = words ? 2 : turn * 10 + Number(char);
  const strip = words ? `\n\n${char}` : Array.from({ length: last + 1 }, (_, i) => i % 10).join("\n");
  return (
    <span className={css.digit}>
      <span className={css.size}>{char}</span>
      <span className={css.reel} style={{ "--i": turn, "--to": `${(-last * 100) / (last + 1)}%` }}>{strip}</span>
    </span>
  );
}

/**
 * Angka bergulir saat induknya (Reveal) terlihat. Markup saja, geraknya di CSS.
 * Teks aslinya tetap ada untuk pembaca layar dan mesin pencari.
 */
export function Num({ children: text }: { children: string }) {
  const words = isWords(text);
  let turn = 0;
  return (
    <>
      <span className="sr">{text}</span>
      <span className={css.drum} data-words={words || undefined} aria-hidden>
        {[...text].map((char, i) =>
          (words ? char !== " " : /\d/.test(char))
            ? <Reel key={i} char={char} turn={turn++} words={words} />
            : <span key={i}>{char}</span>,
        )}
      </span>
    </>
  );
}
