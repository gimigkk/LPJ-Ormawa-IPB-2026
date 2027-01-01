/**
 * Naskah Bab 5 dari draft 2 Januari 2027. Cukup teks: **tebal**, dan rujukan "Gambar 29" / "Panel 47" otomatis jadi tautan.
 * Rujukan ke bab lain ditulis lengkap: [Gambar 9](/kinerja#gambar-9).
 */
const text = {
  title: "Prestasi dan Program Unggulan",
  aside: { title: "Jejak Capaian", text: "Mencakup sebaran prestasi, konsentrasi capaian, sorotan nasional–internasional, kurasi 2.993 program, dan enam profil unggulan." },

  ringkasan: {
    title: "Prestasi & Unggulan 2026",
    text: "Pemetaan capaian prestasi, keragaman program, dan pembelajaran dari praktik baik Ormawa lintas pilar.",
    stats: ["Prestasi tercatat", "Ormawa pelapor mencatat prestasi", "Program unik terpetakan untuk kurasi"],
    left: "Sebanyak **375 prestasi tercatat dari 75 Ormawa (48,1%)**, dengan UKM menyumbang hampir separuh capaian (49,9%). Perolehan prestasi masih terkonsentrasi pada sejumlah organisasi, dengan sepuluh Ormawa menyumbang 56,8% dari keseluruhan capaian. Sementara itu, pendanaan, penyelenggaraan kompetisi, dan keragaman mitra belum menunjukkan hubungan signifikan dengan jumlah prestasi. Temuan ini memberikan dasar untuk meninjau **kesempatan pembinaan dan konsistensi pencatatan prestasi.**",
    right: "Kontribusi Ormawa tidak hanya tercermin melalui perolehan penghargaan, tetapi juga melalui keragaman program yang dijalankan. Sebanyak **2.993 program unik dari 152 Ormawa** terpetakan sebagai dasar identifikasi program unggulan. Berbagai praktik baik lintas pilar memperlihatkan peran organisasi dalam pengembangan kompetensi, kepemimpinan, kewirausahaan, minat dan bakat, serta kontribusi sosial. Capaian tersebut menjadi **ruang apresiasi sekaligus referensi pembelajaran** bagi pengembangan Ormawa pada periode mendatang.",
    quote: "Bagaimana prestasi dan praktik baik hari ini dapat menjadi pijakan bagi pengembangan Ormawa di masa mendatang?",
  },

  sebaran: {
    number: "5.1",
    title: "Sebaran Capaian dan Tingkat Prestasi",
    headline: "375 Prestasi Tercatat pada 75 Ormawa",
    note: "48,1% pelapor melaporkan minimal satu prestasi, 81 belum melaporkan (51,9%)",
    intro: "Sebanyak **75 dari 156 Ormawa (48,1%)** melaporkan sedikitnya satu prestasi, dengan total 375 capaian sepanjang 2026 (Panel 47). Capaian tersebut menggambarkan hasil pengembangan mahasiswa melalui berbagai ajang dan bidang kegiatan. Sementara itu, 81 Ormawa lainnya belum mencatat prestasi dalam laporan, yang tidak serta-merta menunjukkan ketiadaan capaian.",
    panel47: {
      number: "Panel 47",
      title: "Jumlah Prestasi dan Proporsi Ormawa yang Melaporkan Prestasi",
      of: (n: string, all: string) => `${n} dari ${all}`,
      stats: (yes: string, no: string) => ["total capaian", `${yes} lapor minimal satu`, `${no} belum lapor`],
      text: (national: string, international: string, province: string) => `Rincian skala tercatat: ${national} nasional, ${international} internasional, ${province} provinsi`,
    },
    heading1: "UKM Menyumbang Hampir Separuh Prestasi",
    figure: {
      number: "Gambar 29",
      title: "Total Prestasi dan Ketimpangan Mean vs Median per Klaster",
      head: "Klaster",
      total: (n: string) => `Total prestasi (${n} capaian)`,
      gap: "Ketimpangan per Ormawa",
      ends: ["Median", "Mean"],
      tip: (share: string) => `${share} dari seluruh prestasi`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor)",
    },
    body1: "UKM mencatat **187 prestasi (49,9%)** dengan rata-rata 5,19 prestasi per organisasi, disusul Wilayah dengan 100 prestasi (26,7%) (Gambar 29). Meskipun memiliki jumlah organisasi terbanyak, Wilayah tidak mendominasi perolehan prestasi. Pada UKM, median sebesar 1,0 berada jauh di bawah rata-rata 5,19, menunjukkan bahwa **capaian prestasi terkonsentrasi pada sejumlah organisasi**.",
    stamp: {
      text: "Membaca rata-rata dan satuan prestasi",
      sub: "Tiga konteks perbandingan antarjenis",
      facts: ["Rata⁠-⁠rata IOMS basisnya kecil, hanya 3 pelapor (14 prestasi)", "Median UKM jauh di bawah rata⁠-⁠rata 5,19, terpusat di sedikit UKM"],
      note: "Satuan belum seragam: ada yang mencatat per ajang, ada yang per medali.",
    },
    heading2: "Pencatatan Skala Perlu Disempurnakan",
    body2: [
      "Rincian skala mencatat 250 prestasi nasional, 34 internasional, dan 21 provinsi. Namun, **47 Ormawa (30,1%) memiliki ketidaksesuaian antara total prestasi dan rincian skala**. Perbedaan tersebut menunjukkan perlunya penyelarasan kategori pencatatan prestasi.",
      "Sebanyak 70,0% deskripsi pada kelompok dengan seluruh rincian skala bernilai nol menyebut ajang internal kampus, dibandingkan 5,2% pada kelompok lainnya (Panel 48). Temuan ini mengindikasikan **perlunya kategori prestasi internal kampus** dalam instrumen pelaporan.",
    ],
    panel48: {
      number: "Panel 48",
      title: "Indikasi Kebutuhan Kategori Prestasi Internal Kampus",
      note: "Porsi deskripsi yang menyebut ajang internal kampus, menurut kelengkapan skalanya",
      names: { nol: "Baris dengan seluruh skala nol", terisi: "Baris dengan skala terisi" },
      text: (all: string, share: string, more: string, moreBy: string, less: string, lessBy: string) => `${all} Ormawa (${share}) berselisih antara total dan rincian skalanya: ${more} selisih positif (akumulasi ${moreBy}), ${less} selisih negatif (${lessBy})`,
    },
  },

  konsentrasi: {
    number: "5.2",
    title: "Konsentrasi Prestasi dan Faktor yang Berkaitan",
    headline: "Sepuluh Ormawa Menyumbang 56,8% Prestasi",
    note: "Indeks Gini 0,81 dan 51,9% belum melaporkan prestasi; sepuluh teratas berbobot memegang 49,9% jumlah prestasi",
    intro: [
      "Sepuluh Ormawa dengan jumlah prestasi tertinggi menyumbang **56,8% dari keseluruhan capaian**, dengan indeks Gini sebesar 0,81, lebih tinggi dibandingkan konsentrasi pendanaan sebesar 0,74 (Panel 49). Sementara itu, 51,9% Ormawa belum mencatat prestasi dalam laporan. Tingginya konsentrasi tersebut menunjukkan besarnya variasi capaian antarorganisasi dan menjadi dasar untuk meninjau kesempatan pembinaan, tanpa menyamakan ketiadaan laporan prestasi dengan rendahnya produktivitas organisasi.",
      "Perbedaan satuan pencatatan turut memengaruhi konsentrasi prestasi. Salah satu Ormawa mencatat 63 prestasi dari lima ajang melalui perolehan medali, setara dengan 16,8% dari total capaian. Temuan ini menunjukkan bahwa **jumlah prestasi tidak selalu mencerminkan jumlah ajang yang diikuti**, tetapi juga dipengaruhi karakteristik penghargaan. Standardisasi satuan pencatatan diperlukan agar perbandingan capaian antarorganisasi lebih proporsional.",
    ],
    panel49: {
      number: "Panel 49",
      title: "Konsentrasi Perolehan Prestasi Antarorganisasi",
      note: "Porsi dari 375 prestasi yang dipegang sepuluh Ormawa teratas, menurut dua cara mengurutkannya",
      names: { jumlah: "10 Ormawa jumlah tertinggi", skor: "10 Ormawa skor berbobot" },
      sub: { jumlah: "", skor: "Provinsi bernilai 1, nasional 2, internasional 3" },
      stats: (funding: string) => [`indeks Gini (dana: ${funding})`, "belum lapor prestasi"],
    },
    stamp: {
      text: "Satu Ajang, Beragam Capaian",
      sub: "UKM MP IPB, pencilan pencatatan tertinggi",
      fact: (share: string) => `prestasi tercatat (${share} dari total 375)`,
      note: (n: string, events: string, national: string, international: string, score: string) =>
        `Skor berbobot ${score}, dari ${national} nasional dan ${international} internasional. Rekap per medali pada ${events} ajang menghasilkan ${n} entri.`,
    },
    heading1: "Akademik dan Kepemimpinan Mendominasi Bidang Prestasi",
    figure30: {
      number: "Gambar 30",
      title: "Distribusi Bidang dan Peringkat Prestasi Ormawa",
      groups: ["Bidang prestasi", "Peringkat terdeteksi"],
      fields: {
        akademik: "Akademik, karya tulis, dan debat", kepemimpinan: "Kepemimpinan dan organisasi", olahraga: "Olahraga dan e⁠-⁠sport",
        seni: "Seni dan budaya", bisnis: "Bisnis, inovasi, dan pendanaan", lain: "Lainnya atau tak terklasifikasi",
      },
      ranks: {
        juara: "Juara 1, 2, 3", medali: "Juara umum dan medali", terbaik: "Terbaik atau favorit", delegasi: "Delegasi atau penerima dana",
        finalis: "Top⁠-⁠N, finalis, dan harapan", tidak: "Tidak terdeteksi",
      },
      winners: (list: string[]) => `(${list.join(", ")})`,
      lead: (n: string, all: string) => `juara 1–3, juara umum, atau medali (${n} dari ${all} entri)`,
      rest: (best: string, delegate: string, finalist: string, none: string) => `Terbaik atau favorit ${best}, delegasi atau penerima dana ${delegate}, finalis dan harapan ${finalist}, tidak terdeteksi ${none}`,
      tip: (n: string) => `${n} dari 268 deskripsi`,
      source: "Sumber: LPJ Ormawa 2026 (268 deskripsi). Klasifikasi kata kunci, bukan pengganti verifikasi LPK",
    },
    body1: [
      "Dari 268 deskripsi prestasi, bidang akademik, karya tulis, dan debat mencakup 26,1%, disusul kepemimpinan dan organisasi (22,4%). Keduanya mencakup **48,5% dari keseluruhan deskripsi prestasi**, diikuti olahraga dan e⁠-⁠sport (16,0%), seni dan budaya (13,8%), serta bisnis, inovasi, dan pendanaan (11,2%) (Gambar 30).",
      "Sebanyak **63,4% deskripsi mencantumkan juara 1–3, juara umum, atau medali**, sementara 4,9% tidak memiliki peringkat yang dapat diidentifikasi (Gambar 30). Dominasi akademik dan kepemimpinan melengkapi gambaran orientasi pengembangan mahasiswa pada Bab II ([Gambar 9](/kinerja#gambar-9)), meskipun kategori prestasi dan orientasi program memiliki dasar pengelompokan berbeda.",
    ],
    heading2: "Dana dan Volume Kompetisi Berkorelasi Lemah dengan Prestasi",
    figure31: {
      number: "Gambar 31",
      title: "Korelasi Pendanaan, Kompetisi, dan Jejaring dengan Jumlah Prestasi",
      note: "0 tidak berkaitan, 1 selalu beriringan",
      head: "Pasangan variabel",
      columns: ["Korelasi (ρ)", "Kekuatan relasi", "Konteks pembanding", "Status"],
      names: {
        dana: "Total dana dan jumlah prestasi", kompetisi: "Kompetisi diselenggarakan dan prestasi", frekuensi: "Frekuensi mitra dan prestasi (Bab III)",
        ragam: "Keragaman mitra dan prestasi (Bab III)", pembanding: "Pembanding: dana dan program (Bab II)",
      },
      strength: "Hubungan sangat lemah",
      controlled: (v: string) => `Kendali pengurus: ${v}`,
      reference: "Acuan volume kegiatan",
      significant: ["Tidak signifikan", "Signifikan"],
      source: "Uji Spearman (156 pelapor). Dana agregat, bukan biaya lomba",
    },
    body2: [
      "Korelasi jumlah prestasi dengan total pendanaan (0,05) dan jumlah kompetisi yang diselenggarakan (0,12) tergolong sangat lemah dan tidak signifikan (Gambar 31). Berbeda dengan hubungan pendanaan dan volume program (0,68), **besarnya dana dan banyaknya kegiatan kompetisi belum cukup menjelaskan sebaran prestasi antarorganisasi**.",
      "Frekuensi kolaborasi (0,07) dan keragaman mitra (0,13) juga tidak menunjukkan hubungan signifikan dengan jumlah prestasi (Gambar 31). Temuan tersebut menunjukkan perlunya pendalaman terhadap proses pembinaan dan keikutsertaan dalam kompetisi. **Pencatatan ajang, skala, peringkat, serta bukti penghargaan** dapat memperkuat dasar pengembangan pembinaan prestasi berikutnya.",
    ],
  },

  sorotan: {
    number: "5.3",
    title: "Sorotan Prestasi Nasional dan Internasional",
    headline: "Sembilan Ormawa Mencatat Prestasi Internasional",
    note: "250 prestasi nasional, 34 prestasi internasional, 9 Ormawa melaporkan prestasi internasional (5,8% dari pelapor)",
    panel50: {
      number: "Panel 50",
      title: "Ringkasan Capaian Internasional dan Nasional Ormawa",
      of: (n: string, all: string) => `${n} dari ${all}`,
      stats: [
        ["capaian nasional", "skala terbanyak yang tercatat dalam LPJ"],
        ["capaian internasional", "dilaporkan 9 dari 156 Ormawa (5,8%)"],
        ["pelapor dari klaster UKM", "mendominasi capaian tingkat internasional"],
        ["kandidat sorotan", "minimal 1 internasional atau 5 nasional"],
      ],
      text: "Rekap agregat berdasarkan 156 pelapor LPJ 2026, tidak memuat daftar nama organisasi maupun pemeringkatan tambahan",
    },
    intro: [
      "Pada rincian skala prestasi, tercatat **250 capaian nasional dan 34 capaian internasional** (Panel 50). Sembilan dari 156 Ormawa (5,8%) melaporkan prestasi internasional, lima di antaranya merupakan UKM (Gambar 32). Jika cakupan diperluas pada Ormawa yang melaporkan sedikitnya lima prestasi nasional, terdapat 18 kandidat sorotan.",
      "Temuan ini memperlihatkan jangkauan capaian di luar kampus sekaligus memberikan gambaran mengenai organisasi yang secara aktif mencatat prestasi pada tingkat nasional maupun internasional. Angka tersebut merupakan **jumlah prestasi yang dilaporkan, bukan jumlah ajang yang diselenggarakan**.",
    ],
    figure: {
      number: "Gambar 32",
      title: "Sebaran Klaster Pelapor Internasional dan Kandidat Sorotan",
      head: "Klaster",
      columns: (international: string, candidates: string) => [`Pelapor prestasi internasional (${international} Ormawa)`, `Kandidat sorotan (${candidates} Ormawa)`],
      legend: ["UKM, dominan di keduanya", "Komunitas dan Wilayah", "IOMS, basisnya kecil"],
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor). IOMS dan Pusat maksimal enam pelapor",
    },
    stamp: {
      text: "Capaian ≠ Ajang",
      sub: "Angka 250 nasional dan 34 internasional mencatat jumlah capaian yang dilaporkan",
      note: "Satu ajang dapat menghasilkan lebih dari satu entri prestasi.",
    },
    body: "Prestasi yang tercatat memperlihatkan salah satu bentuk hasil pengembangan mahasiswa. Di luar penghargaan, **kontribusi Ormawa juga tercermin melalui program** yang membuka ruang pembelajaran, kepemimpinan, kreativitas, dan pengabdian. Keragaman program tersebut menjadi fokus pembahasan berikutnya.",
  },

  unggulan: {
    number: "5.4",
    title: "Praktik Baik Program Ormawa Lintas Pilar",
    headline: "Enam Pilar, Enam Bentuk Kontribusi",
    note: "2.993 program unik dari 152 Ormawa, 64,0% terkait agenda SDGs, dan enam praktik baik berbasis dokumentasi LPK",
    /** Nama pilar, dipakai Gambar 33, Panel 52, dan profilnya. */
    names: {
      kompetensi: "Kompetensi", kepemimpinan: "Kepemimpinan", publikasi: "Publikasi", pengabdian: "Pengabdian Masyarakat",
      kewirausahaan: "Kewirausahaan", minat: "Minat dan Bakat", kompetisi: "Kompetisi",
    },
    figure: {
      number: "Gambar 33",
      title: "Distribusi 2.993 Program Unik Ormawa Menurut Pilar Pengembangan",
      legend: ["Enam pilar praktik baik", "Publikasi, di luar enam profil pilar", "Kompetisi, porsi terkecil"],
      tip: (n: string) => `${n} program`,
      source: "Sumber: Rekap 2.993 program unik LPJ 2026",
    },
    intro: [
      "Sebanyak **2.993 program unik dari 152 Ormawa** terpetakan dalam laporan kegiatan, dengan **64,0% tercantum dalam daftar keterkaitan SDGs** (Panel 51). Kompetensi menjadi pilar utama dengan jumlah kegiatan terbanyak (965 program), sementara Kompetisi mencakup 152 program (Gambar 33). Di samping itu, 431 program berpilar utama Publikasi memperlihatkan peran komunikasi organisasi.",
      "Keragaman ini menunjukkan bahwa pengembangan mahasiswa tidak hanya berlangsung melalui perolehan prestasi, tetapi juga melalui pengalaman belajar, penciptaan karya, dan kontribusi nyata. Enam contoh program berikut (Panel 52) menggambarkan **proses pelaksanaan, partisipasi, luaran dalam LPK, dan keterkaitan SDGs** di masing-masing pilar.",
    ],
    panel51: {
      number: "Panel 51",
      title: "Cakupan Keterkaitan Program Unik dengan Agenda SDGs",
      names: ["Tercantum di daftar SDGs", "Lainnya"],
      sub: ["Pada sedikitnya satu agenda SDG", "Tidak tercantum pada daftar SDG"],
      center: "terkait",
      tip: (share: string) => `${share} dari 2.993 program unik`,
      foot: (organizations: string) => [`program unik dari ${organizations} Ormawa`, "pilar, ruang praktik baik LPK"],
    },
    panel52: {
      number: "Panel 52",
      title: "Pemetaan Enam Program Praktik Baik Berbasis LPK",
      note: "Profil berbasis LPK, tanpa skor maupun pemeringkatan",
    },
    /** Satuan angka pertamanya di Panel 52. */
    units: { kewirausahaan: "peserta", kompetensi: "tim", kepemimpinan: "peserta", pengabdian: "peserta", kompetisi: "peserta", minat: "peserta" },
    /** Angka ketiga profil pengabdian. */
    date: "26 Jul",
    profil: {
      kewirausahaan: {
        who: "HIMAPROTER",
        photo: { alt: "Dua mahasiswa berjaket himpunan menyiapkan kopi luwak di depan layar presentasi", credit: "Foto: Dokumentasi Panitia ASSC 2026" },
        name: "Animal Science Show Competition (ASSC)",
        short: "Animal Science Show Competition",
        facts: ["peserta kegiatan", "panitia pelaksana", "rangkaian kegiatan"],
        text: "Potensi peternakan menjadi titik berangkat Animal Science Show Competition (ASSC), yang menghimpun 97 peserta dan 114 panitia melalui empat rangkaian kegiatan. Himaproter Business Competition mempertemukan mahasiswa dalam kompetisi perancangan gagasan bisnis tingkat nasional, dari proposal hingga presentasi. Pelatihan pengolahan kopi luwak dan sistem usaha peternakan puyuh memperkenalkan hubungan antara produksi, pemasaran, dan nilai tambah komoditas, sementara kontes reptil memperluas pertukaran pengetahuan dengan komunitas penghobi. LPK mencatat penguatan wawasan bisnis dan kemampuan mengembangkan gagasan inovatif, meskipun pembentukan usaha baru belum diukur.",
        sdg: { title: "Pendidikan dan Konsumsi", text: "Pembelajaran bisnis dan pengembangan produk berbasis peternakan." },
      },
      kompetensi: {
        who: "COMA",
        photo: { alt: "Pembicara di panggung dengan layar besar bertuliskan Building Financial Intelligence", credit: "Foto: Dokumentasi LPK COMA 2026" },
        name: "The 11th Management Euphoria",
        short: "The 11th Management Euphoria",
        facts: ["tim peserta", "panitia pelaksana", "bidang manajemen"],
        text: "Sebanyak 161 tim peserta mengikuti The 11th Management Euphoria dengan dukungan 119 panitia. Empat cabang kompetisi, yaitu trading, sumber daya manusia, logistik, dan pemasaran, menghadirkan persoalan yang dekat dengan praktik dunia kerja. Melalui analisis pasar, penyelesaian studi kasus, perumusan strategi, dan presentasi final, peserta berlatih mengubah pengetahuan akademik menjadi solusi yang dapat dipertanggungjawabkan. LPK mencatat pengembangan kemampuan analitis, pemecahan masalah, dan pengambilan keputusan. Kompetisi dalam program ini berfungsi sebagai ruang pembelajaran profesional, bukan semata perolehan penghargaan.",
        sdg: { title: "Pendidikan dan Pekerjaan Layak", text: "Pengembangan keterampilan analitis dan kesiapan profesional." },
      },
      kepemimpinan: {
        who: "BEM FEM",
        photo: { alt: "Ratusan peserta kongres berfoto bersama di halaman gedung rektorat IPB", credit: "Foto: Dokumentasi LPK Kongres I FMEI 2026" },
        name: "Kongres I Forum Mahasiswa Ekonomi Indonesia (FMEI) 2026",
        short: "Kongres I FMEI 2026",
        facts: ["peserta lintas PT", "panitia pelaksana", "hari pelaksanaan kegiatan"],
        text: "Kongres I FMEI pada 16–19 Mei 2026 mempertemukan 117 peserta dari berbagai perguruan tinggi dengan dukungan 101 panitia. Seminar dan diskusi mengangkat persoalan ekonomi nasional, sedangkan musyawarah besar memberi delegasi ruang untuk merumuskan arah gerak organisasi dan mengambil keputusan secara kolektif. Kongres menghasilkan pemilihan serta pengukuhan presidium nasional periode berikutnya dan rencana tindak lanjut yang dicatat dalam LPK. Melalui proses representasi, musyawarah, dan regenerasi tersebut, mahasiswa mempraktikkan kepemimpinan sekaligus membangun jejaring lintas perguruan tinggi.",
        sdg: { title: "Kelembagaan Tangguh dan Kemitraan", text: "Musyawarah organisasi dan jejaring antarkampus." },
      },
      pengabdian: {
        who: "HIMITEKA",
        photo: { alt: "Mahasiswa dan warga menanam bibit mangrove dari perahu, dengan spanduk KONSURV 2026 di belakangnya", credit: "Foto: Dokumentasi LPK KONSURV 2026" },
        name: "Konservasi dan Survei Lapang Kelautan (KONSURV) 2026",
        short: "KONSURV Kelautan",
        facts: ["peserta kegiatan", "panitia pelaksana", "hari utama (2026)"],
        text: "Di Desa Pantai Mekar, Muara Gembong, KONSURV 2026 melibatkan 650 peserta dan 58 panitia dalam upaya konservasi mangrove. Kegiatan utama pada 26 Juli 2026 memadukan pembersihan pesisir, penanaman mangrove, edukasi masyarakat, dan diskusi pengelolaan lingkungan. Program menargetkan penanaman 2.000 bibit mangrove; angka tersebut merupakan target, karena jumlah bibit yang benar-benar tertanam belum dikonfirmasi dalam LPK. Selain aksi lapangan, laporan mencatat penyusunan policy brief untuk pemerintah mengenai pelestarian mangrove. Program ini menghubungkan penerapan ilmu kelautan dengan keterlibatan masyarakat dan rekomendasi pengelolaan pesisir.",
        sdg: { title: "Iklim, Lautan, dan Daratan", text: "Konservasi mangrove dan pelestarian kawasan pesisir." },
      },
      kompetisi: {
        who: "UKM Panahan IPB",
        photo: { alt: "Empat foto kejuaraan: para pemanah berbaris, membidik sasaran, dan berfoto bersama", credit: "Foto: Kontingen UHB (IPB Archery Open 2026)" },
        name: "IPB Archery Open 2026",
        short: "IPB Archery Open 2026",
        facts: ["peserta kejuaraan", "panitia pelaksana", "hari pertandingan"],
        text: "Selama 11–13 September 2026, IPB Archery Open mempertemukan 474 peserta dengan dukungan 63 panitia dalam kejuaraan panahan tingkat nasional. Atlet dari kelompok pelajar, mahasiswa, dan umum bertanding dalam kategori Standar Nasional, Recurve, Barebow, dan Compound. Keragaman kategori membuka kesempatan untuk menguji kemampuan sesuai kelas keahlian, sedangkan penyelenggaraan pertandingan memberi pengalaman pengelolaan kejuaraan bagi UKM Panahan IPB. LPK mencatat pengalaman kompetitif dan pengembangan prestasi sebagai luaran kegiatan; jumlah medali atau perubahan performa peserta belum dirinci.",
        sdg: { title: "Kehidupan Sehat dan Sejahtera", text: "Pembinaan aktivitas olahraga dan pengembangan atlet." },
      },
      minat: {
        who: "HIMASIERA",
        photo: { alt: "Mahasiswa berbincang dengan petani di kebun sayur desa", credit: "Foto: Dokumentasi LPK CONNECTION 2026" },
        name: "The 12th CONNECTION 2026 (fokus Eksplorasi)",
        short: "The 12th CONNECTION",
        facts: ["peserta keseluruhan", "panitia keseluruhan", "jenis luaran Eksplorasi"],
        text: "The 12th CONNECTION 2026 mencatat 600 peserta dan 125 panitia untuk keseluruhan program. Rangkaian Eksplorasi pada 16–23 Agustus 2026 membawa mahasiswa ke Desa Sukatani, Cianjur untuk mengenali kehidupan masyarakat, potensi lokal, dan tantangan lingkungan. Temuan lapangan kemudian diolah menjadi empat jenis luaran: artikel, video, majalah, dan policy brief. Proses tersebut memberi ruang untuk mengembangkan keterampilan observasi, kreativitas, komunikasi, dan kepedulian sosial melalui karya. Angka peserta dan panitia merupakan cakupan seluruh CONNECTION; keempat jenis luaran tersebut berasal khusus dari Eksplorasi.",
        sdg: { title: "Pendidikan dan Permukiman Berkelanjutan", text: "Pembelajaran berbasis pengalaman dan eksplorasi potensi desa." },
      },
    },
    closing: [
      "Dari capaian yang memperoleh pengakuan hingga program yang menghasilkan karya, pengalaman, dan aksi nyata, **Ormawa menjadi ruang pengembangan mahasiswa yang beragam.**",
      "Apresiasi terhadap hasil tahun 2026 dapat menjadi pijakan untuk memperkuat **pembinaan, dokumentasi, dan praktik baik** pada periode berikutnya.",
    ],
  },

  closer: {
    label: "Penutup Laporan, LPJ Ormawa IPB 2026",
    title: "Capaian Hari Ini, Bekal Pengembangan Periode Berikutnya",
    recap: {
      fondasi: { from: "Bab I dan II", title: "Fondasi dan Kinerja", text: (reporters: string, programmes: string, coverage: string, delivery: string) => [`${reporters} pelapor, ${programmes} program`, `Cakupan ${coverage}, realisasi ${delivery}`] },
      jejaring: { from: "Bab III dan IV", title: "Jejaring dan Evaluasi", text: (collaboration: string, agenda: string, satisfaction: string) => [`${collaboration} kolaborasi, ${agenda} agenda`, `Kepuasan ${satisfaction}/5, tindak lanjut 2027`] },
      prestasi: { from: "Bab V", title: "Prestasi dan Unggulan", text: (awards: string, pillars: string, programmes: string) => [`${awards} prestasi, ${pillars} pilar`, `${programmes} program, ${pillars} praktik baik LPK`] },
    },
  },
};

export type Text = typeof text;
export default text;
