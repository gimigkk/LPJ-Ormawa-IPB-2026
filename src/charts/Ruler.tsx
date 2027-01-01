import css from "./ruler.module.css";

export type RulerProps = {
  /** Posisinya di antara 0 dan 1. */
  at: number;
  /** Arti kedua ujungnya. */
  ends: [string, string] | string[];
};

/** Penggaris 0 sampai 1 untuk angka yang besarnya tidak langsung terbaca, seperti korelasi dan indeks Gini. Ikut bergerak bersama Reveal pembungkusnya. */
export const Ruler = ({ at, ends }: RulerProps) => (
  <div className={css.ruler} style={{ "--at": `${at * 100}%` }}>
    <div className={css.line} aria-hidden><i className={css.fill} /><i className={css.pin} /></div>
    <p><span>{ends[0]}</span><span>{ends[1]}</span></p>
  </div>
);
