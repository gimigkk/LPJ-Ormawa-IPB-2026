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
| 2–5 | Menunggu draft. Judulnya di `src/chapters/index.ts` masih sementara |
| Beranda | Paling akhir, setelah semua bab jadi. Sekarang `/` menampilkan Bab 1 |

## Peta kode

```
src/
  app/        rute. (id) = bahasa Indonesia di akar situs
  chapters/   isi bab. bab1/text.id.ts naskah, data.ts angka, sections/ satu berkas per subbab,
              index.tsx urutannya. tools.ts dipakai semua bab
  blocks/     bagian halaman: Opener, Section, Figure, Panel, Stats, Gallery, Closer, teks
  charts/     *.layout.ts menghitung posisi (murni), *.tsx menggambar
                Bars, BarTable   besar kecilnya nilai
                Units            satu kotak = satu Ormawa, kalau jumlahnya bisa dihitung
                Changes          siapa naik, siapa turun, dan totalnya
                Range            jarak dua ukuran, misalnya median ke rata-rata
                Donut            bagian dari keseluruhan
  dither/     mesin tekstur: engine dan hills (murni), stage (satu detak 30x per detik untuk semua yang bergerak terus), surfaces (latar bergerak),
              Backdrop (ilustrasi bab jadi latar abu-abu; diam)
  theme/      satu-satunya tempat warna. Tema dipilih lewat data-theme
  ui/         alat kecil untuk isi: angka bergulir, tooltip, gerak masuk, teks bertanda
  site/       navigasi, footer, dan perilaku halaman (gulir lembut, scrollbar tipis,
              tempat mendarat tautan, daftar yang menutup sendiri)
  views/      kerangka satu halaman utuh
  assets/     bab (ilustrasi pembuka), foto, karakter, logo, font
  lib/        format angka, skala, teks antarmuka, gerak ikut setelan perangkat, kerja di waktu santai
```

Halamannya HTML biasa yang dibuat saat build, jadi teks dan angkanya tetap terbaca tanpa JavaScript.
Yang jalan di browser cuma dither, tooltip, penanda gerak masuk, dan navigasi.

## Yang sering dikerjakan

**Mengubah kata atau angka.** Kata di `chapters/bab1/text.id.ts`, angka di `chapters/bab1/data.ts`.
Di naskah, `**tebal**` jadi tebal, dan "Gambar 1" atau "Panel 2" otomatis jadi tautan.

**Menata teks dan panel.** Panel selalu setinggi isinya, jangan pernah diregangkan. `Flow` mengalirkan teks ke dua
kolom sampai seimbang; taruh panelnya paling akhir. `Pair` cuma untuk dua kartu yang isinya memang sama tinggi.
Di bawah 1080px semuanya satu kolom.

**Menambah bab.** Salin folder `chapters/bab1`, ganti isinya, lalu isi `module` bab itu di `chapters/index.ts`.
Tiap berkas di `sections/` cuma menerima naskah subbabnya (`t`) dan format angka (`f`), jadi bisa dikerjakan sendiri-sendiri.
Alamat, navigasi, dan footer mengikuti. Warnanya ikut `theme` bab tersebut.

**Latar ilustrasi.** `Quote`, `Section`, dan `Closer` menerima `backdrop={{ src, from }}`: ilustrasi bab dicetak ulang jadi
piksel abu-abu di belakangnya. `from` memilih mulai dari bagian mana (0 = paling atas). Pakai di sebagian subbab saja,
dan cuma yang punya kartu gambar; tanpa kartu latarnya terlalu pendek untuk terbaca.

**Menambah bahasa Inggris.** Isi `en` di `lib/i18n.ts`, buat `text.en.ts` bertipe `Text` di tiap bab dan daftarkan
di `texts` pada `index.tsx`-nya, lalu salin `app/(id)` ke `app/(en)/en` dan ganti `"id"` jadi `"en"`.
Format angka ikut sendiri (10.928 jadi 10,928), dan tombol EN di navigasi menyala begitu `en` terisi.

**Font judul.** Beautique Display 1.2 dari [pembuatnya](https://beautique.vn/showcase/BeautiqueDisplay), lisensinya ikut di
`src/assets/font/`. Boleh dipakai di situs, tapi berkas yang diubah tidak boleh disebar lagi: pakai aslinya, jangan
dipangkas atau dikonversi.

## Sebelum rilis

- [ ] Hapus `robots: { index: false }` di `app/(id)/layout.tsx` supaya bisa ditemukan di Google.
- [ ] Hapus catatan pratinjau (`draft` di `lib/i18n.ts`).
- [ ] Isi `potret.end.text` di naskah Bab 1 (teks kecil di bawah "Organisasi Digerakkan oleh Manusia").
- [ ] Karakter di Subbab 1.1–1.6 masih sementara; dua karakter di draft belum ada berkasnya.
- [ ] Naskah 1.1 menyebut UKM dan Pusat turun satu (dipakai Panel 1), padahal 1.2 bilang pembanding 2025 cuma ada untuk tiga klaster.
- [ ] Naskah menyebut "Subbab 1.5" untuk cakupan pelaporan (Subbab 1.2 dan Panel 12), padahal bagiannya 1.6.
