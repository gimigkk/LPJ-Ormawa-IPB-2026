import { Fragment } from "react";
import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { CELL, layoutHeat, type HeatRow } from "./heat.layout";
import css from "./heat.module.css";

export type HeatProps = {
  label: string;
  data: HeatRow[];
  columns: { name: string; note?: string }[];
  /** Judul kolom nama. */
  head?: string;
  domain: [number, number];
  format: (v: number) => string;
  tip: (row: string, column: number, value: number) => string[];
};

/** Heatmap: makin besar nilainya, makin pekat selnya. Angkanya sewarna kertas, seolah lubang di tintanya; di sel yang muda jadi warna bab. */
export function Heat({ label, data, columns, head, domain, format, tip }: HeatProps) {
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.heat} style={{ "--cols": columns.length }}>
        <span className={css.head}>{head}</span>
        {columns.map((c) => <span key={c.name} className={css.col}>{c.name}{c.note && <small>{c.note}</small>}</span>)}
        {layoutHeat(data, domain).map((row, i) => (
          <Fragment key={row.name}>
            <span className={css.name}>{row.name}</span>
            {row.cells.map((c, j) => (
              <div key={columns[j].name} className={css.cell} style={{ "--wait": `${(i + j) * 45}ms`, "--at": +(CELL.base + c.level * CELL.reach + CELL.along / 2).toFixed(3) }} {...mark(`${row.name}, ${columns[j].name}`, tip(row.name, j, c.value), !i && !j)}>
                <Dither tone="heat" speed={c.speed} spread={0.2} swell={0.05} wave={{ base: CELL.base + c.level * CELL.reach, along: CELL.along, skew: -0.06, amp: 0.03, phase: (i * 0.3 + j * 0.2) % 1 }} />
                <b>{format(c.value)}</b>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
      <p className={css.scale} aria-hidden>
        {format(domain[0])}
        <i><Dither tone="heat" spread={0.2} wave={{ base: 0.02, along: 0.96, skew: 0, amp: 0 }} /></i>
        {format(domain[1])}
      </p>
    </Reveal>
  );
}
