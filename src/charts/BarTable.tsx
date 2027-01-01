import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import type { Row } from "./bars.layout";
import { Bars, breakable } from "./Bars";
import { layoutTable, type BarTableProps, type Column } from "./table.layout";
import css from "./chart.module.css";

/** Versi layar sempit: tiap kolom berbar jadi daftar sendiri dengan judul, urutan, dan skalanya sendiri. */
function List<D extends Row>({ column: c, table: p }: { column: Column<D>; table: BarTableProps<D> }) {
  const value = (d: D) => Number(d[c.key]);
  const shared = { label: c.title, thickness: 18, gap: 12, format: c.format, tip: p.tip };
  const data = p.data.toSorted((a, b) => value(b) - value(a));
  if (p.lead || c.top) return ( // teks kolomnya ikut di bawah nama, dan skalanya sampai `top`
    <div>
      <p>{c.title}</p>
      <Bars {...shared} names="top" data={p.lead ? p.data : data} value={c.key} trackTo={c.top} sub={p.lead?.text} mute={p.mute} />
    </div>
  );
  return (
    <div>
      <p>{c.title}</p>
      {c.rest
        ? <Bars {...shared} data={data.map((d) => ({ ...d, isi: value(d), sisa: 100 - value(d) }))} series={[{ key: "isi", name: c.title, tone: "main" }, { key: "sisa", name: "", tone: c.rest }]} rail={(d) => c.format(value(d))} />
        : <Bars {...shared} above data={data} value={c.key} hot={c.hot} mute={p.mute} note={c.note ?? p.sub} gain={(d) => { const text = !p.dense && c.tag?.(d); return text ? { text, tone: c.hot?.(d) ? "accent" : undefined } : undefined; }} />}
    </div>
  );
}

/**
 * Tabel yang kolomnya boleh berisi bar. Satu baris satu nama, tiap kolom punya skala sendiri.
 * Di lebar tablet kolom tanpa bar disembunyikan (tetap ada di tooltip) kecuali yang `keep`; di HP jadi satu daftar untuk tiap kolom berbar.
 */
export function BarTable<D extends Row>(p: BarTableProps<D>) {
  const { columns, rows } = layoutTable(p);
  const tracks = (set: typeof columns) => [p.lead ? "auto auto" : "auto", ...set.map((c) => (c.bar ? `minmax(0, ${c.weight ?? 1}fr) auto` : "auto"))].join(" ");
  const value = (cell: (typeof rows)[number]["cells"][number], number: ReactNode, style?: CSSProperties) => (
    <span className={css.value} data-hi={cell.hot || !!cell.tag || undefined} style={style}>
      <b>{number}</b>
      {cell.note && <small>{cell.note}</small>}
      {cell.tag && <small className={css.tag}>{cell.tag}</small>}
    </span>
  );

  return (
    <div className={css.chart}>
      <Reveal
        role="group"
        aria-label={p.label}
        data-marks=""
        className={css.table}
        data-dir="h"
        data-dense={p.dense || undefined}
        data-axis={columns.some((c) => c.ticks.length) || undefined}
        style={{ "--n": rows.length, "--t": p.dense ? "16px" : "22px", "--cols": tracks(columns), "--bars": tracks(columns.filter((c) => c.bar || c.keep)) }}
      >
        <div className={css.head}>
          <span>{p.head}</span>
          {p.lead && <span>{p.lead.title}</span>}
          {columns.map((c) => <span key={c.key} className={c.bar ? undefined : css.right} data-keep={c.keep || undefined} style={{ gridColumn: `${c.at} / span ${c.bar ? 2 : 1}` }}>{c.title}</span>)}
        </div>
        {columns.filter((c) => c.ticks.length).map((c) => (
          <div key={c.key} className={css.lines} style={{ gridColumn: c.at, gridRow: `2 / span ${rows.length}` }}>
            {c.ticks.map((t, i) => <i key={t.text} className={i ? css.tick : `${css.tick} ${css.zero}`} style={{ left: `${t.at}%` }}><span>{t.text}</span></i>)}
          </div>
        ))}
        {rows.map((r, i) => (
          <div
            key={i}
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
            {p.lead && <span className={css.lead}>{p.lead.text(r.d)}</span>}
            {r.cells.map((cell, k) => {
              const c = columns[k];
              const end = `max(3px, ${cell.to}%)`;
              const rest = c.rest && cell.to < 100 && c.rest;
              if (!c.bar) return <span key={c.key} className={css.right} data-keep={c.keep || undefined}>{cell.text}</span>;
              return (
                <Fragment key={c.key}>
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
          </div>
        ))}
      </Reveal>
      <div className={css.lists}>{p.columns.filter((c) => c.bar).map((c) => <List key={c.key} column={c} table={p} />)}</div>
    </div>
  );
}
