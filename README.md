# LPJ Ormawa IPB 2026

Situs Laporan Pertanggungjawaban Ormawa IPB University 2026. Next.js, diekspor jadi berkas statis.
Tempat mencoba chart baru tetap di repo playground; yang sudah disetujui baru dipindah ke sini.

## Menjalankan

Butuh Node 22.

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint, tipe, tes, build; jalankan sebelum commit
```

Hasil `npm run build` ada di `out/`, bisa ditaruh di hosting statis mana pun.

## Isi

| Bab | Status |
| --- | --- |
| 1. Lanskap dan Dinamika Ormawa | Lengkap dari draft 1 Januari 2027 |
| 2. Kinerja dan Kapasitas Berkarya | Lengkap dari draft 1 Januari 2027 |
| 3. Jejaring dan Jangkauan Ormawa | Lengkap dari draft 1 Januari 2027 |
| 4. Refleksi Kinerja dan Arah Penguatan | Lengkap dari draft 1 Januari 2027 |
| 5. Prestasi dan Program Unggulan | Lengkap dari draft 2 Januari 2027, baru bahasa Indonesia |
| Beranda | Paling akhir, setelah semua bab jadi. Sekarang `/` menampilkan Bab 1 |

## Peta kode

```
src/
  app/        rute. (id) = bahasa Indonesia di akar situs, (en) = Inggris di /en. Isinya dari views/pages
  chapters/   isi bab. bab1/text.id.ts naskah dan text.en.ts terjemahannya, data.ts angka,
              sections/ satu berkas per subbab, index.tsx urutannya. klaster.ts dan tools.ts dipakai semua bab
  blocks/     bagian halaman: Opener, Section, Figure, Panel, Plan, Profile, Stats, Stamp, Gallery, Closer, teks.
              Simpulan satu gambar boleh sekartu dengan chart-nya: isi `side` di Figure dengan Side
  charts/     *.layout.ts menghitung posisi (murni), *.tsx menggambar
                Bars, BarTable   besar kecilnya nilai. Bars juga bisa memuat angka tahun lalu (past), garis acuan (refs),
                                 dan tumpukan menurut nilai (absolute)
                Leaders          tiga teratas di tiap kelompok
                Units            satu kotak = satu Ormawa, kalau jumlahnya bisa dihitung
                Changes          siapa naik, siapa turun, dan totalnya
                Diverging        jawaban yang punya lawan: kurang puas ke kiri, puas ke kanan, netral di tengah
                Mirror           daftar yang sama dari dua sisi, misalnya saran dan kritik, atau dampak dan kemudahan: barnya saling membelakangi
                Below            nilai yang jatuh di bawah satu batas, menggantung dari garis batasnya
                Range            jarak dua ukuran, misalnya median ke rata-rata
                Facets           beberapa ukuran yang satuannya beda-beda: satu grafik kolom kecil untuk tiap ukuran
                Ruler            penggaris 0 sampai 1 untuk korelasi dan indeks Gini
                Shift            satu panah perubahan dengan angka besar di kedua ujungnya
                Shifts           tabel panah: dari angka awal ke angka setelah sesuatu diperhitungkan
                Heat             satu angka di tiap pertemuan baris dan kolom, warnanya mengikuti besar nilainya
                Slots            siapa ada di kategori mana, satu kotak satu kategori
                Pixels           sebaran: satu kotak satu Ormawa di dua sumbu logaritmik, dengan histogram di tepinya.
                                 Satu-satunya yang digambar penuh di kanvas (pixels.canvas.ts)
                Donut            bagian dari keseluruhan
  dither/     mesin tekstur: engine dan hills (murni), stage (satu detak 30x per detik untuk semua tekstur, dan cuma yang dekat layar), surfaces (latar bergerak),
              Backdrop (ilustrasi bab jadi latar abu-abu; diam)
  theme/      satu-satunya tempat warna. Tema dipilih lewat data-theme
  ui/         alat kecil untuk isi: angka bergulir (Num teksnya, roll gulungannya), tooltip, gerak masuk, teks bertanda
  site/       navigasi, footer, dan perilaku halaman (gulir lembut, scrollbar tipis,
              tempat mendarat tautan, ganti bahasa tanpa kehilangan posisi baca, daftar yang menutup sendiri)
  views/      kerangka satu halaman utuh
  assets/     bab (ilustrasi pembuka), foto, sdg (ikon resmi), karakter, ormawa (logo tiap Ormawa), logo, font
  lib/        format angka, skala, teks antarmuka, gerak ikut setelan perangkat, kerja di waktu santai
