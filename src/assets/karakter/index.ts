import type { StaticImageData } from "next/image";
import agro from "./agro.webp";
import atlet from "./atlet.webp";
import budaya from "./budaya.webp";
import evaluator from "./evaluator.webp";
import kelautan from "./kelautan.webp";
import media from "./media.webp";
import pusat from "./pusat.webp";

/**
 * size = skala terhadap ukuran biasa. drop = bagian bawah gambar yang tersembunyi (0..1):
 * ujung gambarnya meruncing, jadi potong di tempat badannya masih utuh.
 */
export type Art = { src: StaticImageData; size?: number; drop: number };

/** Karakter untuk banner subbab: WebP setinggi 640 px, sudah dipotong pas. */
export const karakter = {
  agro: { src: agro, drop: 0.13 },
  atlet: { src: atlet, drop: 0.17 },
  budaya: { src: budaya, drop: 0.14 },
  evaluator: { src: evaluator, drop: 0.1 },
  kelautan: { src: kelautan, drop: 0.1 },
  media: { src: media, drop: 0.13 },
  pusat: { src: pusat, drop: 0.12 },
} satisfies Record<string, Art>;
