import type { Klaster } from "../klaster";

/**
 * Angka Bab 2, dipakai semua bahasa. Sumber: draft Bab 2 (1 Januari 2027), dicocokkan dengan tabel agregat repo riset.
 * Yang bertanda [riset] tidak ada di draft: dihitung dari data yang sama untuk mengganti panel yang cuma mengulang grafik di dekatnya.
 */

export const PELAPOR = 156;
export const RENCANA = 3824;
export const REALISASI = 3532;
export const REALISASI_2025 = 94.6; // persen
/** Panel 15: selisih UKM (94,0%) dan Pusat (79,2%) dalam poin persentase, dari angka yang sudah dibulatkan seperti di bukunya. */
export const SELISIH = 14.8;
export const PARTISIPASI = 288260;

/* ---------- 2.1 ---------- */

/** Gambar 6, dan kolom program di Gambar 8. */
export const program: { id: Klaster; n: number; rencana: number; realisasi: number }[] = [
  { id: "UKM", n: 36, rencana: 503, realisasi: 473 },
  { id: "IOMS", n: 3, rencana: 82, realisasi: 77 },
  { id: "Wilayah", n: 76, rencana: 2614, realisasi: 2437 },
  { id: "Komunitas", n: 19, rencana: 266, realisasi: 240 },
  { id: "OMDA", n: 16, rencana: 215, realisasi: 191 },
  { id: "Pusat", n: 6, rencana: 144, realisasi: 114 },
];
export const programOf = (id: Klaster) => program.find((d) => d.id === id)!;

/** Panel 14: Ormawa menurut programnya dibanding rencananya [riset]. */
export const capaian = { kurang: 77, pas: 73, lebih: 6 };
/** Tanpa enam Ormawa yang melampaui rencana: 91,6%. */
export const tanpaLebih = { rencana: 3724, realisasi: 3410 };

/* ---------- 2.2 ---------- */

/** Gambar 7. Satu pencilan dikeluarkan. lalu = porsi 2025. */
export const skala = [
  { id: "ipb", n: 2627, lalu: 91.3 },
  { id: "nasional", n: 259, lalu: 7.8 },
  { id: "internasional", n: 17, lalu: 0.9 },
] as const;

/** Panel 17: skala terjauh yang pernah diisi tiap Ormawa [riset]; yang internasional dari draft. */
export const jangkauan = [
  { id: "internasional", n: 16 },
  { id: "nasional", n: 84 },
  { id: "ipb", n: 52 },
  { id: "kosong", n: 4 },
] as const;

/** Gambar 8. */
export const peserta: { id: Klaster; n: number }[] = [
  { id: "OMDA", n: 35473 },
  { id: "Pusat", n: 18088 },
  { id: "IOMS", n: 6980 },
  { id: "Wilayah", n: 202303 },
  { id: "UKM", n: 17007 },
  { id: "Komunitas", n: 8409 },
];

/* ---------- 2.3 ---------- */

/** Gambar 9 dan 10. Tiga teratas tiap kategori; draft cuma memuat yang pertama, sisanya [riset]. */
export const orientasi = [
  { id: "kompetensi", n: 1166, top: [["fisema", 37], ["sv", 35], ["reesa", 31]] },
  { id: "kepemimpinan", n: 898, top: [["eksekutif", 38], ["bpkm", 25], ["fisema", 23]] },
  { id: "publikasi", n: 564, top: [["fisema", 28], ["sb", 24], ["eksekutif", 23]] },
  { id: "pengabdian", n: 495, top: [["sb", 25], ["fisema", 20], ["fapet", 17]] },
  { id: "minat", n: 250, top: [["himakova", 11], ["fapet", 8], ["himafi", 8]] },
  { id: "kewirausahaan", n: 234, top: [["hksa", 9], ["himaproter", 8], ["fapet", 7]] },
  { id: "kompetisi", n: 232, top: [["fapet", 8], ["sv", 8], ["fahutan", 7]] },
] as const;

/** Nama Ormawa tidak diterjemahkan, kecuali yang tidak punya singkatan (lihat `orgs` di berkas teks). */
export const ormawa = {
  fisema: "BEM FISEMA", sv: "BEM SV IPB", reesa: "REESA", bpkm: "BP KM IPB", sb: "BEM SB", fapet: "BEM FAPET",
  himakova: "HIMAKOVA", himafi: "HIMAFI", hksa: "HIMPRO HKSA", himaproter: "HIMAPROTER", fahutan: "BEM FAHUTAN", fem: "BEM FEM", gsb: "GSB",
} as const;

/** Panel 18: catatan kegiatan tiap klaster menurut orientasinya [riset]. */
export const orientasiKlaster: { id: Klaster; kompetensi: number; kepemimpinan: number; total: number }[] = [
  { id: "Pusat", kompetensi: 37, kepemimpinan: 57, total: 132 },
  { id: "Komunitas", kompetensi: 108, kepemimpinan: 57, total: 287 },
  { id: "UKM", kompetensi: 153, kepemimpinan: 133, total: 524 },
  { id: "IOMS", kompetensi: 16, kepemimpinan: 22, total: 70 },
  { id: "Wilayah", kompetensi: 826, kepemimpinan: 569, total: 2646 },
  { id: "OMDA", kompetensi: 26, kepemimpinan: 60, total: 180 },
];

