import type { Klaster } from "../klaster";

/**
 * Angka Bab 4, dipakai semua bahasa. Sumber: draft Bab 4 (1 Januari 2027), dicocokkan dengan tabel agregat repo riset.
 * Yang bertanda [riset] tidak ada di draft: dihitung dari data yang sama untuk mengganti panel yang cuma mengulang grafik di dekatnya.
 */

export const PELAPOR = 156;
/** Seurut kolom di Gambar 23 dan 28. Pusat dan IOMS di bawah sepuluh pelapor. */
export const KLASTER = ["Wilayah", "UKM", "Komunitas", "OMDA", "Pusat", "IOMS"] as const;

/* ---------- 4.1 ---------- */

/** Jawaban yang mengisi kendala, seurut KLASTER [riset]. */
export const JAWABAN = [69, 34, 17, 14, 6, 3];
export const TEMA_PER_JAWABAN = 3.2;
/** Jawaban yang menyebut beban jadwal akademik. Hitungan tersendiri dari tim riset, lebih sempit dari tema "waktu" (51 jawaban). */
export const AKADEMIK = 33;
/** Panel 40. internal = menyebut komitmen, koordinasi, atau SDM pengurus. Partisipasi anggota tidak ikut dihitung di sini. */
export const kendala = { internal: 107, lain: 36, kosong: 13 };

/** Gambar 22 dan 23: jawaban yang menyebut tema itu, seurut KLASTER. Draft memuat totalnya dan tema teratas tiap klaster, sisanya [riset]. */
export const tema = [
  { id: "komitmen", klaster: [31, 22, 10, 6, 3, 1] },
  { id: "partisipasi", klaster: [36, 14, 7, 8, 2, 2] },
  { id: "koordinasi", klaster: [30, 12, 11, 5, 2, 1] },
  { id: "sdm", klaster: [29, 12, 8, 6, 3, 0] },
  { id: "dana", klaster: [26, 11, 9, 5, 1, 3] },
  { id: "waktu", klaster: [25, 12, 8, 3, 2, 1] },
  { id: "regulasi", klaster: [21, 3, 4, 0, 2, 1] },
  { id: "mitra", klaster: [14, 5, 4, 2, 0, 0] },
  { id: "dukungan", klaster: [17, 1, 3, 2, 0, 0] },
  { id: "fasilitas", klaster: [7, 3, 2, 1, 0, 1] },
] as const;
/** Yang disebut masalah internal di naskah. Angka 74,8% menghitungnya tanpa partisipasi (lihat README). */
export const INTERNAL = ["komitmen", "partisipasi", "koordinasi", "sdm"];

/**
 * Gambar 24 dan 28, skala 1 sampai 5: seberapa besar pengaruhnya dirasakan. Skor 2025 indikatif.
 * klaster = skor tiap klaster, seurut KLASTER (yang 4,0 ke atas [riset]).
 */
export const faktor = [
  { id: "dana", skor: 4.57, lalu: 4.46, klaster: [4.76, 4.61, 4.16, 4, 4.67, 4.67] },
  { id: "sdm", skor: 4.44, lalu: 4.56, klaster: [4.49, 4.56, 4.37, 3.94, 4.5, 5] },
  { id: "koordinasi", skor: 4.41, lalu: 4.53, klaster: [4.51, 4.39, 4.37, 3.94, 4.5, 4.67] },
  { id: "partisipasi", skor: 4.31, lalu: 4.4, klaster: [4.37, 4.44, 4.42, 3.69, 4, 4.67] },
  { id: "regulasi", skor: 4.2, lalu: 4.3, klaster: [4.28, 4.42, 4.05, 3.38, 4.83, 3.67] },
  { id: "fakultas", skor: 4, lalu: 3.9, klaster: [4.39, 3.73, 3.83, 2.87, 3.8, 4] },
] as const;
export const BATAS = 4;

/* ---------- 4.2 ---------- */

/** Panel 41. tanpa = tidak mencatat BPPTN; nol = di antaranya, yang tidak mencatat dana sama sekali. */
export const nonBpptn = { total: 88, median: 78.5, tanpa: 37, nol: 5 };

/** Gambar 25. tanpa = pelapor yang tidak mencatat BPPTN, dari n pelapor. */
export const pendanaan: { id: Klaster; n: number; tanpa: number; rencana: number; realisasi: number }[] = [
  { id: "OMDA", n: 16, tanpa: 16, rencana: 215, realisasi: 191 },
  { id: "Komunitas", n: 19, tanpa: 15, rencana: 266, realisasi: 240 },
  { id: "IOMS", n: 3, tanpa: 2, rencana: 82, realisasi: 77 },
  { id: "UKM", n: 36, tanpa: 3, rencana: 503, realisasi: 473 },
  { id: "Wilayah", n: 76, tanpa: 1, rencana: 2614, realisasi: 2437 },
  { id: "Pusat", n: 6, tanpa: 0, rencana: 144, realisasi: 114 },
];

