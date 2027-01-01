import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { PixelPlot } from "./PixelPlot";
import { Ruler } from "./Ruler";
import { layoutPixels, type Dot, type DotGroup } from "./pixels.layout";
import css from "./pixels.module.css";

export type PixelsProps = {
  label: string;
  data: Dot[];
  groups: DotGroup[];
  axes: { x: string; y: string };
  /** Satu nama yang ditonjolkan, dan tulisan kecil di belakangnya. */
  star: { name: string; note: string };
  /** Sebutan dan keterangan untuk data tanpa nama. */
  anon: { name: string; line: string; key: string };
  /** Angka utamanya. */
  stat: { value: string; at: number; ends: string[]; title: string; note: string };
  format: (v: number) => string;
  tip: (d: Dot) => string[];
};

/**
 * Sebaran: satu kotak satu data, di plot dan di histogram kedua tepinya, di atas skala logaritmik.
 * Tombol kelompoknya sekaligus legenda: yang dipilih turun ke dasar histogram, sisanya memudar.
 */
export function Pixels({ label, data, groups, axes, star, anon, stat, format, tip }: PixelsProps) {
  const view = layoutPixels(data, groups, star.name, format);
  const dots = view.dots.map(({ d, ...at }) => ({
    ...at, hidden: d.name === null, title: d.name ?? anon.name, lines: d.name === null ? [d.group, anon.line] : tip(d),
  }));
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <PixelPlot {...view} dots={dots} axes={axes} star={star}>
        <p className={css.stat}>
          <b><Num>{stat.value}</Num></b>
          <strong>{stat.title}</strong>
          <span>{stat.note}</span>
        </p>
        <Ruler at={stat.at} ends={stat.ends} />
        <p className={css.key}><i />{anon.key}</p>
      </PixelPlot>
    </Reveal>
  );
}
