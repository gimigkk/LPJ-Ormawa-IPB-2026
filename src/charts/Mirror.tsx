import { Dither } from "@/dither/Dither";
import { pacer, wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./mirror.module.css";

export type MirrorProps = {
  label: string;
  /** Nama sisi kiri dan kanan. */
  sides: [string, string];
  /** values = nilai kiri dan kanan, satu skala. Yang dibahas punya `hot`, kedua sisinya atau salah satu saja; sisanya abu-abu. */
  data: { name: string; values: [number, number]; hot?: boolean | [boolean, boolean]; tip: string }[];
  format: (v: number) => string;
};

/** Daftar yang sama diukur dari dua sisi, misalnya saran dan kritik: barnya saling membelakangi dan namanya di tengah. Di HP namanya pindah ke atas barnya. */
export function Mirror({ label, sides, data, format }: MirrorProps) {
  const all = data.flatMap((d) => d.values);
  const most = Math.max(...all);
  const speed = pacer(all);
  return (
    <Reveal className={css.mirror} role="group" aria-label={label} data-marks="">
      <div className={css.head}>{sides.map((s) => <span key={s}>{s}</span>)}</div>
      {data.map(({ hot = false, ...d }, i) => {
        const lit = Array.isArray(hot) ? hot : [hot, hot];
        return (
          <div key={d.name} className={css.row} data-hot-row={lit.includes(true) || undefined} style={{ "--wait": `${wait(i, data.length)}ms` }} {...mark(d.name, [...sides.map((s, k) => `${s} ${format(d.values[k])}`), d.tip], !i)}>
            <span className={css.name}>{d.name}</span>
            {d.values.map((v, k) => (
              <div key={sides[k]} className={css.side} data-hot-side={lit[k] || undefined}>
                <div className={css.fill} style={{ "--size": v / most }}>
                  <Dither tone={lit[k] ? "main" : "mute"} speed={speed(v)} shape={{ type: "bar" }} wave={{ phase: (i * 0.23 + k * 0.4) % 1 }} />
                </div>
                <b><Num>{format(v)}</Num></b>
              </div>
            ))}
          </div>
        );
      })}
    </Reveal>
  );
}
