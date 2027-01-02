import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutDonut, sector, type Slice } from "./donut.layout";
import css from "./donut.module.css";

export type DonutProps = {
  label: string;
  data: Slice[];
  center: { value: string; label: string };
  format: (v: number) => string;
  /** Angka kedua yang lebih kecil, misalnya jumlahnya kalau yang utama persen. */
  extra?: (v: number) => string;
  tip: (d: Slice, share: number) => string[];
};

const HOLE = 0.6; // bagian jari-jari yang kosong

/** Donut: masuk sebagai pie utuh, lalu lubangnya terbuka. Keterangannya di samping, muncul searah jarum jam. */
export function Donut({ label, data, center, format, extra, tip }: DonutProps) {
  const slices = layoutDonut(data);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="" data-donut="">
      <div className={css.face}>
        <p className={css.center}><b><Num>{center.value}</Num></b><span>{center.label}</span></p>
        <div className={css.pie} style={{ "--hole": HOLE }}>
          {slices.map((s, i) => (
            <div key={s.name} className={css.slice} style={{ clipPath: sector(s.from, s.to) }} {...mark(s.name, tip(s, s.share), i === 0)}>
              <Dither cell={3} tone={s.tone} speed={s.speed} spread={0.34} shape={{ type: "arc", from: s.from, to: s.to, inner: HOLE }} wave={{ base: 0.28, along: 0.72, skew: -0.33, amp: 0 }} />
            </div>
          ))}
        </div>
      </div>
      <ul className={css.key} data-extra={!!extra || undefined}>
        {slices.map((s) => (
          <li key={s.name} style={{ "--wait": `${Math.round(450 + ((s.from + s.to) / 2) * 350)}ms` }}>
            <i style={{ background: `var(--${s.tone}-solid)` }} /><span>{s.name}{s.note && <small>{s.note}</small>}</span><b>{format(s.value)}</b>{extra && <small>{extra(s.value)}</small>}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
