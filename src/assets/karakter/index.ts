import type { StaticImageData } from "next/image";
import agro from "./agro.webp";
import atlet from "./atlet.webp";
import budaya from "./budaya.webp";
import evaluator from "./evaluator.webp";
import kelautan from "./kelautan.webp";
import media from "./media.webp";
import pusat from "./pusat.webp";

/** size = skala terhadap ukuran biasa; drop = bagian bawah gambar yang tersembunyi (0..1). */
export type Art = { src: StaticImageData; size?: number; drop?: number };

/** Karakter untuk banner subbab: WebP setinggi 640 px, sudah dipotong pas. */
export const karakter = {
  agro: { src: agro }, atlet: { src: atlet }, budaya: { src: budaya }, evaluator: { src: evaluator },
  kelautan: { src: kelautan }, media: { src: media }, pusat: { src: pusat },
} satisfies Record<string, Art>;
