import Image, { type StaticImageData } from "next/image";
import { Dither } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import css from "./ranks.module.css";

export type RanksProps = {
  label: string;
  columns: string[];
  /** Peringkatnya seurut kolom; kosong kalau di luar tiga besar. */
  data: { name: string; logo?: StaticImageData; ranks: (1 | 2 | 3 | undefined)[] }[];
  format: (rank: number) => string;
  tip: (row: number, column: number, rank?: number) => string[];
};

/** Warna tiap peringkat dari ramp `heat`: yang pertama tua dengan tulisan terang, dua berikutnya makin muda. */
const LOOK = {
  1: { shades: [4] as [number], base: 0.5, speed: 0.55 },
  2: { shades: [0, 4] as [number, number], base: 0.72, speed: 0.35 },
  3: { shades: [0, 4] as [number, number], base: 0.4, speed: 0.2 },
};

/** Siapa masuk tiga besar di mana. Satu kotak satu kategori, pekatnya menurut peringkat. Di layar sempit tabelnya diputar, kategorinya jadi baris. */
export const Ranks = ({ label, columns, data, format, tip }: RanksProps) => (
  <Reveal className={css.box} role="group" aria-label={label} data-marks="">
    <div className={css.ranks} style={{ "--cols": columns.length, "--rows": data.length }}>
      {columns.map((name, j) => <span key={name} className={css.col} style={{ "--j": j + 2 }}>{name}</span>)}
      {data.map((d, i) => (
        <div key={d.name} className={css.row} style={{ "--i": i + 2 }}>
          <span className={css.name}>{d.logo && <Image src={d.logo} alt="" />}{d.name}</span>
          {d.ranks.map((rank, j) => (
            <div key={columns[j]} className={css.cell} data-rank={rank} style={{ "--j": j + 2, "--wait": `${(i * 3 + j) * 45}ms` }} {...mark(`${d.name}, ${columns[j]}`, tip(i, j, rank), !i && !j)}>
              {rank && <Dither tone="heat" shades={LOOK[rank].shades} speed={LOOK[rank].speed} spread={0.2} swell={0.05} wave={{ base: LOOK[rank].base, along: 0.16, skew: -0.08, amp: 0.05, phase: (i * 0.3 + j * 0.2) % 1 }} />}
              {rank && <b>{format(rank)}</b>}
            </div>
          ))}
        </div>
      ))}
    </div>
  </Reveal>
);
