import { Num } from "./Num";
import { glue } from "./rich";
import css from "./words.module.css";

/** Angka ikut bergulir, kecuali tahun. */
const rolls = (word: string) => /^[\d.,]+%?$/.test(word) && !/^20\d\d\b/.test(word);

/** Kalimat besar yang muncul kata demi kata saat induknya (Reveal) terlihat. */
export const Words = ({ children }: { children: string }) =>
  children.split(" ").map((word, i) => (
    <span key={i} className={css.word} style={{ "--i": i }}>
      {rolls(word) ? <><Num>{word}</Num> </> : <span className={css.rise}>{glue(word)} </span>}
    </span>
  ));
