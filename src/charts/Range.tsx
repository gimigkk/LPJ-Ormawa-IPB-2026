import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Legend, type LegendItem } from "./Legend";
import { layoutRange, type RangeRow } from "./range.layout";
import css from "./range.module.css";

export type RangeProps = {
  label: string;
  data: RangeRow[];
  /** Nama dan warna titik awal dan titik akhir. */
  ends: [LegendItem, LegendItem];
  format: (v: number) => string;
  axisFormat?: (v: number) => string;
  axis?: number;
  /** Batas sumbunya kalau tidak mulai dari nol. Boleh, karena yang dibaca letak titiknya, bukan panjang bar; angka sumbunya tetap tampil. */
  span?: [number, number];
  /** Nama titiknya ditulis di samping angkanya, jadi tanpa legenda dan tanpa nama baris. Untuk satu baris saja. */
  direct?: boolean;
};

/** Dua titik di satu garis: seberapa jauh jarak dua ukuran. Gelombangnya makin cepat kalau jaraknya makin lebar. */
export function Range({ label, data, ends, format, axisFormat = format, axis = 4, span, direct }: RangeProps) {
  const { rows, ticks } = layoutRange(data, axis, span);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.range} data-direct={direct || undefined} style={{ "--n": rows.length }}>
        <div className={css.lines}>{ticks.map((t) => <i key={t.v} style={{ left: `${t.at}%` }}><span>{axisFormat(t.v)}</span></i>)}</div>
        {rows.map(({ d, from, to, back, speed }, i) => {
          const dots = [{ ...ends[0], v: d.from, at: from, speed: 0 }, { ...ends[1], v: d.to, at: to, speed }];
          return (
            <div
              key={d.name}
              className={css.row}
              data-lead={d.lead || undefined}
              style={{ "--wait": `${wait(i, rows.length)}ms`, gridRow: i + 1 }}
              {...mark(d.name, dots.map((p) => `${p.name} ${format(p.v)}`), i === 0)}
            >
              <div className={css.name}>{!direct && d.name}</div>
              <div className={css.plot}>
                <div className={css.link} style={{ left: `${Math.min(from, to)}%`, width: `${Math.abs(to - from)}%`, transformOrigin: back ? "100%" : "0" }}>
                  <Dither tone={ends[1].tone} speed={speed} swell={0.34} wave={{ base: 0.5, along: 0.2, skew: 0, amp: 0 }} />
                </div>
                {dots.map((p, k) => (
                  <div key={p.name} className={css.dot} data-end={k > 0 || undefined} style={{ left: `${p.at}%` }}>
                    <Dither tone={p.tone} speed={p.speed} shape={{ type: "disc" }} wave={{ base: 0.32, along: 0.5, skew: 0, amp: 0 }} />
                  </div>
                ))}
                {dots.map((p, k) => (
                  <span key={p.name} className={css.value} data-left={(k > 0) === back || undefined} style={{ color: `var(--${p.tone})`, ...((k > 0) === back ? { right: `${100 - p.at}%` } : { left: `${p.at}%` }) }}>{direct && <small>{p.name}</small>}{format(p.v)}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {!direct && <Legend items={ends} />}
    </Reveal>
  );
}
