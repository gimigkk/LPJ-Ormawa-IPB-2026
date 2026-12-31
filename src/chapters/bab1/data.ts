/** Angka Bab 1, dipakai semua bahasa. Sumber: draft Bab 1 (1 Januari 2027), dicocokkan dengan tabel agregat repo riset. */

export const TERDAFTAR = 200;
export const PELAPOR = 156;
export const POSISI = 10928;

/** Gambar 1. Tahun 2026 punya pembagian: yang sudah dan belum mengisi LPJ. */
export const tahun = [
  { name: "2024", total: 173 },
  { name: "2025", total: 184 },
  { name: "2026", total: TERDAFTAR, lapor: PELAPOR },
];

/** Gambar 2 dan 5: klaster di daftar Ditmawa. prev = SK Rektor 2025, kalau ada pembandingnya. */
export const klaster = [
  { name: "Wilayah", total: 76, prev: 74, lapor: 75 },
  { name: "Komunitas", total: 46, prev: 37, lapor: 23 },
  { name: "UKM", total: 35, lapor: 33 },
  { name: "OMDA", total: 34, prev: 27, lapor: 16 },
  { name: "Pusat", total: 6, lapor: 6 },
  { name: "IOMS", total: 3, lapor: 3 },
];

const satu = (name: string) => klaster.find((k) => k.name === name)!;
export const wilayah = satu("Wilayah");
export const komunitas = satu("Komunitas");
export const omda = satu("OMDA");

/** Panel 1: asal selisih 184 ke 200. Tiga yang pertama = total - prev di atas; UKM dan Pusat dari naskah Subbab 1.1. */
export const perubahan = [
  { name: "Komunitas", delta: 9 },
  { name: "OMDA", delta: 7 },
  { name: "Wilayah", delta: 2 },
  { name: "UKM", delta: -1 },
  { name: "Pusat", delta: -1 },
];

/** Gambar 3. Klasifikasinya dari formulir LPJ, jadi n per klaster sedikit beda dari daftar Ditmawa (Panel 12). */
export const kepengurusan = [
  { name: "Pusat", n: 6, posisi: 586, rata: 97.7, median: 52.5, maks: 312 },
  { name: "Wilayah", n: 76, posisi: 6478, rata: 85.2, median: 86.5, maks: 260 },
  { name: "IOMS", n: 3, posisi: 195, rata: 65, median: 60, maks: 90 },
  { name: "UKM", n: 36, posisi: 1989, rata: 55.2, median: 39, maks: 260 },
  { name: "Komunitas", n: 19, posisi: 1045, rata: 55, median: 46, maks: 108 },
  { name: "OMDA", n: 16, posisi: 635, rata: 39.7, median: 34, maks: 80 },
];

/** Panel 3: seluruh 156 pelapor. */
export const semua = { rata: 70.1, median: 64.5 };

/** Gambar 4. Namanya diterjemahkan lewat `id` di berkas teks. */
export const fakultas = [
  { id: "fahutan", ormawa: 67, posisi: 934 },
  { id: "fmipa", ormawa: 66, posisi: 854 },
  { id: "fem", ormawa: 66, posisi: 909 },
  { id: "fpik", ormawa: 66, posisi: 983 },
  { id: "faperta", ormawa: 65, posisi: 785 },
  { id: "fateta", ormawa: 61, posisi: 816 },
  { id: "vokasi", ormawa: 60, posisi: 1658 },
  { id: "fapet", ormawa: 58, posisi: 644 },
  { id: "fema", ormawa: 58, posisi: 600 },
  { id: "ssmi", ormawa: 55, posisi: 739 },
  { id: "skhb", ormawa: 54, posisi: 1042 },
  { id: "sb", ormawa: 43, posisi: 419 },
  { id: "fkg", ormawa: 32, posisi: 320 },
  { id: "sps", ormawa: 4, posisi: 16 },
  { id: "pku", ormawa: 1, posisi: 3 },
] as const;

/** Panel 6: Ormawa pelapor yang anggotanya lintas fakultas. */
export const lintas = [
  { name: "Pusat", n: 6, of: 6 },
  { name: "UKM", n: 34, of: 36 },
  { name: "OMDA", n: 15, of: 16 },
  { name: "Komunitas", n: 12, of: 19 },
  { name: "IOMS", n: 1, of: 3 },
  { name: "Wilayah", n: 1, of: 76 },
];

/** Panel 8. */
export const bidang = [
  { id: "olahraga", ukm: 11, komunitas: 1 },
  { id: "kerohanian", ukm: 5, komunitas: 3 },
  { id: "seni", ukm: 5, komunitas: 2 },
] as const;