```

Halamannya HTML biasa yang dibuat saat build, jadi teks dan angkanya tetap terbaca tanpa JavaScript.
Yang jalan di browser cuma dither, tooltip, penanda gerak masuk, dan navigasi.

## Yang sering dikerjakan

**Mengubah kata atau angka.** Kata di `chapters/bab1/text.id.ts`, angka di `chapters/bab1/data.ts`.
Di naskah, `**tebal**` jadi tebal, dan "Gambar 1" atau "Panel 2" otomatis jadi tautan.
Kalau gambarnya di bab lain, tulis tujuannya: `[Gambar 3](/lanskap#gambar-3)`. Nama teks tidak boleh `ref`, itu milik React.

**Menata teks dan panel.** Panel selalu setinggi isinya, jangan pernah diregangkan. `Flow` mengalirkan teks ke dua
kolom sampai seimbang; taruh panelnya paling akhir. `Pair` cuma untuk dua kartu yang isinya memang sama tinggi.
Di bawah 1080px semuanya satu kolom.

**Menambah bab.** Salin folder `chapters/bab1`, ganti isinya, lalu isi `module` bab itu di `chapters/index.ts`.
Tiap berkas di `sections/` cuma menerima naskah subbabnya (`t`) dan format angka (`f`), jadi bisa dikerjakan sendiri-sendiri.
Alamat, navigasi, dan footer mengikuti. Warnanya ikut `theme` bab tersebut.

**Latar ilustrasi.** `Quote`, `Section`, dan `Closer` menerima `backdrop={{ src, from }}`: ilustrasi bab dicetak ulang jadi
piksel abu-abu di belakangnya. `from` memilih mulai dari bagian mana (0 = paling atas). Pakai di sebagian subbab saja,
dan cuma yang punya kartu gambar; tanpa kartu latarnya terlalu pendek untuk terbaca.

**Bahasa Inggris.** Kata di `text.en.ts` tiap bab, teks navigasi dan footer di `lib/i18n.ts`, istilahnya di `docs/istilah-inggris.md`.
Bab baru: buat `text.en.ts` bertipe `Text`, daftarkan di `texts` pada `index.tsx` dan di `pairs` pada `tests/terjemahan.test.tsx`.
Selama belum ada, bab itu tampil sebagai "Coming soon" di versi Inggris. Format angka ikut sendiri (10.928 jadi 10,928).

**Setelah mengubah naskah Indonesia.** `npm test` gagal dan menunjukkan kalimat yang berubah sejak terakhir diterjemahkan. Perbarui
`text.en.ts`, lalu `npm run diterjemahkan` untuk menandainya beres. Angka yang beda antara dua bahasa juga ketahuan di situ.

**Font judul.** Beautique Display 1.2 dari [pembuatnya](https://beautique.vn/showcase/BeautiqueDisplay), lisensinya ikut di
`src/assets/font/`. Boleh dipakai di situs, tapi berkas yang diubah tidak boleh disebar lagi: pakai aslinya, jangan
dipangkas atau dikonversi.

## Sebelum rilis

- [ ] Hapus `robots: { index: false }` di `views/pages.tsx` supaya bisa ditemukan di Google, lalu isi `metadataBase` dan `alternates.languages` di situ dengan domain aslinya.
- [ ] Terjemahan Inggris dibaca orang, dan istilah di `docs/istilah-inggris.md` yang belum ada di buku dikonfirmasi Ditmawa. Samakan Bab 1 dan Bab 5 begitu halaman Inggrisnya keluar.
- [ ] Hapus catatan pratinjau (`draft` di `lib/i18n.ts`).
- [ ] Isi `potret.end.text` di naskah Bab 1 (teks kecil di bawah "Organisasi Digerakkan oleh Manusia").
- [ ] Karakter di Subbab 1.1–1.6 masih sementara; dua karakter di draft belum ada berkasnya.
- [ ] Angka bertanda `[riset]` di `data.ts` Bab 2 sampai 5 dihitung sendiri dari data riset, tidak ada di draft: minta tim riset mencocokkannya.
- [ ] Logo di Gambar 10 (`src/assets/ormawa/`) diambil dari akun resmi tiap Ormawa: minta Ditmawa memastikan, terutama BEM SV IPB yang ganti logo tiap kabinet. Logo BP KM IPB belum ada, sementara tampil sebagai inisial.
- [ ] Jumlah pelapor per klaster di Gambar 5 (UKM 33, Komunitas 23, Wilayah 75) beda dari Gambar 3 dan seluruh Bab 2 (36, 19, 76), walau totalnya sama-sama 156. Tanyakan tim riset mana yang dipakai.
- [ ] Naskah 2.3 cuma menyebut BEM FAPET di kategori Kompetisi, padahal BEM SV IPB jumlahnya sama (8).
- [ ] Naskah 1.1 menyebut UKM dan Pusat turun satu (dipakai Panel 1), padahal 1.2 bilang pembanding 2025 cuma ada untuk tiga klaster.
- [ ] Naskah menyebut "Subbab 1.5" untuk cakupan pelaporan (Subbab 1.2 dan Panel 12), padahal bagiannya 1.6.
- [ ] Dua label di draft Bab 3 tidak cocok dengan datanya dan sudah dibetulkan di sini, bukunya belum: Gambar 18 menulis total peserta "melemah" padahal tidak lagi signifikan, dan Panel 38 menulis 17,9% "netral atau rendah" padahal 27 Ormawa menjawab cukup meningkat dan satu tidak meningkat.
- [ ] Hero lebar Bab 1 (`assets/bab/bab-1-lebar.webp`) hasil pelebaran dengan Gemini: minta persetujuan desainer atau ganti dengan versinya. Bab 2 sampai 5 belum punya gambar 16:9 (minimal lebar 2400 px, objek utamanya di tengah agak atas), pasang lewat `wide` di `Opener`.
- [ ] Angka 74,8% "masalah internal" di Bab 4 cuma menghitung tiga tema (komitmen, koordinasi, SDM: 107 dari 143 jawaban), padahal naskahnya ikut menyebut partisipasi anggota. Kalau partisipasi dihitung, jadinya 87,4% (125 jawaban) dan judul 4.1 "Tiga dari Empat" ikut berubah. Minta tim riset memutuskan; sementara ini keempat tema di Gambar 22 diwarnai sebagai masalah internal, dan Panel 40 (kolom kanan Gambar 22) menyebut apa saja yang dihitung di 74,8%.
- [ ] Gambar 22 memuat dua hitungan soal akademik: tema "waktu dan beban akademik" 51 jawaban (35,7%) dan "beban jadwal akademik" 33 jawaban di kolom kanannya. Minta tim riset menjelaskan bedanya.
- [ ] Naskah 4.3 menyebut dana dan fasilitas punya porsi kurang puas terbesar (13,5%), padahal kemudahan komunikasi sama persis (21 Ormawa).
- [ ] Cap di 4.4 menulis "indikator pemeringkatan", sementara naskahnya bilang "bukan pemeringkatan kualitas organisasi".
- [ ] Panel 48 menulis 5,2% untuk kelompok yang rincian skalanya terisi, padahal dari tabel entri prestasi riset hasilnya 19 dari 218 deskripsi (8,7%). Yang 70,0% cocok (35 dari 50). Minta tim riset memastikan.
- [ ] Dua foto profil di 5.4 perlu berkas yang lebih besar: COMA (asli di Drive cuma 455 px) dan Kongres I FMEI (di Drive berupa tangkapan layar, aslinya IMG_1592.JPG).