/** Panel 20. Draft memuat tiga teratas dan yang paling sedikit; sisanya [riset]. */
export const bentuk = [
  { id: "publikasi", n: 564 }, { id: "kapasitas", n: 413 }, { id: "seminar", n: 322 }, { id: "pelatihan", n: 288 },
  { id: "kampanye", n: 281 }, { id: "sidang", n: 273 }, { id: "lomba", n: 232 }, { id: "mentoring", n: 221 },
  { id: "studi", n: 214 }, { id: "pengabdian", n: 214 }, { id: "advokasi", n: 212 }, { id: "festival", n: 209 },
  { id: "bazar", n: 130 }, { id: "riset", n: 121 }, { id: "pameran", n: 104 }, { id: "ekspedisi", n: 41 },
] as const;

/* ---------- 2.4 ---------- */

/** Gambar 11. */
export const sdg = [
  { id: "s4", n: 1238, goals: [4] }, { id: "s17", n: 849, goals: [17] }, { id: "s16", n: 525, goals: [16] }, { id: "s3", n: 439, goals: [3] }, { id: "s8", n: 375, goals: [8] },
  { id: "s9", n: 288, goals: [9] }, { id: "s10", n: 229, goals: [10] }, { id: "lingkungan", n: 400, goals: [6, 7, 13, 14, 15] }, { id: "lain", n: 683, goals: [1, 2, 5, 11, 12] },
] as const;
/** Panel 22. */
export const lingkungan = [{ id: "s13", n: 138 }, { id: "s15", n: 126 }, { id: "s14", n: 59 }, { id: "s6", n: 42 }, { id: "s7", n: 35 }] as const;
/** Panel 21. */
export const kaitan = [{ id: "semua", n: 69 }, { id: "sebagian", n: 56 }, { id: "beberapa", n: 27 }, { id: "belum", n: 4 }] as const;

/* ---------- 2.5, dalam rupiah ---------- */

/** Gambar 12, dan Panel 24: Ormawa tanpa dana BPPTN di tiap klaster [riset]. */
export const dana: { id: Klaster; bpptn: number; non: number; tanpa: number }[] = [
  { id: "Wilayah", bpptn: 1021608246, non: 8614580050, tanpa: 1 },
  { id: "UKM", bpptn: 224517918, non: 1056150323, tanpa: 3 },
  { id: "Komunitas", bpptn: 22921279, non: 376292911, tanpa: 15 },
  { id: "Pusat", bpptn: 154839007, non: 188250405, tanpa: 0 },
  { id: "OMDA", bpptn: 0, non: 227854053, tanpa: 16 },
  { id: "IOMS", bpptn: 2993500, non: 46224345, tanpa: 2 },
];
export const TOTAL_DANA = 11936232037;
/** Panel 23. Angka 2025 pembulatan di LPJ tahun lalu. */
export const dana2025 = { total: 12.02e9, non: 10.62e9, bpptn: 1.4e9 };
/** Kartu panah di bawah Gambar 12: dana tiap klaster di LPJ 2025. Yang Komunitas pembulatan, rincian di web 2025-nya keliru [riset]. */
export const danaKlaster2025: Record<Klaster, number> = { Wilayah: 8544950873, UKM: 1699322705, Komunitas: 809.7e6, Pusat: 731128151, OMDA: 231816274, IOMS: 2965220 };

/** Gambar 13. */
export const teratas = [
  { id: "fem", non: 1444187901, bpptn: 30011000 },
  { id: "fahutan", non: 1019112000, bpptn: 33568300 },
  { id: "gsb", non: 837767500, bpptn: 10924000 },
  { id: "sv", non: 769818501, bpptn: 13622877 },
  { id: "eksekutif", non: 394281686, bpptn: 123000000 },
] as const;

/** Panel 25: Ormawa diurutkan dari dana terbesar. Porsi 16 teratas dari draft, sisanya [riset]. */
export const konsentrasi = [{ n: 16, porsi: 63.17 }, { n: 62, porsi: 30.78 }, { n: 78, porsi: 6.05 }];
export const GINI = 0.74;
export const MEDIAN_DANA = 21064379.5;

/* ---------- 2.6 ---------- */

/** Panel 26: berapa Ormawa memberi skor 1 sampai 5. */
export const skor = [1, 5, 27, 41, 82];

/** Gambar 14, rupiah per program terealisasi. Dua Ormawa tanpa program tidak dihitung. */
export const biaya: { id: Klaster; median: number; n: number }[] = [
  { id: "Pusat", median: 2678961, n: 6 },
  { id: "Wilayah", median: 1727193, n: 75 },
  { id: "Komunitas", median: 1525714, n: 19 },
  { id: "UKM", median: 1205059, n: 36 },
  { id: "IOMS", median: 806202, n: 3 },
  { id: "OMDA", median: 688819, n: 15 },
];
export const MEDIAN_BIAYA = 1545149;

/** Panel 27: median biaya per program menurut skor efisiensinya [riset]. */
export const biayaSkor = [{ median: 762702, n: 32 }, { median: 2001903, n: 41 }, { median: 1642066, n: 81 }];

/* ---------- 2.7 ---------- */

/** Panel 28 dan 29: Ormawa diurutkan menurut dananya lalu dibagi empat, 39 per kelompok. Rata-rata per Ormawa; nPersen = yang punya rencana [riset]. */
export const kelompokDana = [
  { n: 39, nPersen: 37, program: 7.7, realisasi: 82.7 },
  { n: 39, nPersen: 39, program: 15.9, realisasi: 94.1 },
  { n: 39, nPersen: 39, program: 26.5, realisasi: 93.3 },
  { n: 39, nPersen: 39, program: 40.5, realisasi: 95.2 },
];
