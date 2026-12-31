import type { ReactNode } from "react";
import { Legend, type LegendItem } from "@/charts/Legend";
import { Mist } from "@/dither/surfaces";
import { anchor } from "@/ui/rich";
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
  children: ReactNode;
};

/** Kartu gambar utama: judul, satu chart, lalu legenda dan sumber. */
export const Figure = ({ number, title, note, legend, source, bare, children }: FigureProps) => (
  <figure id={anchor(number)} className={css.figure} data-bare={bare || undefined}>
    <Mist className={css.figureMist} />
    <Caption as="figcaption" number={number} title={title} note={note} />
    <div className={css.chart}>{children}</div>
    {(legend || source) && (
      <div className={css.foot}>
        {legend && <Legend items={legend} />}
        {source && <span className={css.source}>{source}</span>}
      </div>
    )}
  </figure>
);
