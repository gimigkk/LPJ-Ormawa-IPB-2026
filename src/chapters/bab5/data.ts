import type { Klaster } from "../klaster";

/**
 * Angka Bab 5, dipakai semua bahasa. Sumber: draft Bab 5 (2 Januari 2027), dicocokkan dengan tabel agregat repo riset.
 * Yang bertanda [riset] tidak ada di draft: dihitung dari data yang sama.
 */

export const PELAPOR = 156;
export const PRESTASI = 375;
/** Pelapor dengan minimal satu prestasi. */
export const BERPRESTASI = 75;
/** Rincian menurut skalanya. Jumlahnya bukan 375: prestasi tingkat kampus tidak punya kolom sendiri (Panel 48). */
export const skala = { nasional: 250, internasional: 34, provinsi: 21 };

/* ---------- 5.1 ---------- */

/** Gambar 29. rata dan median = prestasi per Ormawa; n = pelapornya. */
export const klaster: { id: Klaster; n: number; total: number; rata: number; median: number }[] = [
  { id: "UKM", n: 36, total: 187, rata: 5.19, median: 1 },
  { id: "Wilayah", n: 76, total: 100, rata: 1.32, median: 0 },
  { id: "Komunitas", n: 19, total: 42, rata: 2.21, median: 1 },
  { id: "OMDA", n: 16, total: 29, rata: 1.81, median: 1 },
  { id: "IOMS", n: 3, total: 14, rata: 4.67, median: 2 },
  { id: "Pusat", n: 6, total: 3, rata: 0.5, median: 0 },
];
/** Gambar 29: prestasi tiap Ormawa yang melapor minimal satu, dari yang terbanyak [riset]. */
export const jajaran: Record<Klaster, number[]> = {
  UKM: [63, 26, 14, 14, 12, 11, 10, 5, 5, 4, 3, 3, 3, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  Wilayah: [33, 15, 5, 5, 5, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  Komunitas: [14, 8, 4, 4, 3, 2, 2, 1, 1, 1, 1, 1],
  OMDA: [10, 5, 4, 3, 2, 2, 1, 1, 1],
  IOMS: [11, 2, 1],
  Pusat: [3],
};
export const satu = (id: Klaster) => klaster.find((d) => d.id === id)!;

/** Panel 48: porsi deskripsi yang menyebut ajang internal kampus, menurut kelengkapan rincian skalanya. */
export const internal = [{ id: "nol", porsi: 70 }, { id: "terisi", porsi: 5.2 }] as const;
/** Ormawa yang total prestasinya beda dari rincian skalanya, dan jumlah selisihnya. */
export const selisih = { lebih: { n: 41, jumlah: 98 }, kurang: { n: 6, jumlah: 28 } };

/* ---------- 5.2 ---------- */

/** Panel 49: sepuluh Ormawa dengan prestasi terbanyak, jumlah prestasinya, dan porsinya kalau diurutkan menurut skor. Bobot skornya [riset]: provinsi 1, nasional 2, internasional 3. */
export const sepuluh = { n: 10, prestasi: 213, skor: 49.9 };
export const GINI = 0.81;
/** Ormawa dengan prestasi tercatat terbanyak, UKM MP IPB. */
export const pencilan = { n: 63, nasional: 55, internasional: 8, skor: 134, ajang: 5 };

/** Gambar 30: 268 deskripsi prestasi menurut bidang dan peringkatnya. */
export const bidang = [
  { id: "akademik", n: 70 },
  { id: "kepemimpinan", n: 60 },
  { id: "olahraga", n: 43 },
  { id: "seni", n: 37 },
  { id: "bisnis", n: 30 },
  { id: "lain", n: 28 },
] as const;
export const peringkat = [
  { id: "juara", n: 141 },
  { id: "medali", n: 29 },
  { id: "terbaik", n: 28 },
  { id: "delegasi", n: 28 },
  { id: "finalis", n: 29 },
  { id: "tidak", n: 13 },
] as const;
/** Isi 141 tadi: juara 1, juara 2, juara 3. */
export const JUARA = [56, 37, 48];

/** Gambar 31: korelasi Spearman. kendali = setelah jumlah pengurus diperhitungkan (Bab 3). */
export const korelasi = [
  { id: "dana", rho: 0.05 },
  { id: "kompetisi", rho: 0.12 },
  { id: "frekuensi", rho: 0.07, kendali: 0.07 },
  { id: "ragam", rho: 0.13, kendali: 0.15 },
  { id: "pembanding", rho: 0.68 },
] as const;

/* ---------- 5.3 ---------- */

/** Gambar 32: Ormawa pelapor prestasi internasional, dan kandidat sorotan (minimal satu internasional atau lima nasional). */
export const sorotan: { id: Klaster; internasional: number; kandidat: number }[] = [
  { id: "UKM", internasional: 5, kandidat: 9 },
  { id: "Komunitas", internasional: 2, kandidat: 4 },
  { id: "Wilayah", internasional: 1, kandidat: 4 },
  { id: "IOMS", internasional: 1, kandidat: 1 },
  { id: "OMDA", internasional: 0, kandidat: 0 },
  { id: "Pusat", internasional: 0, kandidat: 0 },
];

/* ---------- 5.4 ---------- */

/** Ormawa yang daftar programnya terbaca. */
export const PENGISI_PROGRAM = 152;
/** Gambar 33: program unik menurut pilar utamanya. Publikasi di luar enam pilar yang punya profil. */
export const pilar = [
  { id: "kompetensi", n: 965 },
  { id: "kepemimpinan", n: 717 },
  { id: "publikasi", n: 431 },
  { id: "pengabdian", n: 361 },
  { id: "kewirausahaan", n: 196 },
  { id: "minat", n: 171 },
  { id: "kompetisi", n: 152 },
] as const;
/** Panel 51: porsi program unik yang tercantum di minimal satu daftar SDG, persen. */
export const SDG = 64;

/** Panel 52 dan keenam profil, seurut di buku. angka = seurut keterangannya di naskah; yang kurang satu, angka ketiganya tanggal dan ada di naskah. ikon = ikon tiap angka. */
export const profil = [
  { id: "kewirausahaan", angka: [97, 114, 4], sdg: [4, 12], ikon: ["people", "crew", "layers"] },
  { id: "kompetensi", angka: [161, 119, 4], sdg: [4, 8], ikon: ["people", "crew", "briefcase"] },
  { id: "kepemimpinan", angka: [117, 101, 4], sdg: [16, 17], ikon: ["building", "crew", "calendar"] },
  { id: "pengabdian", angka: [650, 58], sdg: [13, 14, 15], ikon: ["people", "crew", "calendarCheck"] },
  { id: "kompetisi", angka: [474, 63, 3], sdg: [3], ikon: ["trophy", "crew", "calendar"] },
  { id: "minat", angka: [600, 125, 4], sdg: [4, 11], ikon: ["people", "crew", "file"] },
] as const;

/** Rekap di kartu penutup, dari bab-bab sebelumnya. */
export const rekap = { cakupan: 78, realisasi: 92.4, kolaborasi: 68.6, agenda: 5, kepuasan: 3.62 };
