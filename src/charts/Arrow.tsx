import type { ReactNode } from "react";
import { Dither } from "@/dither/Dither";
import css from "./arrow.module.css";

export type ArrowProps = {
  /** Letak pangkal dan ujungnya dalam persen; `back` kalau mengarah ke kiri. Dari layoutRange. */
  from: number;
  to: number;
  back: boolean;
  speed: number;
  /** Angkanya tidak berubah: bulatannya saja, tanpa arah. */
  still?: boolean;
  /** Yang tepat di nilainya pangkalnya, bukan ujungnya: untuk panah-panah yang berangkat dari satu garis. */
  pin?: boolean;
  /** Melewati skalanya, jadi batangnya digambar putus. */
  broken?: boolean;
  tone: string;
  /** Tulisan di pangkal dan di ujung. */
  start: ReactNode;
  end: ReactNode;
};

/** Panah piksel satu perubahan: bulatan abu-abunya nilai awal, ujungnya nilai akhir. Ditaruh di dalam kotak ber-position. */
export const Arrow = ({ from, to, back, speed, still, pin, broken, tone, start, end }: ArrowProps) => (
  <div
    className={css.shift}
    data-back={back || undefined}
    data-still={still || undefined}
    data-broken={broken || undefined}
    style={{ ...(pin ? { [back ? "right" : "left"]: `${back ? 100 - from : from}%` } : { [back ? "left" : "right"]: `${back ? to : 100 - to}%` }), width: still ? 0 : `${Math.abs(from - to)}%` }}
  >
    <div className={css.sweep}><div className={`${css.arrow} ${css.shape}`}>
      <Dither tone={tone} speed={speed} swell={0.24} wave={{ base: 0.46, along: 0.44, skew: 0, amp: 0.04 }} />
    </div></div>
    <i className={css.dot} />
    <span className={css.from}>{start}</span>
    <b className={css.to}>{end}</b>
  </div>
);

/** Sebelum dan sesudah sebaris, dengan panah kecil di tengahnya. */
export const BeforeAfter = ({ from, to, label }: { from: string; to: string; label: string }) => (
  <span className={css.pair} role="img" aria-label={label}>{from}<i className={css.shape} /><b>{to}</b></span>
);

/** Panah kecil untuk legenda, mengarah ke kiri. */
export const ArrowKey = ({ tone }: { tone: string }) => <span className={css.key} aria-hidden><i className={css.dot} /><i className={css.shape} style={{ background: `var(--${tone}-solid)` }} /></span>;
