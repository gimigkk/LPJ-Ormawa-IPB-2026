import { Dither, type DitherProps } from "./Dither";
import css from "./dither.module.css";

const FLAT = { base: 0, along: 1, skew: 0, amp: 0 };
export const VEIL_CELL = 3; // px
export const VEIL = { base: -0.26, along: 1.52, skew: 0, amp: 0.12, kc: 1.6, ka: 0.3 };
type Extra = { className?: string };

const surface = (name: string, className = "", props: DitherProps) => (
  <i className={`${css.surface} ${css[name]} ${className}`} aria-hidden>
    <Dither {...props} />
  </i>
);

type Rolling = Extra & { seed?: number; /** laju kilau, px per detik */ speed?: number; /** laju bukitnya sendiri; dengan ini bukitnya juga naik saat pertama terlihat */ drift?: number };
/** Bukit halus di latar tua (warna ikut bab) yang berkilau pelan: kaki panel, banner, penutup bab, footer. */
export const Dune = ({ seed = 0, speed = 14, drift = 0, className }: Rolling) =>
  surface("dune", className, { tone: "deep", shape: { type: "hills", seed, drift }, speed, swell: 0.26, enter: drift ? 2200 : 0 });

/** Dither pucat di pojok kanan atas kertas. base negatif supaya piksel terakhirnya habis sebelum tepi, tanpa garis potong. */
export const Mist = ({ className }: Extra) => surface("mist", className, { tone: "mist", shape: { type: "mist" }, wave: { ...FLAT, base: -0.12, along: 1.22 }, spread: 0.8 });

/** Balok-balok besar di ujung kanan tab subbab. */
export const Sky = ({ className }: Extra) => surface("sky", className, { tone: "sky", shape: { type: "mist" }, wave: { ...FLAT, along: 1.25 }, spread: 0.9, cell: 5 });

/**
 * Bagian bawah gambar yang larut jadi piksel ke warna --ink di bawahnya. Tepinya pasang surut pelan.
 * Rentangnya sengaja melewati 0 dan 1: di puncak gelombang pun baris terbawah tertutup penuh dan baris teratas bersih.
 * Tanpa gerak masuk: tirai yang mulai dari tertutup penuh tepinya jadi garis lurus. Di puncak halaman pakai OpenVeil.
 */
export const Veil = ({ className }: Extra) =>
  surface("veil", className, {
    tone: "veil", cell: VEIL_CELL, spread: 1, speed: 26, swell: 0.1,
    shape: { type: "bar", dir: "up" }, wave: VEIL,
  });
