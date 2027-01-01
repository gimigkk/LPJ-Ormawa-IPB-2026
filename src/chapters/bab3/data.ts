import type { Klaster } from "../klaster";

/**
 * Angka Bab 3, dipakai semua bahasa. Sumber: draft Bab 3 (1 Januari 2027), dicocokkan dengan tabel agregat repo riset.
 * Yang bertanda [riset] tidak ada di draft: dihitung dari data yang sama untuk mengganti panel yang cuma mengulang grafik di dekatnya.
 */

export const PELAPOR = 156;

/* ---------- 3.1 ---------- */

/** Panel 30 dan Gambar 15: berapa kali berkolaborasi dalam setahun. Jumlah per klaster [riset], porsinya dari draft. */
export const FREKUENSI = ["tidak", "jarang", "sedang", "sering"] as const;
export const frekuensi: { id: Klaster; tidak: number; jarang: number; sedang: number; sering: number }[] = [
  { id: "Wilayah", tidak: 4, jarang: 10, sedang: 25, sering: 37 },
  { id: "UKM", tidak: 1, jarang: 11, sedang: 8, sering: 16 },
  { id: "Komunitas", tidak: 0, jarang: 6, sedang: 5, sering: 8 },
  { id: "OMDA", tidak: 1, jarang: 12, sedang: 3, sering: 0 },
  { id: "Pusat", tidak: 1, jarang: 3, sedang: 0, sering: 2 },
  { id: "IOMS", tidak: 0, jarang: 0, sedang: 1, sering: 2 },
];

/* ---------- 3.2 ---------- */

/** Panel 31: pilihan jenis mitra, menurut kelompok lembaganya. lalu = porsi 2025 [riset], dihitung dari 328 kolaborasi. */
export const mitra = [
  { id: "pendidikan", n: 237, lalu: 62.5 },
  { id: "swasta", n: 104, lalu: 22 },
  { id: "pemerintah", n: 63, lalu: 4.9 },
  { id: "ngo", n: 59, lalu: 8.8 },
  { id: "lainnya", n: 6, lalu: 1.8 },
] as const;

/**
 * n = Ormawa yang memilih jenis mitra itu (Panel 32; draft cuma memuat yang pertama, sisanya [riset]).
 * klaster = porsinya di tiap klaster, seurut `KLASTER` (Gambar 16).
 */
export const KLASTER = ["Wilayah", "UKM", "Komunitas", "OMDA", "Pusat", "IOMS"] as const;
export const jenisMitra = [
  { id: "ormawa", n: 149, klaster: [96, 94, 95, 94, 100, 100] },
  { id: "swasta", n: 91, klaster: [72, 50, 53, 19, 33, 100] },
  { id: "akademik", n: 88, klaster: [64, 67, 32, 38, 17, 67] },
  { id: "pemerintah", n: 63, klaster: [53, 19, 32, 44, 17, 67] },
  { id: "ngo", n: 55, klaster: [45, 39, 21, 0, 17, 67] },
  { id: "konsultan", n: 13, klaster: [14, 3, 0, 0, 0, 33] },
] as const;

/* ---------- 3.3 ---------- */

export const INDEKS = 4.44;
/** Panel 33, skala 1 sampai 5. Skor tiap klaster [riset], indeksnya dari draft. Pusat dan IOMS di bawah sepuluh pelapor. */
export const manfaat: { id: Klaster | "semua"; wawasan: number; program: number; indeks: number }[] = [
  { id: "semua", wawasan: 4.51, program: 4.36, indeks: INDEKS },
  { id: "Wilayah", wawasan: 4.58, program: 4.45, indeks: 4.51 },
  { id: "UKM", wawasan: 4.69, program: 4.31, indeks: 4.5 },
  { id: "Komunitas", wawasan: 4.53, program: 4.47, indeks: 4.5 },
  { id: "OMDA", wawasan: 4, program: 4, indeks: 4 },
];
/** Yang memberi jawaban tertinggi. */
export const tertinggi = { wawasan: 100, program: 82 };

