import Image from "next/image";
import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutLeaders, type Leader, type LeaderGroup } from "./leaders.layout";
import chart from "./chart.module.css";
import css from "./leaders.module.css";

export type LeadersProps = {
  label: string;
  data: LeaderGroup[];
  format: (v: number) => string;
  /** Baris tooltip; `rank` mulai dari 1. */
  tip: (group: string, value: number, rank: number) => string[];
};

/** Logo, atau dua kata pertama namanya kalau logonya belum ada. */
const Badge = ({ name, logo }: Leader) =>
  logo ? <Image src={logo} alt="" className={css.logo} /> : <span className={css.initials} aria-hidden>{name.split(" ").slice(0, 2).join("\n")}</span>;

/** Papan peringkat kecil untuk tiap kelompok: yang teratas paling pekat, dan semua barnya satu skala. */
export function Leaders({ label, data, format, tip }: LeadersProps) {
  const groups = layoutLeaders(data);
  return (
    <Reveal className={`${chart.chart} ${css.leaders}`} role="group" aria-label={label} data-marks="">
      <div className={css.grid}>
        {groups.map((g, i) => (
          <div key={g.name} className={css.group} style={{ "--wide": g.wide, "--mid": g.mid }}>
            <p className={css.title}>{g.name}{g.note && <small>{g.note}</small>}</p>
            {g.top.map((d, k) => {
              const tone = k ? "step2" : "main";
              return (
                <div key={d.name} className={`${chart.row} ${css.item}`} data-first={!k || undefined} style={{ "--wait": `${wait(i, groups.length) + k * 60}ms` }} {...mark(d.name, tip(g.name, d.value, k + 1), !i && !k)}>
                  <Badge {...d} />
                  <span className={css.name}>{d.name}</span>
                  <div className={chart.plot} data-dir="h">
                    <div className={`${chart.seg} ${chart.flat}`} style={{ left: 0, width: "100%" }} data-tip-end />
                    <div className={chart.seg} data-tip-end style={{ left: 0, width: `${d.to}%`, "--fill": `var(--${tone}-ramp)` }}>
                      <Dither tone={tone} speed={d.speed} shape={{ type: "bar" }} wave={{ phase: (i * 0.33 + k * 0.2) % 1 }} />
                    </div>
                  </div>
                  <b className={css.value}><Num>{format(d.value)}</Num></b>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Reveal>
  );
}
