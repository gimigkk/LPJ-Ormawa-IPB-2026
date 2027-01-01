import { Dither } from "@/dither/Dither";
import { pacer, wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./facets.module.css";

export type FacetsProps = {
  label: string;
  /** Yang dibandingkan, urutannya sama di semua grafik. Yang dibahas punya `hot`, sisanya abu-abu. */
  cols: { name: string; hot?: boolean }[];
  /** Satu ukuran satu grafik dengan skalanya sendiri, dari nol sampai `top`. */
  data: { name: string; values: readonly number[]; top: number; format: (v: number) => string }[];
};

/** Beberapa ukuran yang satuannya beda-beda: satu grafik kolom kecil untuk tiap ukuran. Menunjuk satu kolom menyalakan pasangannya di semua grafik. */
export const Facets = ({ label, cols, data }: FacetsProps) => (
  <Reveal className={css.facets} role="group" aria-label={label} data-marks="">
    {data.map((d, i) => {
      const speed = pacer([...d.values]);
      return (
        <div key={d.name} className={css.facet}>
          <p>{d.name}</p>
          <div className={css.cols} style={{ "--n": cols.length }}>
            {cols.map((c, k) => {
              const end = `max(3px, ${(d.values[k] / d.top) * 100}%)`;
              const text = d.format(d.values[k]);
              return (
                <div key={c.name} className={css.col} data-col={k} data-hot-col={c.hot || undefined} style={{ "--wait": `${wait(i, data.length) + k * 60}ms` }} {...mark(c.name, [`${d.name}: ${text}`], !i && !k)}>
                  <div className={css.plot}>
                    <div className={css.fill} data-tip-end style={{ height: end }}>
                      <Dither tone={c.hot ? "main" : "mute"} shades={c.hot ? [0] : [0, 3]} speed={speed(d.values[k])} shape={{ type: "bar", dir: "up" }} wave={{ phase: (i * 0.3 + k * 0.17) % 1 }} />
                    </div>
                    <b style={{ bottom: end }}><Num>{text}</Num></b>
                  </div>
                  <small>{c.name}</small>
                </div>
              );
            })}
          </div>
        </div>
      );
    })}
  </Reveal>
);
