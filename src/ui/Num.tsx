import css from "./num.module.css";

/** Angka yang bergulir saat kartunya (Reveal) terlihat. Di sini cuma teks biasa; gulungannya dirakit roll() di saat itu, lalu dibongkar lagi. */
export const Num = ({ children }: { children: string }) => <span className={css.num} data-num="">{children}</span>;
