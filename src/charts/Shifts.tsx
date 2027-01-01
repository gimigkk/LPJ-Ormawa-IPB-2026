import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Arrow, ArrowKey } from "./Arrow";
import { layoutShifts, type ShiftRow } from "./shifts.layout";
import css from "./shifts.module.css";

export type ShiftsProps = {
  label: string;
  data: ShiftRow[];
  /** Judul kolom nama, tiap kolom panah, dan kolom simpulannya. */
  head: { name: string; columns: string[]; status: string };
  /** Arti pangkal dan ujung panahnya, lalu arti panah yang abu-abu kalau belum dijelaskan di catatan gambarnya. */
  legend: { from: string; to: string; faded?: string };
  /** Arahnya beda-beda, jadi panah contoh malah mengecoh: arti pangkal dan ujungnya ditulis di bawah angka baris pertama. */
  direct?: boolean;
  /** Panjang panah terpendek, dalam px. Untuk perubahan yang semuanya kecil; ujungnya tetap tepat di nilainya. */
  least?: number;
  /** Batas sumbunya kalau tidak mulai dari nol. Boleh, karena yang dibaca letak ujung panahnya; angka sumbunya tetap tampil. */
  span?: [number, number];
  /** Jumlah garis bantu. */
  axis?: number;
  format: (v: number) => string;
  axisFormat: (v: number) => string;
  tip: (column: string, cell: ShiftRow["cells"][number]) => string;
};

/** Tabel panah perubahan: pangkalnya angka awal, ujungnya angka setelah sesuatu diperhitungkan. */
export function Shifts({ label, data, head, legend, direct, least, span, axis = 3, format, axisFormat, tip }: ShiftsProps) {
  const { rows, ticks } = layoutShifts(data, axis, span);
  const end = (v: number, name: string, row: number) => <>{format(v)}{direct && !row && <small>{name}</small>}</>;
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.grid} data-direct={direct || undefined} style={{ "--cols": head.columns.length, ...(least && { "--least": `${least}px` }) }}>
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
                {cells.length > 1 && <small>{head.columns[k]}</small>}
                <div className={css.plot}>
                  <Arrow {...at} still={format(c.from) === format(c.to)} tone={d.strong ? "main" : "mute"} start={end(c.from, legend.from, i)} end={end(c.to, legend.to, i)} />
                </div>
              </div>
            ))}
            <span className={css.status}>{d.status}</span>
          </div>
        ))}
      </div>
      {!direct && (
        <ul className={css.legend}>
          <li>{legend.to}<ArrowKey tone="main" />{legend.from}</li>
          {legend.faded && <li><ArrowKey tone="mute" />{legend.faded}</li>}
        </ul>
      )}
    </Reveal>
  );
}
