import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Legend, type LegendItem } from "./Legend";
import { layoutRange, type RangeRow } from "./range.layout";
import css from "./range.module.css";

export type RangeProps<D extends RangeRow> = {
  label: string;
  data: D[];
  /** Nama dan warna titik awal dan titik akhir. */
  ends: [LegendItem, LegendItem];
  format: (v: number) => string;
  axisFormat?: (v: number) => string;
  axis?: number;
  /** Batas sumbunya kalau tidak mulai dari nol. Boleh, karena yang dibaca letak titiknya, bukan panjang bar; angka sumbunya tetap tampil. */
  span?: [number, number];
  /** Nama titiknya ditulis di samping angkanya, jadi tanpa legenda dan tanpa nama baris. Untuk satu baris saja. */
  direct?: boolean;
  /** Namanya panjang: di HP naik ke atas garisnya. */
  stack?: boolean;
  /** Kolom angka di kanan, dengan judulnya. */
  rail?: { title: string; text: (d: D) => string };
  /** Baris tooltip tambahan di bawah kedua angkanya. */
  tip?: (d: D) => string[];
};

type TrackProps = Pick<ReturnType<typeof layoutRange>["rows"][number], "from" | "to" | "back" | "speed"> & {
  values: [number, number];
  ends: [LegendItem, LegendItem];
  format: (v: number) => string;
  direct?: boolean;
};

/** Satu garis dengan dua titik; angkanya selalu di sisi luar. Gelombangnya makin cepat kalau jaraknya makin lebar. */
export function Track({ from, to, back, speed, values, ends, format, direct }: TrackProps) {
  const dots = [{ ...ends[0], v: values[0], at: from, speed: 0 }, { ...ends[1], v: values[1], at: to, speed }];
  return (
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
        <span key={p.name} className={css.value} data-end={k > 0 || undefined} data-left={(k > 0) === back || undefined} style={{ "--tone": `var(--${p.tone})`, ...((k > 0) === back ? { right: `${100 - p.at}%` } : { left: `${p.at}%` }) }}>{direct && <small>{p.name}</small>}{format(p.v)}</span>
      ))}
    </div>
  );
}

/** Dua titik di satu garis: seberapa jauh jarak dua ukuran. */
export function Range<D extends RangeRow>({ label, data, ends, format, axisFormat = format, axis = 4, span, direct, stack, rail, tip }: RangeProps<D>) {
  const { rows, ticks } = layoutRange(data, axis, span);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.range} data-direct={direct || undefined} data-stack={stack || undefined} data-rail={!!rail || undefined} style={{ "--n": rows.length }}>
        {rail && <span className={css.railHead}>{rail.title}</span>}
        <div className={css.lines}>{ticks.map((t) => <i key={t.v} style={{ left: `${t.at}%` }}><span>{axisFormat(t.v)}</span></i>)}</div>
        {rows.map(({ d, ...at }, i) => (
          <div
            key={d.name}
            className={css.row}
            data-lead={d.lead || undefined}
            style={{ "--wait": `${wait(i, rows.length)}ms`, gridRow: i + (rail ? 2 : 1) }}
            {...mark(d.name, [...[d.from, d.to].map((v, k) => `${ends[k].name} ${format(v)}`), ...(tip?.(d) ?? [])], i === 0)}
          >
            <div className={css.name}>{!direct && d.name}</div>
            <Track {...at} values={[d.from, d.to]} ends={ends} format={format} direct={direct} />
            {rail && <b className={css.rail}>{rail.text(d)}</b>}
          </div>
        ))}
      </div>
      {!direct && <Legend items={ends} />}
    </Reveal>
  );
}
