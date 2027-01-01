import { Dither } from "@/dither/Dither";
import { pacer, wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./skyline.module.css";

export type SkylineProps = {
  label: string;
  /** `values` = satu angka untuk tiap anggota, urut dari yang terbesar. `peak` = keterangan di samping angka anggota tertingginya. */
  data: { name: string; values: number[]; total: string; facts: [string, string][]; peak?: string; tip: string[] }[];
  format: (v: number) => string;
};

/** Satu kelompok satu jajaran, satu batang satu anggotanya: kelihatan apakah jumlahnya rata atau cuma ditopang segelintir. Semua kelompok satu skala. */
export function Skyline({ label, data, format }: SkylineProps) {
  const speed = pacer(data.map((d) => d.values[0]));
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.groups}>
        {data.map((d, i) => (
          <div key={d.name} className={css.group} data-lead={!!d.peak || undefined} style={{ "--wait": `${wait(i, data.length)}ms` }} {...mark(d.name, d.tip, !i)}>
            <div className={css.stage}>
              <div className={css.plot} style={{ "--n": d.values.length, "--most": d.values[0] }}>
                <div className={css.bars}>
                  <Dither tone="main" speed={speed(d.values[0])} shape={{ type: "stacks", heights: d.values.map((v) => v / d.values[0]) }} wave={{ base: 0.52, along: 0.42, amp: 0.04 }} />
                </div>
                {d.peak && <span className={css.peak}><b>{format(d.values[0])}</b> {d.peak}</span>}
              </div>
            </div>
            <div className={css.text}>
              <p>{d.name}</p>
              <b><Num>{d.total}</Num></b>
              {d.facts.map(([name, value]) => <small key={name}>{name} <span>{value}</span></small>)}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
