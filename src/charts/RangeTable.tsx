import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Legend, type LegendItem } from "./Legend";
import { Track } from "./Range";
import { layoutRangeTable, type RangeTableRow } from "./range.layout";
import css from "./range.module.css";

export type RangeTableProps = {
  label: string;
  data: RangeTableRow[];
  /** Judul kolom nama, tiap kolom garis, dan kolom simpulannya. */
  head: { name: string; columns: string[]; status: string };
  /** Nama dan warna titik awal dan titik akhir. */
  ends: [LegendItem, LegendItem];
  /** Nama titik akhir yang abu-abu, di legenda. */
  faded: string;
  format: (v: number) => string;
  axisFormat: (v: number) => string;
  tip: (column: string, cell: RangeTableRow["cells"][number]) => string;
};

/** Tabel berisi Range: apa yang tersisa dari tiap angka setelah sesuatu diperhitungkan. */
export function RangeTable({ label, data, head, ends, faded, format, axisFormat, tip }: RangeTableProps) {
  const { rows, ticks } = layoutRangeTable(data, 3);
  return (
    <Reveal className={`${css.box} ${css.table}`} role="group" aria-label={label} data-marks="">
      <div className={css.grid} style={{ "--cols": head.columns.length, "--n": rows.length }}>
        <div className={css.head}>
          <span>{head.name}</span>
          {head.columns.map((title) => <span key={title}>{title}</span>)}
          <span className={css.status}>{head.status}</span>
        </div>
        {head.columns.map((title, k) => (
          <div key={title} className={css.guide} style={{ gridColumn: k + 2, gridRow: `2 / span ${rows.length}` }}>
            {ticks.map((t) => <i key={t.v} style={{ left: `${t.at}%` }}><span>{axisFormat(t.v)}</span></i>)}
          </div>
        ))}
        {rows.map(({ d, cells }, i) => (
          <div
            key={d.name}
            className={css.line}
            data-strong={d.strong || undefined}
            style={{ gridRow: i + 2, "--wait": `${wait(i, rows.length)}ms` }}
            {...mark(d.name, [...head.columns.map((title, k) => tip(title, d.cells[k])), d.status], i === 0)}
          >
            <span className={css.name}>{d.name}</span>
            {cells.map(({ d: c, ...at }, k) => (
              <div key={head.columns[k]} className={css.cell}>
                <small>{head.columns[k]}</small>
                <Track {...at} values={[c.from, c.to]} ends={d.strong ? ends : [ends[0], { ...ends[1], tone: "mute" }]} format={format} />
              </div>
            ))}
            <span className={css.status}>{d.status}</span>
          </div>
        ))}
      </div>
      <Legend items={[...ends, { name: faded, tone: "mute" }]} />
    </Reveal>
  );
}