/* ---------- 4.3 ---------- */

/** Panel 42, skala 1 sampai 5. Skor 2025 indikatif. */
export const indeks = { skor: 3.62, lalu: 3.73 };
export const kepuasan = [{ id: "sangat", n: 23 }, { id: "puas", n: 72 }, { id: "kurang", n: 61 }] as const;

/** Gambar 26: Ormawa menurut jawabannya. puas = skor 4 dan 5, netral = 3, kurang = 1 dan 2. */
export const layanan = [
  { id: "pendampingan", puas: 104, netral: 42, kurang: 10, skor: 3.76 },
  { id: "pengembangan", puas: 94, netral: 51, kurang: 11, skor: 3.69 },
  { id: "pembinaan", puas: 97, netral: 46, kurang: 13, skor: 3.69 },
  { id: "dana", puas: 88, netral: 47, kurang: 21, skor: 3.59 },
  { id: "kemudahan", puas: 81, netral: 54, kurang: 21, skor: 3.53 },
  { id: "respons", puas: 72, netral: 66, kurang: 18, skor: 3.45 },
] as const;

/** Panel 43: area yang dipilih untuk diperbaiki, boleh lebih dari satu. */
export const perbaikan = [{ id: "fasilitasi", n: 58 }, { id: "administrasi", n: 45 }, { id: "pembinaan", n: 33 }, { id: "informasi", n: 32 }] as const;

/** Gambar 27: jawaban yang menyebut tema itu. */
export const SARAN = 115;
export const KRITIK = 96;
export const masukan = [
  { id: "informasi", saran: 55, kritik: 48 },
  { id: "administrasi", saran: 50, kritik: 46 },
  { id: "pendanaan", saran: 47, kritik: 26 },
  { id: "respons", saran: 31, kritik: 33 },
  { id: "pembinaan", saran: 30, kritik: 15 },
  { id: "pemerataan", saran: 29, kritik: 19 },
] as const;

/** Panel 44: indeks kepuasan menurut frekuensi komunikasi (rendah = skor 1 dan 2, sedang = 3, tinggi = 4 dan 5) [riset]; korelasinya dari draft. */
export const komunikasi = [{ id: "rendah", n: 41, skor: 3.07 }, { id: "sedang", n: 61, skor: 3.56 }, { id: "tinggi", n: 54, skor: 4.1 }] as const;
export const RHO_KOMUNIKASI = 0.58;

/* ---------- 4.4 ---------- */

/** Panel 45, cuma klaster dengan minimal sepuluh pelapor. Draft memuat yang terendah; sisanya dari Bab 1 sampai 3 dan [riset]. */
export const PEMBANDING = ["Wilayah", "UKM", "Komunitas", "OMDA"] as const;
export const indikator = [
  { id: "cakupan", unit: "persen", nilai: [98.7, 94.3, 50, 47.1] },
  { id: "realisasi", unit: "persen", nilai: [93.2, 94, 90.2, 88.8] },
  { id: "dampak", unit: "skor", nilai: [4.51, 4.5, 4.5, 4] },
  { id: "kolaborasi", unit: "persen", nilai: [48.7, 44.4, 42.1, 0] },
  { id: "fakultas", unit: "skor", nilai: [4.39, 3.73, 3.83, 2.87] },
  { id: "kepuasan", unit: "skor", nilai: [3.65, 3.92, 3.51, 2.92] },
  { id: "bpptn", unit: "persen", nilai: [98.7, 91.7, 21.1, 0] },
  { id: "prestasi", unit: "persen", nilai: [34.2, 66.7, 63.2, 56.3] },
] as const;

/** Panel 46: rata-rata ketujuh aspek layanan, termasuk frekuensi komunikasi. Draft memuat OMDA, Pusat, dan semuanya; sisanya [riset]. */
export const ASPEK_SEMUA = 3.56;
export const aspek: { id: Klaster; skor: number }[] = [
  { id: "Pusat", skor: 4 }, { id: "UKM", skor: 3.87 }, { id: "Wilayah", skor: 3.58 }, { id: "Komunitas", skor: 3.41 }, { id: "IOMS", skor: 2.95 }, { id: "OMDA", skor: 2.88 },
];

/* ---------- 4.5 ---------- */

/** Angka agenda yang asalnya dari bab lain: penilaian atas mitra swasta (Gambar 21) dan realisasi program (Gambar 6), dalam persen. Sisanya dihitung dari data di atas. */
export const SWASTA = { dampak: 35.3, mudah: 9 };
export const REALISASI = 92.4;
/** Ormawa yang menyebut agenda disampaikan mendadak. */
export const MENDADAK = 20;
/** Skor layanan komunikasi Ditmawa, skala 1 sampai 5. */
export const skorKomunikasi = [{ id: "kemudahan", skor: 3.53 }, { id: "respons", skor: 3.45 }, { id: "frekuensi", skor: 3.19 }] as const;
