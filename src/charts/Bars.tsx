import type { CSSProperties, ReactNode } from "react";
import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutBars, type BarsProps, type Row } from "./bars.layout";
import css from "./chart.module.css";
import { Legend } from "./Legend";

/** Boleh patah setelah garis miring ("Fakultas/Departemen"). */
export const breakable = (name: string) => name.replaceAll("/", "/\u200b");

/**
 * Satu komponen untuk keluarga bar: baris atau kolom, nilai tunggal atau bagian dari 100%.
 * Bar utuh tumbuh dari titik nol bergiliran; angkanya menumpang di ujungnya.
 */
export function Bars<D extends Row>(p: BarsProps<D>) {
  const { dir = "h", thickness = 26, gap = 14, height = 260, pastTone = "mute" } = p;
  const v = dir === "v";
  const names = v ? "left" : (p.names ?? "left");
  const stacked = names !== "left";
  const { rows, ticks, refs, between, reach } = layoutBars(p);
  const ink = (r: (typeof rows)[number]) => `var(--${r.hot ? "accent" : r.mute ? "mute" : typeof p.tone === "string" ? p.tone : "main"})`;

  /** Rentang from..to searah tumbuh; `cut` = celah 2px di awal atau akhirnya. */
  const along = (from: number, to: number, cut?: "start" | "end"): CSSProperties => {
    const size = cut ? `calc(${to - from}% - 2px)` : `${to - from}%`;
    const start = cut === "start" ? `calc(${from}% + 2px)` : `${from}%`;
    return v
      ? { bottom: start, height: size, "--from-y": `${from}cqh` }
      : { left: start, width: size, "--from-x": `${-from}cqw` };
  };

  const label = ({ text, note, gain }: NonNullable<(typeof rows)[number]["label"]>, number: ReactNode) => (
    <>
      <b>{number ?? text}</b>
      {note && <small>{note}</small>}
      {gain && <small className={css.gain} style={gain.tone ? { color: `var(--${gain.tone})` } : undefined}>{gain.text}</small>}
    </>
  );

  const body = rows.map((r, i) => (
    <div
      key={i}
      className={css.row}
      style={{ "--wait": `${wait(i, rows.length)}ms`, ...(stacked ? {} : v ? { gridColumn: i + 2 } : { gridRow: i + 1 }) }}
      data-hi={r.hot || undefined}
      data-mute={r.mute || undefined}
      data-under={refs.some((f) => r.label && r.label.at < f.at) || undefined}
      {...mark(r.d.name, r.lines, i === 0)}
    >
      {names !== "none" && (
        <div className={css.name}>
          {p.icon?.(r.d)}
          <span>{breakable(r.d.name)}</span>
          {p.sub?.(r.d) && <small>{p.sub(r.d)}</small>}
          {!v && !stacked && r.label && (r.label.note || r.label.gain) && ( // di layar sempit catatannya pindah ke samping nama
            <small className={css.aside} aria-hidden>{r.label.note} {r.label.gain && <span style={r.label.gain.tone ? { color: `var(--${r.label.gain.tone})` } : undefined}>{r.label.gain.text}</span>}</small>
          )}
        </div>
      )}
      <div className={css.plot}>
        {r.track && (
          <div className={p.track === "flat" ? `${css.seg} ${css.flat}` : css.seg} data-tip-end style={{ ...along(0, r.track.to), "--fill": "var(--mute-ramp)" }}>
            {p.track === "dither" && <Dither tone="mute" shape={{ type: "bar", dir: v ? "up" : "right", start: +r.track.start.toFixed(4) }} wave={{ base: 0.12, along: 0.7, skew: -0.1, phase: i * 0.13 }} />}
          </div>
        )}
        {r.segs.map((s, k) => {
          const last = k === r.segs.length - 1;
          return (
            <div key={s.id} className={css.seg} data-tip-end={last || undefined} data-over={(last && p.track === "dither" && !!r.track) || undefined} style={{ ...along(s.from, s.to, last ? undefined : "end"), "--fill": `var(--${s.tone}-ramp)` }}>
              <Dither tone={s.tone} speed={s.speed} shape={{ type: "bar", dir: v ? "up" : "right" }} wave={{ phase: s.phase }} />
              {p.inside && <span className={css.inside} style={{ color: `var(--${s.tone}-in)` }}><b>{p.inside(r.d, s.id)}</b></span>}
            </div>
          );
        })}
        {p.dot && r.label && (
          <div className={css.dot} style={{ left: `${r.label.at}%`, "--from-x": `${-r.label.at}cqw` }}>
            <Dither tone={r.segs[0].tone} speed={r.segs[0].speed} shape={{ type: "disc" }} wave={{ base: 0.32, along: 0.5, skew: 0, amp: 0 }} />
          </div>
        )}
        {refs.map((f) => <i key={f.text} className={css.ref} style={{ left: `${f.at}%` }} />)}
        {r.label && !stacked && !r.rail && (
          <span className={css.value} style={{ color: ink(r), ...(v ? { bottom: `${r.label.at}%`, "--from-y": `${r.label.at}cqh` } : { left: `${r.label.at}%`, "--from-x": `${-r.label.at}cqw` }) }}>
            {label(r.label, <Num>{r.label.text}</Num>)}
          </span>
        )}
        {p.parts && r.segs.map((s, k) => (
          <small key={s.id} className={css.part} style={{ width: `${s.to - s.from}%`, ...(k && k === r.segs.length - 1 ? { right: 0 } : { left: `${s.from}%` }) }}>{p.parts!(r.d, s.id)}</small>
        ))}
        {r.callouts.map((c) => (
          <span key={c.title} className={css.callout} style={{ bottom: `${c.from}%`, height: `calc(${c.to - c.from}% - 3px)`, "--c": `var(--${c.tone ?? "main"})` }}>
            <b>{c.title}</b>
            {c.text}
          </span>
        ))}
      </div>
      {!v && names !== "none" && (r.rail || !r.label
        ? <div className={css.rail} data-text>{r.rail}</div>
        : names === "top"
          ? <div className={css.rail}><Num>{r.label.text}</Num></div>
          : <div className={css.ghost} aria-hidden><span className={css.value} style={{ color: ink(r) }}>{label(r.label, null)}</span></div> /* salinan tak terlihat memesan ruang label; di layar sempit justru ini yang tampil */
      )}
      {r.past && (
        <div className={css.past}>
          <div className={css.seg} data-tip-end style={{ ...along(0, r.past.to), "--fill": `var(--${pastTone}-ramp)` }}>
            <Dither tone={pastTone} shape={{ type: "bar" }} wave={{ phase: i * 0.13 }} />
          </div>
          <span className={css.value} style={{ left: `${r.past.to}%`, "--from-x": `${-r.past.to}cqw` }}>{r.past.text}</span>
        </div>
      )}
    </div>
  ));

  return (
    <Reveal className={css.chart} role="group" aria-label={p.label} data-marks="">
      <div
        className={css.bars}
        data-dir={dir}
        data-names={stacked ? "top" : "left"}
        data-across={p.across ? rows.length : undefined}
        data-axis={ticks.length > 0 || undefined}
        data-axis-label={!!p.axisLabel || undefined}
        data-notes={p.above === "notes" ? "own" : p.above || rows.some((r) => r.label?.note || r.label?.gain) || undefined}
        data-column={p.column || undefined}
        data-icons={!!p.icon || undefined}
        data-parts={!!p.parts || undefined}
        data-inside={!!p.inside || undefined}
        data-past={!!p.past || undefined}
        data-dot={p.dot || undefined}
        data-long={rows.length > 10 || undefined}
        data-refs={refs.length > 0 || undefined}
        data-calls={rows.some((r) => r.callouts.length) || undefined}
        style={{ "--n": rows.length, "--calls": Math.max(0, ...rows.flatMap((r) => r.callouts.flatMap((c) => [c.title.length, c.text?.length ?? 0]))), "--fit": +(100 / reach).toFixed(4), "--room": Math.max(0, ...rows.map((r) => r.past?.text.length ?? 0)), "--t": `${thickness}px`, "--gap": `${gap}px`, "--h": `${height}px` }}
      >
        {!stacked && (
          <div className={css.lines}>
            {ticks.map((t) => <i key={t.text} className={css.tick} style={v ? { bottom: `${t.at}%` } : { left: `${t.at}%` }}><span>{t.text}</span></i>)}
            <i className={css.zero} style={v ? { bottom: 0 } : { left: 0 }} />
            {p.axisLabel && <span className={css.axisLabel}>{p.axisLabel}</span>}
            {refs.map((f) => <i key={f.text} className={css.refLine} style={{ left: `${f.at}%` }} />)}
            {refs.map((f) => <span key={f.text} className={css.refText} style={{ "--at": `${f.at}%` }}>{f.text}</span>)}
          </div>
        )}
        {body}
        {between && (
          <div className={css.between} style={{ "--wait": `${wait(rows.length, rows.length + 1)}ms` }}>
            <i style={{ left: `${between.from}%`, width: `${between.to - between.from}%` }} />
            <span style={{ left: `${between.to}%` }}>{between.text}</span>
          </div>
        )}
      </div>
      {rows.some((r) => r.callouts.length) && ( // di layar sempit keterangannya pindah ke bawah chart
        <div className={css.calls} aria-hidden><Legend items={rows.flatMap((r) => r.callouts.map((c) => ({ name: c.title, tone: c.tone ?? "main" }))).reverse()} /></div>
      )}
    </Reveal>
  );
}