/** Panel 34. */
export const tujuan = [
  { id: "program", n: 134 }, { id: "edukasi", n: 125 }, { id: "dana", n: 95 },
  { id: "pengabdian", n: 68 }, { id: "ilmu", n: 46 }, { id: "lainnya", n: 12 },
] as const;

/** Gambar 17, dan Panel 35: di antara yang menilainya paling berdampak, yang juga menilainya paling mudah [riset]. */
export const pilihan = [
  { id: "swasta", dampak: 55, mudah: 14, sama: 14 },
  { id: "ormawa", dampak: 50, mudah: 110, sama: 46 },
  { id: "pemerintah", dampak: 19, mudah: 9, sama: 8 },
  { id: "akademik", dampak: 18, mudah: 13, sama: 6 },
  { id: "ngo", dampak: 13, mudah: 9, sama: 7 },
  { id: "konsultan", dampak: 1, mudah: 1, sama: 1 },
] as const;

/* ---------- 3.4 ---------- */

/** Gambar 18, korelasi Spearman: awal, lalu setelah jumlah pengurus dikendalikan (p-nya [riset]). Urutannya frekuensi, keragaman. */
export const kaitan = [
  { id: "volume", cells: [{ from: 0.44, to: 0.27, p: 0.00078 }, { from: 0.51, to: 0.29, p: 0.00024 }] },
  { id: "peserta", cells: [{ from: 0.23, to: 0.07, p: 0.41 }, { from: 0.3, to: 0.11, p: 0.17 }] },
  { id: "realisasi", cells: [{ from: 0.05, to: 0.01, p: 0.91 }, { from: 0.08, to: 0.04, p: 0.64 }] },
  { id: "prestasi", cells: [{ from: 0.07, to: 0.07, p: 0.41 }, { from: 0.13, to: 0.15, p: 0.07 }] },
] as const;

/* ---------- 3.5 ---------- */

/** Panel 36. LinkedIn [riset]: tidak ada di draft, padahal dipakai lebih banyak Ormawa daripada WhatsApp. */
export const platform = [
  { name: "Instagram", dipakai: 156, efektif: 154 },
  { name: "TikTok", dipakai: 71, efektif: 41 },
  { name: "YouTube", dipakai: 16, efektif: 6 },
  { name: "LinkedIn", dipakai: 15, efektif: 8 },
  { name: "WhatsApp", dipakai: 14, efektif: 18 },
];

/** Gambar 19. */
export const konten = [{ id: "acara", n: 156 }, { id: "pendaftaran", n: 114 }, { id: "edukasi", n: 112 }, { id: "prestasi", n: 98 }, { id: "hiburan", n: 56 }] as const;

/** Panel 37. */
export const jangkauan = [{ id: "tidak", n: 0 }, { id: "cukup", n: 17 }, { id: "efektif", n: 65 }, { id: "sangat", n: 74 }] as const;

/* ---------- 3.6 ---------- */

/** Panel 38. Sebaran 2025 dalam persen; draft cuma memuat "sangat meningkat", sisanya [riset]. */
export const partisipasi = { sangat: 66, meningkat: 62, cukup: 27, tidak: 1 };
export const partisipasi2025 = { sangat: 45.1, meningkat: 40.2, cukup: 14.6, tidak: 0 };

/** Gambar 20; titik-titiknya di pengikut.ts. */
export const RHO_PENGIKUT = 0.406;

/** Gambar 21, korelasi Spearman dengan total peserta. n = pelapor yang datanya bisa dihitung. */
export const metrik = [
  { id: "pengikut", rho: RHO_PENGIKUT, n: 156 },
  { id: "konten", rho: 0.265, n: 156 },
  { id: "partisipasi", rho: 0.086, n: 156 },
  { id: "jangkauan", rho: 0.05, n: 156 },
  { id: "interaksi", rho: -0.014, n: 83 },
] as const;

/** Panel 39. */
export const interaksi = { valid: 83, kosong: 49, lebih: 24 };
export const MEDIAN_INTERAKSI = 3;
