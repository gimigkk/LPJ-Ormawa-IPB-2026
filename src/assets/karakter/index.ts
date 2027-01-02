import type { StaticImageData } from "next/image";
import agro from "./agro.webp";
import atlet from "./atlet.webp";
import budaya from "./budaya.webp";
import evaluator from "./evaluator.webp";
import kelautan from "./kelautan.webp";
import media from "./media.webp";
import pusat from "./pusat.webp";

/**
 * tall = tinggi gambarnya terhadap tinggi kartu (tab dan banner), rise = kepalanya keluar sejauh apa di atas kartu. Keduanya diukur
 * dari bukunya, jadi badannya terpotong di tempat yang sama. slim = lebarnya di HP, dalam persen lebar kartu. drop = bagian bawah yang paling sedikit tersembunyi di perangko (0..1),
 * karena ujung gambarnya meruncing.
 */
export type Art = { src: StaticImageData; tall: number; rise: number; slim: number; drop: number };

/** Karakter untuk banner subbab: WebP setinggi 960 px, sudah dipotong pas. */
export const karakter = {
  agro: { src: agro, tall: 1.58, rise: 0.13, slim: 44, drop: 0.13 },
  atlet: { src: atlet, tall: 1.62, rise: 0.19, slim: 48, drop: 0.17 },
  budaya: { src: budaya, tall: 1.4, rise: 0.12, slim: 50, drop: 0.14 },
  evaluator: { src: evaluator, tall: 1.72, rise: 0.1, slim: 43, drop: 0.1 },
  kelautan: { src: kelautan, tall: 1.45, rise: 0.1, slim: 44, drop: 0.1 },
  media: { src: media, tall: 1.6, rise: 0.12, slim: 45, drop: 0.13 },
  pusat: { src: pusat, tall: 1.4, rise: 0.12, slim: 53, drop: 0.12 },
} satisfies Record<string, Art>;
