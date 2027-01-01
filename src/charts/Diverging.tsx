import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutDiverging, type DivergingRow } from "./diverging.layout";
import css from "./diverging.module.css";

export type DivergingProps<D extends DivergingRow> = {
  label: string;
  data: D[];
  /** Judul sisi kiri, tengah, dan kanan. */
  sides: [string, string, string];
  /** Teks tiap bagian: kiri dan kanan di luar bar, tengah di dalamnya. */
  format: (v: number) => string;
  /** Kolom angka paling kanan. Judulnya di atas kolom, atau di depan tiap angkanya kalau sempit. */
  rail: { title: string; text: (d: D) => string };
  tip: (d: D) => string[];
};

/** Bar yang condong ke dua arah dari satu garis tengah, untuk jawaban yang punya lawan: kurang puas, netral, puas. */
export function Diverging<D extends DivergingRow>({ label, data, sides, format, rail, tip }: DivergingProps<D>) {
  const { rows, zero } = layoutDiverging(data);
  const [low, high] = rows[0].mid;
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.grid} style={{ "--n": rows.length, "--zero": `${zero}%` }}>
        <div className={css.sides} aria-hidden>
          <span style={{ right: `${100 - low}%` }}>{sides[0]}</span>
          <span style={{ left: `${zero}%`, translate: "-50% 0" }}>{sides[1]}</span>
          <span style={{ left: `${high}%` }}>{sides[2]}</span>
        </div>
        <span className={css.railHead} aria-hidden>{rail.title}</span>
        <div className={css.axis} aria-hidden><i /></div>
        {rows.map((r, i) => (
          <div key={r.d.name} className={css.row} style={{ gridRow: i + 2, "--wait": `${wait(i, rows.length)}ms` }} {...mark(r.d.name, tip(r.d), i === 0)}>
            <span className={css.name}>{r.d.name}</span>
            <div className={css.plot}>
              <div className={css.bar} style={{ left: `${r.from}%`, width: `${r.to - r.from}%`, "--heart": `${r.heart}%` }}>
                <div className={css.low} style={{ flexGrow: r.size[0] }}><Dither tone="mute" shades={[1]} speed={r.speed[0]} shape={{ type: "bar" }} wave={{ phase: (i * 0.33) % 1 }} /></div>
                <div className={css.mid} style={{ flexGrow: r.size[1] }}><b>{format(r.d.parts[1])}</b></div>
                <div className={css.high} style={{ flexGrow: r.size[2] }}><Dither tone="main" speed={r.speed[2]} shape={{ type: "bar" }} wave={{ phase: (i * 0.33 + 0.1) % 1 }} /></div>
              </div>
              <b className={css.end} data-low="" style={{ right: `${100 - r.from}%`, "--from-x": `${zero - r.from}cqw` }}><Num>{format(r.d.parts[0])}</Num></b>
              <b className={css.end} style={{ left: `${r.to}%`, "--from-x": `${zero - r.to}cqw` }}><Num>{format(r.d.parts[2])}</Num></b>
            </div>
            <b className={css.rail}><small>{rail.title}</small><Num>{rail.text(r.d)}</Num></b>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
