/** Arti kedua ujung penggaris korelasi. */
const KORELASI = ["0 tidak berkaitan", "1 selalu beriringan"];

/**
 * Naskah Bab 3 dari draft 1 Januari 2027. Cukup teks: **tebal**, dan rujukan "Gambar 15" / "Panel 30" otomatis jadi tautan.
 * Rujukan ke bab lain ditulis lengkap: [Gambar 8](/kinerja#gambar-8).
 */
const text = {
  title: "Jejaring dan Jangkauan Ormawa",
  aside: { title: "Pola Keterhubungan", text: "Mencakup intensitas kolaborasi, komposisi mitra, indeks dampak, korelasi jejaring, serta jangkauan media sosial." },

  ringkasan: {
    title: "Jejaring & Jangkauan 2026",
    text: "Kemitraan, manfaat kolaborasi, dan peran media sosial dalam memperluas jangkauan kegiatan Ormawa.",
    stats: ["Ormawa berkolaborasi minimal tiga kali", "Indeks dampak kolaborasi yang dirasakan", "Menilai media sosial meningkatkan partisipasi"],
    left: "Sebanyak **68,6% Ormawa berkolaborasi minimal tiga kali dalam setahun**, dengan sektor pendidikan mencakup 50,5% dari keseluruhan sebutan mitra. Kolaborasi memperoleh indeks manfaat sebesar 4,44 dari 5, terutama dalam pengembangan wawasan dan program kerja. Namun, perusahaan dan swasta yang dinilai paling berdampak (35,3%) hanya dipilih oleh 9,0% Ormawa sebagai mitra termudah. Perbedaan ini menunjukkan perlunya **penguatan akses kemitraan di luar jejaring yang telah terbentuk.**",
    right: "Frekuensi kolaborasi dan keragaman mitra berkaitan positif dengan volume program, tetapi tidak menunjukkan hubungan signifikan dengan persentase realisasi. Dalam publikasi digital, **89,1% Ormawa menilai media sosial efektif menjangkau audiens** dan 82,1% menilai partisipasi meningkat. Jumlah pengikut memiliki korelasi positif dengan jumlah peserta (ρ = 0,406). Temuan ini memberikan dasar penguatan jejaring dan komunikasi publik yang tidak hanya berorientasi pada intensitas, tetapi juga manfaat dan jangkauan kegiatan.",
    quote: "Sejauh mana kemitraan dan jangkauan digital dapat memperkuat kapasitas Ormawa serta memperluas partisipasi mahasiswa?",
  },

  intensitas: {
    number: "3.1",
    title: "Intensitas dan Pola Kolaborasi Antarklaster",
    headline: "68,6% Ormawa Berkolaborasi Minimal Tiga Kali",
    /** Seurut FREKUENSI di data.ts. */
    names: { tidak: "Tidak pernah", jarang: "1–2 kali", sedang: "3–5 kali", sering: "Lebih dari 5 kali" },
    figure: {
      number: "Gambar 15",
      title: "Distribusi Frekuensi Kolaborasi Berdasarkan Klaster Ormawa",
      note: "Angka di kanan porsi yang berkolaborasi lebih dari lima kali. Pusat dan IOMS di bawah sepuluh pelapor",
      all: "Semua",
      tip: (name: string, n: number, share: string) => `${name}: ${n} Ormawa (${share})`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor)",
    },
    intro: "Selain pendanaan dan kapasitas internal, jejaring eksternal menjadi sumber daya pendukung pelaksanaan program Ormawa. Dari 156 Ormawa pelapor, sebanyak **68,6% menjalin kolaborasi setidaknya tiga kali** dalam setahun, dengan 41,7% atau 65 organisasi berkolaborasi lebih dari lima kali (Panel 30). Temuan ini menunjukkan bahwa kolaborasi telah menjadi bagian dari aktivitas mayoritas Ormawa.",
    panel30: {
      number: "Panel 30",
      title: "Frekuensi Kolaborasi Eksternal Ormawa",
      note: "Dalam setahun. Tiap kotak mewakili satu Ormawa pelapor",
      tip: (share: string) => `${share} dari 156 Ormawa pelapor`,
      often: (n: string, share: string) => `**${n} dari 156 Ormawa** (${share}) berkolaborasi minimal tiga kali`,
    },
    heading1: "Wilayah Paling Intensif, OMDA Masih Terbatas",
    body1: [
      "Di antara klaster dengan minimal sepuluh pelapor, Wilayah mencatat proporsi kolaborasi lebih dari lima kali tertinggi sebesar **48,7%**, disusul UKM (44,4%) dan Komunitas (42,1%). Sebaliknya, **81,2% OMDA berkolaborasi paling banyak dua kali**, dan tidak satu pun melaporkan kolaborasi lebih dari lima kali (Gambar 15). Perbedaan ini membuka ruang penguatan jejaring, khususnya bagi OMDA.",
      "Meskipun mencatat frekuensi kolaborasi yang relatif rendah, OMDA memiliki rasio partisipasi tertinggi, yakni 186 peserta per program ([Gambar 8](/kinerja#gambar-8)). Perbedaan tersebut memperlihatkan bahwa besarnya jangkauan peserta tidak selalu diikuti tingginya frekuensi kolaborasi. Namun, cakupan pelaporan OMDA yang hanya 47,1% perlu diperhatikan dalam membaca temuan ini ([Gambar 5](/lanskap#gambar-5)).",
    ],
    heading2: "Estimasi Minimal 558 Kolaborasi Sepanjang 2026",
    body2: "Berdasarkan batas bawah setiap kategori frekuensi, jumlah kolaborasi diperkirakan mencapai **setidaknya 558 kali**. Angka ini belum dapat dibandingkan langsung dengan 328 kolaborasi pada 2025 karena perbedaan metode pencatatan. Selain itu, tujuh Ormawa menyatakan tidak pernah berkolaborasi secara eksternal meskipun mencantumkan organisasi mahasiswa sebagai mitra. Kondisi ini menunjukkan perlunya penyamaan definisi kolaborasi dan standardisasi pencatatan pada periode berikutnya.",
  },

  /** Jenis mitra, dipakai di 3.2 dan 3.3. */
  partners: {
    ormawa: "Organisasi Mahasiswa", swasta: "Perusahaan dan Swasta", akademik: "Institusi Akademik",
    pemerintah: "Pemerintah", ngo: "LSM dan NGO", konsultan: "Konsultan",
  },

  mitra: {
    number: "3.2",
    title: "Komposisi dan Keragaman Mitra",
    headline: "Pendidikan Mendominasi Jejaring Kemitraan Ormawa",
    intro: "Selain intensitas kolaborasi, keragaman mitra turut menggambarkan luasnya jejaring Ormawa. Dari **469 pilihan jenis mitra**, sektor pendidikan mendominasi dengan 50,5%, disusul industri dan swasta (22,2%), pemerintah (13,4%), LSM dan NGO (12,6%), serta lainnya (1,3%) (Panel 31). Rata-rata setiap Ormawa mencantumkan tiga jenis mitra. Komposisi ini menggambarkan keragaman pilihan mitra, bukan jumlah kerja sama yang terlaksana.",
    /** Kelompok lembaga di Panel 31 dan grafik 2025–2026. */
    groups: { pendidikan: "Pendidikan", swasta: "Industri dan swasta", pemerintah: "Pemerintah", ngo: "LSM dan NGO", lainnya: "Lainnya" },
    panel31: {
      number: "Panel 31",
      title: "Komposisi Jenis Mitra Ormawa",
      note: "Pendidikan gabungan organisasi mahasiswa dan institusi akademik",
      center: "pendidikan",
      tip: (n: string) => `${n} dari 469 pilihan jenis mitra`,
    },
    heading1: "Organisasi Mahasiswa Menjadi Mitra Paling Umum",
    body1: "Sebanyak **95,5% atau 149 dari 156 Ormawa pelapor** mencantumkan organisasi mahasiswa sebagai mitra (Panel 32). Kemitraan ini menjadi pola yang paling umum di seluruh klaster (Gambar 16), sekaligus menunjukkan besarnya potensi jejaring antarorganisasi sebagai ruang pertukaran pengalaman, pengembangan kapasitas, dan kolaborasi lintas fakultas.",
    panel32: {
      number: "Panel 32",
      title: "Proporsi Ormawa per Jenis Mitra",
      note: "Dari 156 Ormawa pelapor, boleh memilih lebih dari satu",
      tip: (n: string) => `${n} dari 156 Ormawa`,
    },
    figure: {
      number: "Gambar 16",
      title: "Distribusi Jenis Mitra Berdasarkan Klaster Ormawa",
      note: "Porsi Ormawa di tiap klaster yang bermitra dengan jenis itu. Pusat dan IOMS hanya sedikit pelapornya",
      head: "Jenis mitra",
      sub: (n: number) => `${n} pelapor`,
      tip: (share: string, cluster: string) => `${share} Ormawa ${cluster}`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor). Komunitas, alumni, pakar, dan lembaga internasional tidak ditampilkan",
    },
    heading2: "Arah Kemitraan di Luar Pendidikan Mulai Terlihat",
    body2: [
      "Secara indikatif, proporsi mitra pendidikan turun **12 poin persentase**, dari 62,5% pada 2025 menjadi 50,5% pada 2026, sementara industri dan swasta relatif stabil pada 22,2% (Panel 31 untuk data 2026).",
      "Sebanyak **72% Ormawa Wilayah** bermitra dengan industri dan swasta, dibandingkan 19% OMDA (Gambar 16). Perbedaan ini menunjukkan peluang penguatan jejaring profesional, khususnya bagi OMDA.",
    ],
    change: {
      title: "Perubahan Porsi Jenis Mitra Tahun 2025–2026",
      note: "Indikatif. Porsi 2025 dihitung dari kolaborasi, 2026 dari jenis mitra yang dipilih",
      diff: (v: number, n: string) => (Math.abs(v) < 1 ? "relatif tetap" : `${v < 0 ? "turun" : "naik"} ${n} poin`),
      tip: (now: string, then: string) => [`${now} pada 2026`, `${then} pada 2025`],
    },
  },

  manfaat: {
    number: "3.3",
    title: "Manfaat Kolaborasi dan Akses Kemitraan",
    headline: "Kolaborasi Dinilai Bermanfaat, tetapi Akses Mitra Belum Sejalan",
    intro: [
      "Indeks persepsi manfaat kolaborasi mencapai **4,44 dari 5**, dengan skor tambahan wawasan dan keahlian sebesar 4,51 serta dampak terhadap program kerja sebesar 4,36. Sebanyak 64,1% Ormawa menilai kolaborasi sangat menambah wawasan, sementara 52,6% menilai dampaknya terhadap program sangat besar (Panel 33).",
      "Di antara klaster dengan minimal sepuluh pelapor, Wilayah (4,51), UKM (4,50), dan Komunitas (4,50) mencatat indeks yang relatif setara, sementara OMDA mencatat 4,00. Perbedaan ini menjadi bahan evaluasi manfaat dan pengembangan kemitraan, khususnya bagi OMDA.",
    ],
    panel33: {
      number: "Panel 33",
      title: "Indeks Persepsi Manfaat Kolaborasi Ormawa",
      note: "Skala 1 sampai 5, makin tinggi makin terasa manfaatnya. Indeksnya rata-rata kedua skor",
      index: "Indeks",
      scores: ["Tambahan wawasan", "Dampak ke program"],
      group: "Indeks tiap klaster",
      foot: ["Ormawa merasa wawasannya sangat bertambah", "Ormawa menilai dampaknya ke program sangat besar"],
    },
    heading1: "Pengembangan Program dan Kapasitas Menjadi Tujuan Utama",
    body1: "Pengembangan program kerja dipilih oleh **85,9% Ormawa** sebagai tujuan kolaborasi, diikuti **edukasi dan pelatihan anggota (80,1%)** serta **pendanaan dan sponsorship (60,9%)**. Pengabdian masyarakat dipilih 43,6% dan penelitian/pengembangan ilmu 29,5%; pilihan lainnya 7,7% (Panel 34). Orientasi ini sejalan dengan dominasi kompetensi dan kepemimpinan pada Bab II ([Gambar 9](/kinerja#gambar-9)). Besarnya porsi tujuan pendanaan juga memberi konteks terhadap peran **dana Non-BPPTN sebesar 88,0%** ([Panel 23](/kinerja#panel-23)), tetapi tidak menunjukkan bahwa kolaborasi benar-benar menghasilkan dana tersebut. Karena itu, membaca tujuan perlu disandingkan dengan kemudahan menjangkau tiap jenis mitra pada bagian berikutnya.",
    panel34: {
      number: "Panel 34",
      title: "Distribusi Tujuan Kolaborasi Ormawa",
      note: "Dari 156 Ormawa pelapor, boleh memilih lebih dari satu",
      names: {
        program: "Pengembangan program kerja", edukasi: "Edukasi dan pelatihan anggota", dana: "Pendanaan dan sponsorship",
        pengabdian: "Pengabdian masyarakat", ilmu: "Penelitian dan ilmu", lainnya: "Lainnya",
      },
      tip: (n: string) => `${n} dari 156 Ormawa`,
    },
    stamps: [
      {
        text: "Pengurus dan program menggerakkan kolaborasi; akses pendanaan perlu segera dijembatani.",
        note: "Satu Ormawa rata-rata memilih tiga tujuan kolaborasi sekaligus",
      },
      {
        text: "Memperluas akses, bukan menggantikan jejaring sesama mahasiswa.",
        note: "Swasta dipilih 55 Ormawa sebagai mitra paling berdampak, 14 sebagai yang paling mudah",
        unit: "kali",
      },
    ],
    heading2: "Swasta Dinilai Paling Berdampak, Organisasi Mahasiswa Paling Mudah Diajak Bermitra",
    figure: {
      number: "Gambar 17",
      title: "Perbandingan Persepsi Dampak dan Kemudahan Bermitra",
      note: "Tiap Ormawa memilih satu jenis mitra untuk masing-masing pertanyaan",
      sides: ["Dampak terbesar", "Paling mudah diajak"] as [string, string],
      legend: ["Jawaban terbanyak", "Jawaban lain"],
      gap: (v: string) => `Selisih ${v} poin`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor)",
    },
    body2: "Perusahaan dan swasta paling banyak dipilih sebagai mitra berdampak terbesar (35,3%), tetapi hanya 9,0% memilihnya sebagai mitra termudah, dengan selisih **26,3 poin persentase**. Sebaliknya, organisasi mahasiswa paling banyak dipilih sebagai mitra termudah (70,5%), dibandingkan 32,1% yang memilihnya sebagai mitra berdampak terbesar (Gambar 17 dan Panel 35). Hanya 52,6% Ormawa memilih kategori mitra yang sama pada kedua penilaian tersebut.",
    panel35: {
      number: "Panel 35",
      title: "Apakah Mitra Paling Berdampak Juga Paling Mudah Diajak?",
      note: "Ormawa dikelompokkan menurut mitra yang dinilainya paling berdampak",
      of: (n: number) => `dari ${n}`,
      legend: ["Juga paling mudah diajak", "Mitra lain lebih mudah"],
      tip: (n: number, of: number) => [`${n} dari ${of} Ormawa menilainya juga paling mudah`],
      same: (n: string, share: string) => `**${n} dari 156 Ormawa** (${share}) memilih mitra yang sama, termasuk satu yang memilih konsultan`,
    },
    heading3: "Memperluas Akses, Bukan Sekadar Menambah Jumlah Mitra",
    body3: "Perbedaan antara persepsi manfaat dan kemudahan bermitra menjadi dasar bagi pengembangan fasilitasi kemitraan. Pengenalan mitra potensial dan penghubung dengan sektor swasta maupun pemerintah dapat menjadi upaya memperluas kesempatan kolaborasi, tanpa mengesampingkan jejaring antarorganisasi mahasiswa yang telah terbentuk. Arah penguatan ini dapat menjadi bahan rekomendasi pada Bab IV.",
  },

  kaitan: {
    number: "3.4",
    title: "Keterkaitan Kolaborasi dengan Kinerja Program",
    headline: "Intensitas dan Keragaman Mitra Berkaitan dengan Volume Program",
    figure: {
      number: "Gambar 18",
      title: "Korelasi Intensitas Kolaborasi dan Keragaman Mitra dengan Indikator Kinerja Ormawa",
      note: "Korelasi 0 tidak berkaitan, 1 selalu beriringan. Panahnya menunjukkan yang tersisa setelah jumlah pengurus diperhitungkan",
      head: { name: "Indikator kinerja", columns: ["Frekuensi kolaborasi", "Keragaman jenis mitra"], status: "Hasil akhirnya" },
      legend: { from: "Korelasi awal", to: "Setelah jumlah pengurus diperhitungkan", faded: "Tidak signifikan, bisa jadi hanya kebetulan" },
      names: { volume: "Volume program", peserta: "Total peserta", realisasi: "Persentase realisasi", prestasi: "Jumlah prestasi" },
      status: { volume: "Tetap signifikan", peserta: "Tidak lagi signifikan", realisasi: "Tidak signifikan", prestasi: "Tidak signifikan" },
      tip: (column: string, from: string, to: string, p: string) => `${column} ${from}, lalu ${to} setelah jumlah pengurus diperhitungkan (${p})`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor; 154 untuk persentase realisasi)",
    },
    intro: [
      "Sebagaimana pendanaan pada Bab II, intensitas jejaring berkaitan dengan jumlah program terealisasi. Korelasi mencapai **0,44 untuk frekuensi kolaborasi dan 0,51 untuk keragaman mitra**, serta tetap signifikan setelah penyesuaian pengujian statistik (Gambar 18).",
      "Sebaliknya, hubungan jejaring dengan persentase realisasi tergolong sangat lemah, dengan korelasi sebesar 0,05 dan 0,08. Temuan ini menunjukkan bahwa **luasnya jejaring lebih berkaitan dengan volume kegiatan daripada ketercapaian rencana program kerja**.",
    ],
    heading1: "Skala Kepengurusan Berkaitan dengan Kekuatan Hubungan Jejaring",
    body1: [
      "Frekuensi kolaborasi dan keragaman mitra juga berkaitan dengan jumlah pengurus, dengan korelasi masing-masing 0,45 dan 0,57. Setelah ukuran kepengurusan diperhitungkan, korelasi terhadap volume program melemah menjadi **0,27 dan 0,29**, tetapi tetap signifikan (Gambar 18). Temuan ini menunjukkan bahwa keterkaitan jejaring dengan volume kegiatan tidak sepenuhnya dijelaskan oleh ukuran kepengurusan.",
      "Hubungan jejaring dengan jumlah peserta melemah dari 0,23 dan 0,30 menjadi 0,07 dan 0,11 setelah ukuran kepengurusan diperhitungkan. Hubungan dengan jumlah prestasi juga tidak signifikan. Dengan demikian, **intensitas kolaborasi belum cukup menggambarkan jangkauan peserta maupun capaian prestasi**, sehingga aspek komunikasi digital perlu ditelaah lebih lanjut.",
    ],
  },

  medsos: {
    number: "3.5",
    title: "Peran Media Sosial dalam Publikasi Kegiatan",
    headline: "Instagram Menjadi Kanal Utama Publikasi Ormawa",
    intro: "Selain kemitraan kelembagaan, media sosial menjadi sarana Ormawa dalam membangun hubungan dengan mahasiswa dan publik. Sebanyak **99,4% Ormawa pelapor menggunakan media digital untuk publikasi**. Instagram digunakan oleh 100% responden pada indikator platform dan dipilih sebagai platform paling efektif oleh 98,7%. Sementara itu, TikTok digunakan oleh 45,5%, tetapi hanya 26,3% memilihnya sebagai platform paling efektif (Panel 36).",
    panel36: {
      number: "Panel 36",
      title: "Penggunaan dan Persepsi Efektivitas Platform Media Sosial",
      note: "Dari 156 Ormawa, boleh memilih lebih dari satu. Pertanyaannya terpisah, jadi platform bisa dinilai efektif tanpa dipakai",
      names: ["Dipakai", "Dinilai paling efektif"],
      tip: (used: string, best: string) => [`Dipakai ${used} Ormawa`, `Dinilai paling efektif oleh ${best} Ormawa`],
    },
    heading1: "Publikasi Berorientasi pada Informasi dan Akses Kegiatan",
    figure: {
      number: "Gambar 19",
      title: "Distribusi Jenis Konten Media Sosial Ormawa",
      note: "Dari 156 Ormawa pelapor, boleh memilih lebih dari satu",
      names: { acara: "Informasi acara dan kegiatan", pendaftaran: "Informasi pendaftaran", edukasi: "Edukasi dan kampanye sosial", prestasi: "Prestasi dan pencapaian", hiburan: "Hiburan" },
      legend: ["Informasi dan akses kegiatan", "Jenis konten lain"],
      tip: (n: string) => `${n} dari 156 Ormawa`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor)",
    },
    body1: [
      "Informasi acara dan kegiatan menjadi konten yang paling umum diunggah (100%), diikuti informasi pendaftaran (73,1%), edukasi dan kampanye sosial (71,8%), serta prestasi dan pencapaian (62,8%) (Gambar 19).",
      "Pola ini menunjukkan bahwa media sosial tidak hanya berfungsi sebagai sarana dokumentasi, tetapi juga sebagai **kanal penyampaian informasi dan akses partisipasi mahasiswa**. Temuan tersebut melengkapi dominasi bentuk kegiatan publikasi pada Bab II ([Panel 20](/kinerja#panel-20)).",
    ],
    heading2: "89,1% Ormawa Menilai Jangkauan Publikasi Efektif",
    body2: "Sebanyak **89,1% Ormawa** menilai media sosial minimal efektif menjangkau target audiens, termasuk **47,4% yang memilih sangat efektif**. Porsi sangat efektif pada 2025 sebesar **48,8%**, sehingga terdapat **selisih indikatif −1,4 poin persentase** (Panel 37). Kesamaan kanal publikasi belum menjelaskan variasi jangkauan antarorganisasi. Untuk menilai peran media sosial lebih jauh, persepsi tersebut perlu dibaca bersama jumlah peserta dan metrik digital.",
    panel37: {
      number: "Panel 37",
      title: "Persepsi Efektivitas Jangkauan Media Sosial",
      note: "Jumlah Ormawa di tiap jawaban",
      names: { tidak: "Tidak efektif", cukup: "Cukup efektif", efektif: "Efektif", sangat: "Sangat efektif" },
      tip: (n: number, share: string) => [`${n} dari 156 Ormawa`, share],
    },
  },

  digital: {
    number: "3.6",
    title: "Jangkauan Digital dan Partisipasi Kegiatan",
    headline: "82,1% Ormawa Menilai Media Sosial Meningkatkan Partisipasi",
    intro: "Sebanyak **82,1% Ormawa menilai media sosial meningkatkan partisipasi kegiatan**, termasuk 42,3% yang menyatakan sangat meningkat (Panel 38). Proporsi penilaian sangat meningkat tercatat lebih rendah dibandingkan 2025 sebesar 45,1%, dengan selisih indikatif 2,8 poin persentase. Namun, penilaian tersebut masih bersifat persepsional sehingga perlu dibaca bersama data partisipasi kegiatan.",
    panel38: {
      number: "Panel 38",
      title: "Persepsi Peningkatan Partisipasi melalui Media Sosial",
      note: "Porsi Ormawa menurut jawabannya. Angka 2025 indikatif",
      names: { sangat: "Sangat meningkat", meningkat: "Meningkat", cukup: "Cukup meningkat", tidak: "Tidak meningkat" },
    },
    heading1: "Jumlah Pengikut Berkorelasi Moderat dengan Jumlah Peserta",
    figure: {
      number: "Gambar 20",
      title: "Hubungan Jumlah Pengikut Media Sosial dengan Total Peserta Program",
      note: "Tiap kotak mewakili satu Ormawa, garis putus menunjukkan trennya. Pilih klaster untuk menyorotnya",
      axes: { x: "Pengikut akun utama (tiap garis 10 kali lipat)", y: "Total peserta" },
      stat: { title: "Korelasi moderat", note: "Yang pengikutnya banyak cenderung pesertanya juga banyak, tetapi belum tentu karena itu", ends: KORELASI },
      star: (cluster: string) => `(${cluster})`,
      anon: { name: "Ormawa anonim", line: "Jauh di bawah tren", key: "Enam Ormawa jauh di bawah tren, sengaja tanpa nama" },
      tip: (cluster: string, x: string, y: string) => [cluster, `${x} pengikut`, `${y} peserta`],
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor, empat yang bernilai nol tidak tampil di skala ini)",
    },
    body1: [
      "Jumlah pengikut menjadi indikator digital dengan hubungan paling menonjol terhadap jumlah peserta, dengan **korelasi Spearman sebesar 0,406** (Gambar 20). Korelasi Pearson pada data asli mencapai 0,326, lebih tinggi secara indikatif dibandingkan 0,079 pada 2025. Pada skala logaritmik, sekitar 17% variasi jumlah peserta dapat dijelaskan secara statistik oleh jumlah pengikut.",
      "**HIMAGA tercatat memiliki jumlah peserta jauh di atas perkiraan berdasarkan jumlah pengikutnya** (Gambar 20). **Enam Ormawa lain merupakan pencilan negatif** dan tetap dianonimkan. Temuan ini memberi peluang menelaah praktik mobilisasi peserta **HIMAGA**, **bukan bukti** bahwa strategi media sosialnya lebih efektif. Jumlah peserta dapat dipengaruhi karakter program, jejaring, dan kanal rekrutmen lain.",
    ],
    heading2: "Indikator Digital Belum Sepenuhnya Mencerminkan Partisipasi",
    figure21: {
      number: "Gambar 21",
      title: "Korelasi Indikator Digital dengan Jumlah Peserta Program",
      note: "Makin dekat ke 1, makin beriringan dengan jumlah peserta. Yang tidak signifikan bisa jadi hanya kebetulan",
      names: { pengikut: "Jumlah pengikut akun utama", konten: "Statistik konten (insight)", partisipasi: "Persepsi peningkatan partisipasi", jangkauan: "Persepsi efektivitas jangkauan", interaksi: "Tingkat interaksi (engagement)" },
      status: { pengikut: "moderat dan signifikan", konten: "lemah, tetapi signifikan", partisipasi: "tidak signifikan", jangkauan: "tidak signifikan", interaksi: "tidak signifikan" },
      axis: "Korelasi Spearman (ρ) dengan total peserta",
      tip: (n: number) => `Dihitung dari ${n} pelapor`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor; 83 untuk tingkat interaksi)",
    },
    body2: "Statistik konten mencatat hubungan positif yang lemah dengan jumlah peserta, dengan korelasi sebesar **0,265**, sementara tingkat interaksi (engagement rate) tidak menunjukkan hubungan signifikan. Persepsi peningkatan partisipasi (0,086) dan efektivitas jangkauan (0,050) juga tidak berkorelasi signifikan dengan jumlah peserta (Gambar 21). Temuan ini menunjukkan perlunya evaluasi publikasi menggunakan lebih dari satu indikator digital.",
    panel39: {
      number: "Panel 39",
      title: "Validitas Data Tingkat Interaksi Media Sosial",
      note: "Tiap kotak mewakili satu Ormawa pelapor. Isian di atas 100% kemungkinan jumlah interaksi, bukan persennya, jadi tidak dipakai",
      names: { valid: "Bisa diolah", kosong: "Tidak diisi", lebih: "Di atas 100%" },
      tip: (share: string) => `${share} dari 156 Ormawa pelapor`,
      median: (v: string) => `Median dari yang bisa diolah **${v}**`,
    },
    heading3: "Standardisasi Pengukuran Menjadi Bekal Evaluasi 2027",
    body3: [
      "Hanya **83 dari 156 Ormawa (53,2%)** memiliki data tingkat interaksi yang memenuhi kriteria pengolahan, dengan median sebesar 3,0%. Sebanyak 49 organisasi tidak mengisi data, sementara 24 lainnya melaporkan angka di atas 100% yang dikeluarkan berdasarkan kriteria pengolahan data (Panel 39).",
      "Perbedaan penggunaan metrik seperti jangkauan, impresi, dan jumlah tayangan juga membatasi perbandingan antarorganisasi. Evaluasi berikutnya perlu diarahkan pada **penyeragaman definisi indikator, periode pengukuran, dan pencatatan sumber partisipasi** agar efektivitas komunikasi digital dapat dinilai secara lebih konsisten.",
    ],
  },

  closer: {
    title: "Refleksi Kinerja dan Arah Penguatan",
    text: "Jejaring kemitraan dan komunikasi digital membuka peluang pengembangan kapasitas serta perluasan jangkauan Ormawa. Namun, perbedaan manfaat, kemudahan bermitra, dan kualitas pengukuran menunjukkan masih adanya ruang penguatan. Temuan tersebut menjadi dasar untuk menelaah tantangan organisasi dan merumuskan arah pendampingan pada Bab IV.",
    next: "Bab IV",
  },
};

export type Text = typeof text;
export default text;
