import { Fragment } from "react";
import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { layoutHeat, type HeatRow } from "./heat.layout";
import css from "./heat.module.css";

/** Potongan ramp `heat`: empat warna muda, lalu empat warna tua. */
const PALE: [number, number] = [0, 4];
const DEEP: [number] = [4];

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

/** Heatmap satu warna: makin besar nilainya, makin pekat selnya, dan nol tidak diisi. Mulai tengah skala angkanya sewarna kertas, seolah lubang di tintanya. */
export function Heat({ label, data, columns, head, domain, format, tip }: HeatProps) {
  const unit = format(domain[1]).endsWith("%") && "%"; // di layar sempit disembunyikan
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.heat} style={{ "--cols": columns.length, "--longest": Math.max(...columns.map((c) => c.name.length)) }}>
        <span className={css.head}>{head}</span>
        {columns.map((c) => <span key={c.name} className={css.col}>{c.name}{c.note && <small>{c.note}</small>}</span>)}
        {layoutHeat(data, domain).map((row, i) => (
          <Fragment key={row.name}>
            <span className={css.name}>{row.name}</span>
            {row.cells.map((c, j) => (
              <div key={columns[j].name} className={css.cell} data-none={c.level === 0 || undefined} data-deep={c.deep || undefined} style={{ "--wait": `${(i + j) * 45}ms` }} {...mark(`${row.name}, ${columns[j].name}`, tip(row.name, j, c.value), !i && !j)}>
                {c.level > 0 && <Dither tone="heat" shades={c.deep ? DEEP : PALE} speed={c.speed} spread={0.2} swell={0.05} wave={{ base: 0.02 + c.at * 0.82, along: 0.14, skew: -0.08, amp: 0.04, phase: (i * 0.3 + j * 0.2) % 1 }} />}
                <b>{format(c.value).replace(/%$/, "")}{unit && <small>{unit}</small>}</b>
              </div>
            ))}
          </Fragment>
        ))}
        <p className={css.scale} aria-hidden>
          {format(domain[0])}
          <i><Dither tone="heat" shades={PALE} spread={0.2} wave={{ base: 0.02, along: 0.96, skew: 0, amp: 0 }} /></i>
          {format((domain[0] + domain[1]) / 2)}
          <i><Dither tone="heat" shades={DEEP} spread={0.2} wave={{ base: 0.02, along: 0.96, skew: 0, amp: 0 }} /></i>
          {format(domain[1])}
        </p>
      </div>
    </Reveal>
  );
}
