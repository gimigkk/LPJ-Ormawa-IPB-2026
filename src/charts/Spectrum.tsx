import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./spectrum.module.css";

export type SpectrumProps = {
  label: string;
  /** Arti kedua ujung skalanya, 0 dan 1. */
  ends: string[];
  /** Berurutan dari kiri, begitu juga isinya; kolomnya mulai di tanda yang pertama. */
  groups: { title: string; note: string; mute?: boolean; rows: { name: string; value: number; tip: string[] }[] }[];
  format: (v: number) => string;
};

/** Beberapa angka 0 sampai 1 di satu skala, dikelompokkan menurut letaknya: mana yang nyaris nol dan mana yang tidak. */
export function Spectrum({ label, ends, groups, format }: SpectrumProps) {
  const starts = groups.map((g) => g.rows[0].value * 100);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <p className={css.ends}><span>{ends[0]}</span><span>{ends[1]}</span></p>
      <div className={css.scale} aria-hidden>
        <div className={css.track}><Dither tone="mute" shades={[0, 2]} speed={10} wave={{ base: 0.1, along: 0.5 }} /></div>
        {groups.flatMap((g) => g.rows.map((d) => <i key={d.name} data-mute={g.mute || undefined} style={{ "--at": `${d.value * 100}%`, "--from-x": `${-d.value * 100}cqw` }} />))}
      </div>
      <div className={css.groups} style={{ gridTemplateColumns: starts.map((at, k) => `${at - (starts[k - 1] ?? 0)}fr`).concat(`${100 - starts[starts.length - 1]}fr`).map((w) => `minmax(0, ${w})`).join(" ") }}>
        {groups.map((g, k) => (
          <div key={g.title} style={{ gridColumn: k + 2 }}>
            <p>{g.title}<small>{g.note}</small></p>
            <ul>
              {g.rows.map((d, i) => <li key={d.name} {...mark(d.name, d.tip, !k && !i)}><b><Num>{format(d.value)}</Num></b><span>{d.name}</span></li>)}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
