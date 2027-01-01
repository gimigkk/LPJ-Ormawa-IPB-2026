import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { layoutShifts, type ShiftRow } from "./shifts.layout";
import css from "./shifts.module.css";

export type ShiftsProps = {
  label: string;
  data: ShiftRow[];
  /** Judul kolom nama, tiap kolom panah, dan kolom simpulannya. */
  head: { name: string; columns: string[]; status: string };
  /** Arti pangkal dan ujung panahnya, lalu arti panah yang abu-abu. */
  legend: { from: string; to: string; faded: string };
  format: (v: number) => string;
  axisFormat: (v: number) => string;
  tip: (column: string, cell: ShiftRow["cells"][number]) => string;
};

/** Tabel panah perubahan: pangkalnya angka awal, ujungnya angka setelah sesuatu diperhitungkan. */
export function Shifts({ label, data, head, legend, format, axisFormat, tip }: ShiftsProps) {
  const { rows, ticks } = layoutShifts(data, 3);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.grid} style={{ "--cols": head.columns.length }}>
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
            {cells.map(({ d: c, from, to, back, speed }, k) => {
              const still = format(c.from) === format(c.to);
              return (
                <div key={head.columns[k]} className={css.cell}>
                  <small>{head.columns[k]}</small>
                  <div className={css.plot}>
                    <div
                      className={css.shift}
                      data-back={back || undefined}
                      data-still={still || undefined}
                      style={{ [back ? "left" : "right"]: `${back ? to : 100 - to}%`, width: `${Math.abs(from - to)}%` }}
                    >
                      <div className={css.sweep}><div className={css.arrow}>
                        <Dither tone={d.strong ? "main" : "mute"} speed={speed} swell={0.24} wave={{ base: 0.46, along: 0.44, skew: 0, amp: 0.04 }} />
                      </div></div>
                      <span className={css.from}>{format(c.from)}</span>
                      <b className={css.to}>{format(c.to)}</b>
                    </div>
                  </div>
                </div>
              );
            })}
            <span className={css.status}>{d.status}</span>
          </div>
        ))}
      </div>
      <ul className={css.legend}>
        <li>{legend.to}<i className={css.key} aria-hidden />{legend.from}</li>
        <li><i className={css.key} data-faded aria-hidden />{legend.faded}</li>
      </ul>
    </Reveal>
  );
}
