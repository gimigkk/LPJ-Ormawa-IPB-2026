import type { ReactNode } from "react";
import { Legend, type LegendItem } from "@/charts/Legend";
import { Mist } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { anchor, glue } from "@/ui/rich";
import { Caption } from "./Caption";
import css from "./card.module.css";

export type FigureProps = {
  /** "Gambar 1"; jadi tujuan rujukan di teks. */
  number: string;
  title: string;
  note?: string;
  legend?: LegendItem[];
  source?: string;
  /** Tanpa bingkai sendiri, untuk di dalam Section. */
  bare?: boolean;
  /** Kolom simpulan di kanan chart, isinya `Side`. Di layar sempit turun ke bawahnya. */
  side?: ReactNode;
  children: ReactNode;
};

/** Kartu gambar utama: judul, satu chart, lalu legenda dan sumber. */
export const Figure = ({ number, title, note, legend, source, bare, side, children }: FigureProps) => (
  <figure id={anchor(number)} className={css.figure} data-bare={bare || undefined}>
    <Mist className={css.figureMist} />
    <Caption as="figcaption" number={number} title={title} note={note} />
    <div className={css.chart} data-side={!!side || undefined}>{side ? <><div>{children}</div>{side}</> : children}</div>
    {(legend || source) && (
      <div className={css.foot}>
        {legend && <Legend items={legend} />}
        {source && <span className={css.source}>{source}</span>}
      </div>
    )}
  </figure>
);

export type SideProps = {
  /** "Panel 40", kalau di buku panel ini berdiri sendiri; rujukannya jadi menuju ke sini. */
  number?: string;
  title: string;
  /** Kolomnya lebih lebar, untuk chart yang namanya panjang. */
  wide?: boolean;
  /** Tiap angka boleh punya chart kecil dan catatan di bawahnya. */
  facts: { value: string; text: string; chart?: ReactNode; note?: string }[];
};

/** Simpulan satu gambar dalam beberapa angka, sekartu dengan chart-nya. */
export const Side = ({ number, title, wide, facts }: SideProps) => (
  <aside id={number && anchor(number)} className={css.side} data-wide={wide || undefined}>
    <Caption number={number} title={title} />
    {facts.map((d) => (
      <Reveal key={d.text} className={css.fact}>
        <b><Num>{d.value}</Num></b>
        <div><p>{glue(d.text)}</p>{d.note && <small>{d.note}</small>}</div>
        {d.chart}
      </Reveal>
    ))}
  </aside>
);
