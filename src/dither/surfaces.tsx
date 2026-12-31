import { Dither, type DitherProps } from "./Dither";
import css from "./dither.module.css";

const FLAT = { base: 0, along: 1, skew: 0, amp: 0 };
type Extra = { className?: string };

const surface = (name: string, className = "", props: DitherProps) => (
  <i className={`${css.surface} ${css[name]} ${className}`} aria-hidden>
    <Dither {...props} />
  </i>
);

/** Biru tua berlipat (warna ikut bab) yang berkilau pelan: kaki panel, banner, penutup bab. */
export const Dune = ({ seed = 0, speed = 14, className }: Extra & { seed?: number; /** px per detik */ speed?: number }) =>
  surface("dune", className, { tone: "deep", shape: { type: "dune", seed }, wave: FLAT, spread: 0.6, speed, swell: 0.26 });

/** Dither pucat di pojok kanan atas kertas. */
export const Mist = ({ className }: Extra) => surface("mist", className, { tone: "mist", shape: { type: "mist" }, wave: { ...FLAT, along: 1.1 }, spread: 0.8 });

/** Balok-balok besar di ujung kanan tab subbab. */
export const Sky = ({ className }: Extra) => surface("sky", className, { tone: "sky", shape: { type: "mist" }, wave: { ...FLAT, along: 1.25 }, spread: 0.9, cell: 5 });

/** Ujung pita keterangan yang pecah jadi balok. */
export const Crumble = ({ className }: Extra) => surface("crumble", className, { tone: "soft", shape: { type: "crumble" }, cell: 6 });

/** Bagian bawah gambar yang larut jadi piksel ke warna --ink di bawahnya. Tepinya pasang surut pelan. */
export const Veil = ({ className }: Extra) =>
  surface("veil", className, {
    tone: "veil", cell: 5, spread: 1, speed: 26, swell: 0.12, enter: 1800,
    shape: { type: "bar", dir: "up" }, wave: { base: 0, along: 1.05, skew: 0, amp: 0.13, kc: 1.6, ka: 0.3 },
  });

/** Awan pucat di belakang kutipan. */
export const Cloud = ({ className }: Extra) => surface("cloud", className, { tone: "mist", shape: { type: "cloud" }, wave: { ...FLAT, along: 1.3 }, spread: 0.9, cell: 3 });
