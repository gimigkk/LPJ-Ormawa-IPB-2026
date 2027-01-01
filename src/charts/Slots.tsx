import Image, { type StaticImageData } from "next/image";
import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./slots.module.css";

export type SlotsProps = {
  label: string;
  /** `slots` = tooltip tiap kotak; kotaknya terisi kalau punya `tone`. Urutan kotaknya sama di semua baris. */
  data: { name: string; logo?: StaticImageData; sub: string; value: string; slots: { name: string; tone?: string; tip: string }[] }[];
};

/** Ada di mana saja: satu baris satu Ormawa, satu kotak satu kategori, dan kotaknya selebar kartu. */
export const Slots = ({ label, data }: SlotsProps) => (
  <Reveal className={css.slots} role="group" aria-label={label} data-marks="">
    {data.map((d, i) => (
      <div key={d.name} className={css.row}>
        {d.logo && <Image src={d.logo} alt="" />}
        <p className={css.name}><b>{d.name}</b><small>{d.sub}</small></p>
        <b className={css.value}><Num>{d.value}</Num></b>
        <div className={css.cells}>
          {d.slots.map((s, j) => (
            <div key={s.name} className={css.cell} data-filled={!!s.tone || undefined} style={{ "--wait": `${wait(i, data.length) + j * 60}ms` }} {...mark(`${d.name}, ${s.name}`, [s.tip], !i && !j)}>
              {s.tone && <Dither tone={s.tone} speed={0.4} spread={0.3} swell={0.1} wave={{ base: 0.45 + (j % 3) * 0.1, along: 0.14, skew: -0.04, amp: 0.04, phase: (j * 0.2 + i * 0.4) % 1 }} />}
            </div>
          ))}
        </div>
      </div>
    ))}
  </Reveal>
);
