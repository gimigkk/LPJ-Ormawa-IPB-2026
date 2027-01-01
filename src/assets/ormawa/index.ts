import type { StaticImageData } from "next/image";
import eksekutif from "./eksekutif.webp";
import fahutan from "./fahutan.webp";
import fapet from "./fapet.webp";
import fisema from "./fisema.webp";
import himafi from "./himafi.webp";
import himakova from "./himakova.webp";
import himaproter from "./himaproter.webp";
import hksa from "./hksa.webp";
import reesa from "./reesa.webp";
import sb from "./sb.webp";
import sv from "./sv.webp";

/**
 * Logo Ormawa dari akun resminya (Instagram, LinkedIn, atau situsnya; diambil 1 Januari 2027): WebP 120 px, latar transparan.
 * BEM SV IPB ganti logo tiap kabinet; ini Manifestasi Asa 2025/2026. Yang belum ada di sini tampil sebagai inisial.
 */
export const logo: Partial<Record<string, StaticImageData>> = { eksekutif, fahutan, fapet, fisema, himafi, himakova, himaproter, hksa, reesa, sb, sv };
