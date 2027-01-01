import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import type { Row } from "./bars.layout";
import { breakable } from "./Bars";
import { layoutTable, type BarTableProps } from "./table.layout";
import css from "./chart.module.css";

/**
 * Tabel yang kolomnya boleh berisi bar. Satu baris satu nama, tiap kolom punya skala sendiri.
 * Di layar sempit tiap baris jadi blok sendiri: nama di atas, bar bersusun di bawahnya, lalu kolom tanpa bar sebaris.
 * Kolom tanpa bar ditulis setelah kolom berbar.
 */
export function BarTable<D extends Row>(p: BarTableProps<D>) {
  const { columns, rows } = layoutTable(p);
  const cols = columns.map((c) => (c.bar ? `minmax(0, ${c.weight ?? 1}fr) auto` : "auto")).join(" ");
  const value = (cell: (typeof rows)[number]["cells"][number], number: ReactNode, style?: CSSProperties) => (
    <span className={css.value} data-hi={cell.hot || !!cell.tag || undefined} style={style}>
      <b>{number}</b>
      {cell.note && <small>{cell.note}</small>}
      {cell.tag && <small className={css.tag}>{cell.tag}</small>}
    </span>
  );

  return (
    <Reveal className={css.chart} role="group" aria-label={p.label} data-marks="">
      <div
        className={css.table}
        data-dir="h"
        data-dense={p.dense || undefined}
        data-axis={columns.some((c) => c.ticks.length) || undefined}
        style={{ "--n": rows.length, "--t": p.dense ? "16px" : "22px", "--cols": `auto ${cols}` }}
      >
        <div className={css.head}>
          <span>{p.head}</span>
          {columns.map((c) => <span key={c.key} className={c.bar ? undefined : css.right} style={{ gridColumn: `${c.at} / span ${c.bar ? 2 : 1}` }}>{c.title}</span>)}
        </div>
        {columns.filter((c) => c.ticks.length).map((c) => (
          <div key={c.key} className={css.lines} style={{ gridColumn: c.at, gridRow: `2 / span ${rows.length}` }}>
            {c.ticks.map((t, i) => <i key={t.text} className={i ? css.tick : `${css.tick} ${css.zero}`} style={{ left: `${t.at}%` }}><span>{t.text}</span></i>)}
          </div>
        ))}
        {rows.map((r, i) => (
          <div
            key={r.d.name}
            className={css.row}
            style={{ gridRow: i + 2, "--wait": `${wait(i, rows.length)}ms` }}
            data-mute={r.mute || undefined}
            data-strong={r.strong || undefined}
            {...mark(r.d.name, r.lines, i === 0)}
          >
            <div className={css.name}>
              <span>{breakable(r.d.name)}</span>
              {p.sub && <small>{p.sub(r.d)}</small>}
            </div>
            {r.cells.map((cell, k) => {
              const c = columns[k];
              const end = `max(3px, ${cell.to}%)`;
              const rest = c.rest && cell.to < 100 && c.rest;
              return c.bar && (
                <Fragment key={c.key}>
                  <span className={css.cellTitle}>{c.short ?? c.title}</span>
                  <div className={css.plot}>
                    <div className={css.seg} data-tip-end={!rest || undefined} style={{ left: 0, width: rest ? `calc(${cell.to}% - 2px)` : end, "--fill": `var(--${cell.tone}-ramp)` }}>
                      <Dither tone={cell.tone} speed={cell.speed} shape={{ type: "bar" }} wave={{ phase: cell.phase }} />
                    </div>
                    {rest && (
                      <div className={css.seg} data-tip-end style={{ left: `${cell.to}%`, width: `${100 - cell.to}%`, "--from-x": `${-cell.to}cqw`, "--fill": `var(--${rest}-ramp)` }}>
                        <Dither tone={rest} shape={{ type: "bar" }} wave={{ phase: cell.phase }} />
                      </div>
                    )}
                    {value(cell, <Num>{cell.text}</Num>, { left: c.rest ? "100%" : end, "--from-x": `${c.rest ? -100 : -cell.to}cqw`, color: `var(--${cell.tone})` })}
                  </div>
                  <div className={css.ghost} aria-hidden>{value(cell, cell.text)}</div>
                </Fragment>
              );
            })}
            {columns.some((c) => !c.bar) && (
              <div className={css.plain}>
                {columns.map((c, k) => !c.bar && (
                  <div key={c.key}>
                    <span className={css.cellTitle}>{c.short ?? c.title}</span>
                    <span className={css.right} data-hi={r.cells[k].hot || undefined}>{r.cells[k].text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Reveal>
  );
}
