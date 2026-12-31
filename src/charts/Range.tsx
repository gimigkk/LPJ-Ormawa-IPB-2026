import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { layoutRange, type RangeRow } from "./range.layout";
import css from "./range.module.css";

export type RangeProps = {
  label: string;
  data: RangeRow[];
  /** Nama titik awal (cincin) dan titik akhir (penuh). */
  ends: [string, string];
  format: (v: number) => string;
  axisFormat?: (v: number) => string;
  axis?: number;
};

/** Dua titik di satu garis: seberapa jauh jarak dua ukuran. Gelombangnya makin cepat kalau jaraknya makin lebar. */
export function Range({ label, data, ends, format, axisFormat = format, axis = 4 }: RangeProps) {
  const { rows, ticks } = layoutRange(data, axis);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <ul className={css.key}>{ends.map((name, i) => <li key={name}><i className={i ? css.full : css.ring} />{name}</li>)}</ul>
      <div className={css.range} style={{ "--n": rows.length }}>
        <div className={css.lines}>{ticks.map((t) => <i key={t.v} style={{ left: `${t.at}%` }}><span>{axisFormat(t.v)}</span></i>)}</div>
        {rows.map(({ d, from, to, back, speed }, i) => {
          const tone = d.hot ? "accent" : "main";
          const [low, high] = back ? [d.to, d.from] : [d.from, d.to];
          return (
            <div
              key={d.name}
              className={css.row}
              data-hi={d.hot || undefined}
              data-back={back || undefined}
              style={{ "--wait": `${wait(i, rows.length)}ms`, "--lo": `${Math.min(from, to)}%`, "--hi": `${Math.max(from, to)}%`, "--c": `var(--${tone})`, gridRow: i + 1 }}
              {...mark(d.name, [`${ends[0]} ${format(d.from)}`, `${ends[1]} ${format(d.to)}`], i === 0)}
            >
              <div className={css.name}>{d.name}{d.sub && <small>{d.sub}</small>}</div>
              <div className={css.plot}>
                <div className={css.link}><Dither tone={tone} speed={speed} swell={0.3} wave={{ base: 0.3, along: 0.5, skew: 0, amp: 0 }} /></div>
                <span className={css.low}>{format(low)}</span>
                <span className={css.high}>{format(high)}</span>
                <i className={css.ring} style={{ left: `${from}%` }} />
                <i className={css.full} style={{ left: `${to}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
