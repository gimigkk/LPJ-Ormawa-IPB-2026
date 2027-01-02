import type { StaticImageData } from "next/image";
import g3 from "./3.svg";
import g4 from "./4.svg";
import g8 from "./8.svg";
import g11 from "./11.svg";
import g12 from "./12.svg";
import g13 from "./13.svg";
import g14 from "./14.svg";
import g15 from "./15.svg";
import g16 from "./16.svg";
import g17 from "./17.svg";

/**
 * Ikon resmi SDG dari PBB, lengkap di sini hanya tujuan yang disebut di profil 5.4. Bentuk dan warnanya jangan diubah.
 * Dari Wikimedia Commons ("Sustainable Development Goal 04QualityEducation.svg" dan seterusnya), diambil dari un.org/sustainabledevelopment.
 *
 * `gambar.svg` = gambar putihnya saja dari ketujuh belas ikon itu, di atas warna resminya, tanpa angka dan judul.
 * Dipakai di ukuran kecil (`ui/Goals`), karena tulisannya tidak terbaca di sana.
 */
export const sdg = { 3: g3, 4: g4, 8: g8, 11: g11, 12: g12, 13: g13, 14: g14, 15: g15, 16: g16, 17: g17 } satisfies Record<number, StaticImageData>;
export type Goal = keyof typeof sdg;
