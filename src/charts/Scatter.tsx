import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { layoutScatter, type Axis, type ScatterDot } from "./scatter.layout";
import css from "./scatter.module.css";

export type ScatterProps<D extends ScatterDot> = {
  label: string;
  data: D[];
  x: Axis;
  y: Axis;
  height?: number;
  /** Titik yang disorot dengan warna aksen. */
  hot?: (d: D) => boolean;
  /** Label tetap dan sisinya; titik lain cukup lewat tooltip. */
  name?: (d: D) => { text: string; side: "left" | "right" | "top" } | undefined;
  tip: (d: D) => string[];
};

/** Hubungan dua angka, satu titik per data. */
export function Scatter<D extends ScatterDot>({ label, data, x, y, height = 250, hot, name, tip }: ScatterProps<D>) {
  const { dots, ticksX, ticksY } = layoutScatter(data, x, y);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <p className={css.label}>{y.label}</p>
      <div className={css.field} style={{ height }}>
        {ticksX.map((t) => <i key={t.text} className={css.x} style={{ left: `${t.at}%` }}><span>{t.text}</span></i>)}
        {ticksY.map((t) => <i key={t.text} className={css.y} style={{ bottom: `${t.at}%` }}><span>{t.text}</span></i>)}
        {dots.map(({ d, x: left, y: bottom, speed }, i) => {
          const tone = hot?.(d) ? "accent" : "main";
          const tag = name?.(d);
          return (
            <div key={d.name} className={css.dot} style={{ left: `${left}%`, bottom: `${bottom}%`, "--wait": `${i * 45}ms`, "--c": `var(--${tone})` }} {...mark(d.name, tip(d), i === 0)}>
              <i><Dither tone={tone} speed={speed} swell={0.22} shape={{ type: "disc" }} wave={{ base: 0.3, along: 0.62, skew: 0, amp: 0 }} /></i>
              {tag && <span data-side={tag.side}>{tag.text}</span>}
            </div>
          );
        })}
      </div>
      <p className={css.label} data-x>{x.label}</p>
    </Reveal>
  );
}
