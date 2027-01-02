/** Arti kedua ujung penggaris korelasi. */
const KORELASI = ["0 tidak berkaitan", "1 selalu beriringan"];
/** Ketiga aspek komunikasi di Panel 46 dan agenda kelima. */
const KOMUNIKASI = { kemudahan: "Kemudahan", respons: "Kecepatan respons", frekuensi: "Frekuensi" };

/**
 * Naskah Bab 4 dari draft 1 Januari 2027. Cukup teks: **tebal**, dan rujukan "Gambar 22" / "Panel 40" otomatis jadi tautan.
 * Rujukan ke bab lain ditulis lengkap: [Gambar 8](/kinerja#gambar-8).
 */
/** Angka yang dikutip kelima agenda di 4.5, sudah diformat. */
type Bukti = Record<"dampak" | "mudah" | "mitra" | "omda" | "semua" | "non" | "nonOmda" | "nonKomunitas" | "fasilitas" | "komitmen" | "partisipasi" | "sdm" | "akademik" | "realisasi" | "informasi" | "administrasi" | "mendadak" | "transisi" | "pilihan", string>;

const text = {
  title: "Refleksi Kinerja dan Arah Penguatan",
  aside: { title: "Agenda Penguatan", text: "Mencakup masalah internal, akses pendanaan, kepuasan layanan Ditmawa, rapor antarklaster, dan lima agenda 2027." },

  ringkasan: {
    title: "Refleksi & Penguatan 2026",
    text: "Pemetaan tantangan organisasi, kualitas layanan, kesenjangan dukungan, dan agenda penguatan Ormawa.",
    stats: ["Jawaban kendala memuat masalah internal", "Skor persepsi pengaruh dukungan dana", "Indeks kepuasan layanan Ditmawa"],
    left: "Di tengah tingkat realisasi program yang mencapai 92,4%, sebanyak **74,8% jawaban mengenai kendala memuat permasalahan internal organisasi**, terutama komitmen pengurus, partisipasi anggota, koordinasi, dan regenerasi SDM. Dukungan dana memperoleh skor persepsi pengaruh tertinggi (4,57), disusul kualitas dan jumlah SDM (4,44) serta koordinasi internal (4,41). Temuan ini menunjukkan bahwa penguatan kinerja membutuhkan perhatian terhadap **kapasitas internal sekaligus akses terhadap sumber daya.**",
    right: "Indeks kepuasan layanan Ditmawa mencapai **3,62 dari 5**, dengan pendampingan memperoleh penilaian tertinggi, sedangkan kecepatan respons masih memerlukan penguatan. OMDA mencatat nilai terendah pada tujuh dari delapan indikator pembanding antarklaster. Keragaman kebutuhan tersebut menjadi dasar penyusunan **lima agenda penguatan**, meliputi keberlanjutan jejaring, dukungan proporsional, transparansi pendanaan, regenerasi dan koordinasi, serta kepastian informasi dan administrasi.",
    quote: "Bagaimana penguatan kapasitas internal dan dukungan kelembagaan dapat menjawab keragaman kebutuhan Ormawa secara berkelanjutan?",
  },

  /** Keenam faktor di Gambar 24 dan 28. */
  faktor: {
    dana: "Dukungan dana", sdm: "Kualitas dan jumlah SDM", koordinasi: "Koordinasi internal",
    partisipasi: "Partisipasi mahasiswa umum", regulasi: "Regulasi dan kebijakan IPB", fakultas: "Dukungan fakultas atau departemen",
  },

  tantangan: {
    number: "4.1",
    title: "Tantangan Internal Kepengurusan dan Dinamika Antarklaster",
    headline: "Tiga dari Empat Jawaban Memuat Masalah Internal",
    /** Tema kendala, dipakai Gambar 22 dan 23. */
    names: {
      komitmen: "Komitmen dan keaktifan pengurus", partisipasi: "Partisipasi dan minat anggota", koordinasi: "Koordinasi dan komunikasi internal",
      sdm: "SDM dan regenerasi", dana: "Dana dan pendanaan", waktu: "Waktu dan beban akademik", regulasi: "Regulasi, administrasi, dan perizinan",
      mitra: "Eksternal dan mitra", dukungan: "Dukungan fakultas atau Ditmawa", fasilitas: "Fasilitas dan sarana",
    },
    figure: {
      number: "Gambar 22",
      title: "Distribusi Tema Kendala Pengelolaan Ormawa",
      note: "Porsi jawaban yang menyebut tema itu, boleh lebih dari satu",
      legend: ["Masalah internal organisasi", "Kendala lain"],
      tip: (n: number) => `${n} dari 143 jawaban`,
      source: "Sumber: LPJ Ormawa 2026 (143 jawaban)",
    },
    intro: "Meskipun tingkat realisasi program mencapai 92,4% ([Gambar 6](/kinerja#gambar-6)), Ormawa masih menghadapi berbagai tantangan pengelolaan organisasi. Dari 156 Ormawa pelapor, sebanyak **143 organisasi menyampaikan jawaban mengenai kendala**, sementara 13 lainnya tidak mengisi. Sebanyak 74,8% jawaban memuat setidaknya satu masalah internal organisasi, dengan rata-rata 3,2 tema kendala per jawaban (Panel 40).",
    panel40: {
      number: "Panel 40",
      title: "Proporsi Kendala Internal Pengelolaan Ormawa",
      internal: "jawaban menyebut masalah internal",
      counted: "Komitmen, koordinasi, atau SDM pengurus",
      parts: { internal: (n: string) => `${n} jawaban`, lain: (n: string) => `${n} lainnya` },
      tip: (internal: string, other: string) => [`${internal} jawaban menyebut masalah internal`, `${other} jawaban hanya menyebut kendala lain`],
      themes: (n: string) => `${n} tema`,
      average: "rata⁠-⁠rata per jawaban",
      note: (academic: string, empty: string) => `${academic} jawaban menyebut beban jadwal akademik. ${empty}\u00a0pelapor tidak mengisi.`,
    },
    body1: "**Komitmen dan keaktifan pengurus (51,0%)** menjadi kendala terbanyak, diikuti partisipasi dan minat anggota (48,3%), koordinasi internal (42,7%), serta SDM dan regenerasi (40,6%). Waktu dan beban akademik juga muncul pada 35,7% jawaban (Gambar 22). Kondisi ini menunjukkan pentingnya penguatan kaderisasi, pembagian kerja, serta penyelarasan agenda organisasi dengan aktivitas akademik mahasiswa.",
    stamp: {
      text: "Komitmen pengurus dan partisipasi anggota menjadi simpul utama kendala internal.",
      note: (first: string, second: string, all: string) => `Disebut ${first} dan ${second} kali dalam ${all} jawaban`,
    },
    heading1: "Tantangan Internal Berbeda Antarklaster",
    figure23: {
      number: "Gambar 23",
      title: "Tema Kendala Utama Berdasarkan Klaster Ormawa",
      note: "Tema yang paling banyak disebut di tiap klaster",
      head: "Klaster",
      lead: "Tema teratas",
      column: "Porsi jawaban yang menyebutnya",
      regulation: "Menyebut regulasi",
      /** Menyambung tema yang sama banyaknya. */
      tie: " serta ",
      tip: (n: number, of: number) => `${n} dari ${of} jawaban`,
      source: "Sumber: LPJ Ormawa 2026 (143 jawaban)",
      legend: ["Klaster dengan minimal sepuluh jawaban", "Pusat dan IOMS, jawabannya cuma 6 dan 3"],
    },
    body2: "Partisipasi anggota menjadi kendala utama Wilayah (52,2%) dan OMDA (57,1%), sementara UKM didominasi persoalan komitmen pengurus (64,7%) dan Komunitas menghadapi kendala koordinasi internal (64,7%) (Gambar 23). **Keragaman kendala antarklaster** menunjukkan pentingnya pendekatan pendampingan yang disesuaikan dengan karakteristik dan kebutuhan pengelolaan masing-masing organisasi.",
    heading2: "Dana, SDM, dan Koordinasi Dinilai Paling Berpengaruh",
    figure24: {
      number: "Gambar 24",
      title: "Persepsi Pengaruh Faktor Pendukung terhadap Kinerja Ormawa",
      note: "Skala 1 sampai 5, makin tinggi makin terasa pengaruhnya",
      colors: ["Tiga faktor teratas", "Faktor lain"],
      head: { name: "Faktor", columns: ["Skor pengaruh"], status: "Dibanding 2025" },
      legend: { from: "2025", to: "2026" },
      change: (up: boolean, n: string) => `${up ? "naik" : "turun"} ${n}`,
      tip: (from: string, to: string) => `${from} pada 2025, ${to} pada 2026`,
      source: "Sumber: LPJ Ormawa 2025 dan 2026 (156 pelapor, 149 untuk dukungan fakultas). Skor 2025 indikatif",
    },
    body3: "Di tengah keragaman kendala internal, **dukungan dana dinilai paling berpengaruh terhadap kinerja (4,57)**, diikuti kualitas dan jumlah SDM (4,44) serta koordinasi internal (4,41) (Gambar 24). Dibandingkan 2025 secara indikatif, skor pengaruh dana meningkat 0,11 poin. Temuan ini menempatkan dukungan finansial dan penguatan kapasitas internal sebagai dua aspek penting dalam pendampingan organisasi.",
  },

  pendanaan: {
    number: "4.2",
    title: "Kesenjangan Realisasi dan Akses Pendanaan",
    headline: "Dukungan Dana Berpengaruh, tetapi Aksesnya Beragam",
    intro: "Dana dan pendanaan disebut dalam **38,5% jawaban mengenai kendala** (Gambar 22) dan 40,9% saran untuk Ditmawa. Sebanyak 88,0% total pendanaan bersumber dari Non-BPPTN, dengan median proporsi 78,5% pada Ormawa yang memiliki pendanaan positif. Selain itu, **37 Ormawa tidak mencatat pendanaan BPPTN dan lima Ormawa melaporkan total dana nol** (Panel 41). Keragaman kondisi pendanaan tersebut menjadi pertimbangan dalam memahami kebutuhan dukungan finansial organisasi.",
    panel41: {
      number: "Panel 41",
      title: "Komposisi dan Cakupan Pendanaan Ormawa",
      note: "Porsi dana yang bukan dari BPPTN",
      names: ["Seluruh dana Ormawa digabung", "Ormawa yang di tengah (median)"],
      tips: ["Dari total dana semua pelapor", "Dari Ormawa yang dananya tidak nol"],
      foot: ["Ormawa tanpa dana BPPTN", "di antaranya tanpa dana sama sekali"],
    },
    heading1: "Perbedaan Pendanaan Tidak Selalu Sejalan dengan Realisasi",
    figure: {
      number: "Gambar 25",
      title: "Perbandingan Pendanaan BPPTN dan Tingkat Realisasi Antarklaster",
      note: "Porsi Ormawa di tiap klaster yang tidak mencatat dana BPPTN, dan porsi programnya yang terlaksana",
      legend: ["OMDA dan Pusat, dua ujungnya", "Klaster lain"],
      head: "Klaster",
      columns: ["Tanpa dana BPPTN", "Program terlaksana", "Belum terlaksana"],
      tip: (without: number, of: number, done: string, plan: string) => [`${without} dari ${of} Ormawa tanpa BPPTN`, `${done} dari ${plan} program terlaksana`],
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor). Pusat dan IOMS di bawah sepuluh pelapor",
    },
    body1: [
      "Seluruh OMDA pelapor tidak mencatat pendanaan BPPTN, tetapi mencapai realisasi 88,8%. Sebaliknya, seluruh Ormawa Pusat mencatat pendanaan BPPTN dengan tingkat realisasi 79,2% (Gambar 25). Perbedaan ini menunjukkan bahwa keberadaan pendanaan BPPTN tidak selalu sejalan dengan tingginya ketercapaian program.",
      "Total pendanaan berkorelasi kuat dengan jumlah program (0,68), tetapi jauh lebih lemah dengan persentase realisasi (0,13) berdasarkan analisis sementara ([Panel 29](/kinerja#panel-29)). Temuan ini menunjukkan bahwa **pendanaan lebih erat berkaitan dengan volume kegiatan daripada ketercapaian rencana**. Dukungan finansial perlu disertai penguatan perencanaan dan pengelolaan program kerja.",
    ],
  },

  layanan: {
    number: "4.3",
    title: "Kualitas Layanan dan Komunikasi Ditmawa",
    headline: "Kepuasan Layanan 3,62 dari 5",
    intro: "Indeks kepuasan terhadap layanan Ditmawa mencapai **3,62 dari 5**, dengan median 3,67 berdasarkan penilaian 156 Ormawa pelapor. Nilai tersebut turun 0,11 poin dibandingkan 2025 secara indikatif. Sebanyak 14,7% Ormawa menyatakan sangat puas dan 46,2% puas, sehingga **60,9% Ormawa memberikan penilaian positif** (Panel 42). Meskipun penilaian positif mendominasi, masih terdapat ruang peningkatan kualitas layanan.",
    panel42: {
      number: "Panel 42",
      title: "Indeks Kepuasan Layanan Ditmawa",
      note: "Skala 1 sampai 5. Skor 2025 indikatif",
      row: "Indeks kepuasan",
      group: "Ormawa menurut rata-rata skornya",
      names: { sangat: "Sangat puas", puas: "Puas", kurang: "Kurang puas" },
      center: "puas",
      sub: { sangat: "Skor 4,5 ke atas", puas: "Skor 3,5 sampai 4,5", kurang: "Skor di bawah 3,5" },
      tip: (n: number) => `${n} dari 156 Ormawa`,
    },
    heading1: "Pendampingan Positif, Respons dan Fasilitas Perlu Perhatian",
    figure: {
      number: "Gambar 26",
      title: "Distribusi Kepuasan terhadap Enam Dimensi Layanan Ditmawa",
      note: "Porsi Ormawa menurut jawabannya, lalu skor rata-ratanya dari 1 sampai 5",
      rail: "Skor",
      names: {
        pendampingan: "Pendampingan dan bimbingan", pengembangan: "Dukungan pengembangan", pembinaan: "Layanan pembinaan",
        dana: "Dana dan fasilitas", kemudahan: "Kemudahan komunikasi", respons: "Kecepatan respons",
      },
      sides: ["Kurang puas", "Netral", "Puas atau sangat puas"] as [string, string, string],
      tip: (name: string, n: number, share: string) => `${name}: ${n} Ormawa (${share})`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor)",
    },
    body1: [
      "**Pendampingan dan bimbingan memperoleh skor tertinggi (3,76)**, dengan 66,7% Ormawa menyatakan puas atau sangat puas. Dukungan pengembangan dan pembinaan masing-masing memperoleh skor 3,69, menunjukkan penilaian relatif positif terhadap layanan penguatan kapasitas organisasi (Gambar 26).",
      "**Kecepatan respons memperoleh skor terendah (3,45)**, sementara dana dan fasilitas mencatat proporsi kurang puas terbesar (13,5%) (Gambar 26). Temuan ini menempatkan peningkatan kecepatan respons dan peninjauan dukungan fasilitas sebagai prioritas penguatan layanan Ditmawa pada periode berikutnya.",
    ],
    heading2: "Ketepatan Informasi dan Administrasi Mendominasi Masukan",
    body2: "Fasilitasi Ormawa menjadi area perbaikan yang paling banyak dipilih (37,2%), diikuti pelayanan dan administrasi (28,8%), pembinaan dan pendampingan (21,2%), serta informasi dan komunikasi (20,5%) (Panel 43). Dari 115 saran dan 96 kritik substantif, **ketepatan dan kejelasan informasi menjadi tema terbanyak**, muncul pada 47,8% saran dan 50,0% kritik, disusul persoalan administrasi (43,5% dan 47,9%) (Gambar 27). Sebanyak 20 Ormawa juga menyoroti penyampaian agenda atau informasi secara mendadak.",
    panel43: {
      number: "Panel 43",
      title: "Prioritas Perbaikan Layanan Ditmawa",
      note: "Dari 156 Ormawa pelapor, boleh memilih lebih dari satu",
      names: { fasilitasi: "Fasilitasi Ormawa", administrasi: "Pelayanan dan administrasi", pembinaan: "Pembinaan dan pendampingan", informasi: "Informasi dan komunikasi" },
      tip: (n: string) => `${n} dari 156 Ormawa`,
    },
    figure27: {
      number: "Gambar 27",
      title: "Distribusi Tema Saran dan Kritik Ormawa terhadap Ditmawa",
      note: "Porsi saran dan kritik yang menyebut tema itu. Satu jawaban bisa menyebut beberapa tema",
      names: {
        informasi: "Informasi tepat waktu dan jelas", administrasi: "Administrasi, birokrasi, dan perizinan", pendanaan: "Pendanaan dan pencairan",
        respons: "Responsivitas dan komunikasi", pembinaan: "Pembinaan, pendampingan, dan pelatihan", pemerataan: "Pemerataan dan kelompok tertentu",
        fasilitas: "Fasilitas dan sarana", pelibatan: "Pelibatan dan aspirasi Ormawa", jadwal: "Jadwal dan linimasa kegiatan", apresiasi: "Apresiasi",
        eksternal: "Kerja sama dan jejaring eksternal", kelembagaan: "Sinkronisasi kelembagaan", lain: "Lainnya",
      },
      sides: ["Saran", "Kritik"] as [string, string],
      legend: ["Dua tema teratas", "Tema lain"],
      tip: (suggestions: number, critiques: number) => `${suggestions} saran dan ${critiques} kritik`,
      source: "Sumber: LPJ Ormawa 2026 (115 saran dan 96 kritik)",
    },
    heading3: "Komunikasi Berkaitan Positif dengan Kepuasan Layanan",
    body3: "Sebanyak **26,3% Ormawa pelapor memiliki frekuensi komunikasi yang rendah** dengan Ditmawa. Frekuensi komunikasi berkorelasi positif dengan indeks kepuasan sebesar 0,58 dan signifikan secara statistik (Panel 44). Meskipun tidak membuktikan hubungan sebab-akibat, temuan ini mendukung perlunya penguatan komunikasi melalui **penyampaian informasi terjadwal, kejelasan alur administrasi, dan target waktu respons layanan**.",
    panel44: {
      number: "Panel 44",
      title: "Frekuensi Komunikasi dan Korelasinya dengan Kepuasan Layanan",
      note: "Seberapa sering berkomunikasi dengan Ditmawa. Satu kotak satu Ormawa",
      names: { rendah: "Rendah", lain: "Sedang atau tinggi" },
      tip: (n: string) => `${n} dari 156 Ormawa`,
      foot: { title: "Korelasi moderat dan signifikan", note: "Yang lebih sering berkomunikasi cenderung lebih puas" },
      ends: KORELASI,
    },
  },

  kesenjangan: {
    number: "4.4",
    title: "Pemetaan Kesenjangan Dukungan Antarklaster",
    headline: "OMDA Terendah pada Tujuh dari Delapan Indikator",
    intro: "**OMDA mencatat nilai terendah pada tujuh dari delapan indikator**, meliputi pelaporan, realisasi, manfaat dan frekuensi kolaborasi, dukungan fakultas, kepuasan layanan, serta penggunaan BPPTN. Sementara itu, Wilayah mencatat proporsi Ormawa berprestasi terendah (34,2%) (Panel 45). Perbandingan pada klaster dengan minimal sepuluh pelapor ini menjadi dasar pendampingan, bukan pemeringkatan kualitas organisasi.",
    panel45: {
      number: "Panel 45",
      title: "Ringkasan Delapan Indikator Pembanding Antarklaster",
      note: "Nilai tiap klaster di delapan indikator. Angka tanpa persen itu skor 1 sampai 5",
      names: {
        cakupan: "Cakupan pelaporan LPJ", realisasi: "Realisasi program", dampak: "Manfaat kolaborasi", kolaborasi: "Kolaborasi lebih dari lima kali",
        fakultas: "Dukungan fakultas", kepuasan: "Kepuasan layanan Ditmawa", bpptn: "Memakai dana BPPTN", prestasi: "Ormawa berprestasi",
      },
      source: "Yang dibandingkan Wilayah, UKM, Komunitas, dan OMDA, klaster dengan minimal sepuluh pelapor",
    },
    heading1: "Lima dari Sembilan Skor di Bawah 4,0 Berasal dari OMDA",
    figure: {
      number: "Gambar 28",
      title: "Distribusi Skor Persepsi Faktor Pengaruh Kinerja di Bawah 4,0",
      note: "Makin panjang, makin jauh skornya di bawah 4,0 dari skala 1 sampai 5. Semua skor Wilayah 4,0 ke atas",
      /** Nama faktor di layar sempit, seperti disebut di naskahnya. \u00ad = boleh dipenggal di situ kalau tidak muat. */
      short: { dana: "Dukungan dana", sdm: "Mutu dan jumlah SDM", koordinasi: "Koordi\u00adnasi internal", partisipasi: "Partisi\u00adpasi maha\u00adsiswa", regulasi: "Regulasi IPB", fakultas: "Dukungan fakultas" },
      tip: (n: number) => `Dihitung dari ${n} pelapor`,
      source: "Sumber: LPJ Ormawa 2026 (156 pelapor). Pusat dan IOMS di bawah sepuluh pelapor",
    },
    body1: "Dari sembilan skor faktor pengaruh kinerja di bawah 4,0, **lima berasal dari OMDA**, meliputi dukungan fakultas (2,87), regulasi IPB (3,38), partisipasi mahasiswa (3,69), serta SDM dan koordinasi internal (3,94) (Gambar 28). Skor tersebut menggambarkan besarnya pengaruh yang dirasakan, bukan kualitas dukungan yang diterima.",
    stamp: {
      text: "OMDA mencatat skor terendah pada tujuh dari delapan indikator pemeringkatan.",
      note: "Menjadi dasar pendampingan, bukan ukuran kualitas organisasi",
      unit: "indikator",
    },
    heading2: "Pengalaman Layanan Berbeda Antarklaster",
    body2: "Rata-rata tujuh aspek layanan Ditmawa mencapai 3,56. OMDA mencatat rata-rata 2,88, sementara Pusat mencapai 4,00 berdasarkan enam pelapor (Panel 46). Aspek komunikasi memperoleh skor antara 3,19 hingga 3,53. **Perbedaan penilaian ini memberikan dasar bagi penguatan layanan yang lebih sesuai dengan kebutuhan masing-masing klaster.**",
    panel46: {
      number: "Panel 46",
      title: "Perbandingan Rata-\u2060Rata Tujuh Aspek Layanan Ditmawa",
      note: "Skala 1 sampai 5. Ditambah frekuensi komunikasi, jadi berbeda dari indeks enam dimensi",
      /** Di bawah ketiga angkanya. */
      all: "Semua Ormawa",
      few: (cluster: string, n: number) => `${cluster}, cuma ${n}\u00a0pelapor`,
      group: "Aspek komunikasi",
      names: KOMUNIKASI,
    },
    heading3: "Kesenjangan Dukungan Tidak Menghapus Potensi Jangkauan",
    body3: "Meskipun mencatat nilai terendah pada sejumlah indikator, **OMDA memiliki rasio partisipasi tertinggi sebesar 186 peserta per program** ([Gambar 8](/kinerja#gambar-8)). Potensi tersebut membuka ruang pengembangan melalui fasilitasi jejaring, pendanaan, dan dukungan kelembagaan. Namun, cakupan pelaporan OMDA sebesar 47,1% ([Gambar 5](/lanskap#gambar-5)) tetap perlu diperhatikan dalam menarik kesimpulan.",
  },

  agenda: {
    number: "4.5",
    title: "Agenda Penguatan dan Tindak Lanjut",
    headline: "Lima Agenda Penguatan untuk Melanjutkan Capaian",
    intro: [
      "Temuan Bab I hingga Bab IV menunjukkan bahwa peningkatan jumlah organisasi dan realisasi kegiatan perlu disertai **penguatan kapasitas internal, pendanaan, jejaring, serta kualitas layanan**.",
      "Lima agenda penguatan dirumuskan berdasarkan temuan evaluasi sebagai usulan tindak lanjut lintas pemangku kepentingan, dengan indikator awal yang dapat dikembangkan untuk evaluasi berikutnya.",
    ],
    headings: [
      "Jejaring Berkelanjutan dan Dukungan yang Proporsional",
      "Transparansi Pendanaan, Regenerasi dan Koordinasi",
      "Informasi dan Administrasi yang Lebih Terprediksi",
    ],
    /** Label keterangan di bawah tiap usulan. */
    labels: { why: "Temuan", watch: "Indikator" },
    /** who = pihak terkait, act = usulannya, why = temuan yang melatarinya, watch = yang dipantau. */
    items: {
      jejaring: {
        title: "Jejaring Berkelanjutan",
        who: "Untuk Ditmawa, mitra, alumni, dan Ormawa",
        act: "Bangun basis data mitra dan alumni serta fasilitasi kerja sama berulang.",
        why: (n: Bukti) => `Mitra swasta dinilai paling berdampak oleh **${n.dampak}** Ormawa, tetapi hanya **${n.mudah}** menilainya paling mudah diajak. Kendala mitra muncul di **${n.mitra}** jawaban.`,
        watch: () => "Jumlah kerja sama berulang, yang butuh isian baru di formulir",
      },
      dukungan: {
        title: "Dukungan Proporsional",
        who: "Untuk Ditmawa, fakultas, dan Ormawa",
        act: "Sesuaikan skema dukungan bagi OMDA dan Ormawa non-BPPTN, termasuk narahubung fakultas.",
        why: (n: Bukti) => `**Seluruh OMDA** pelapor tidak mencatat dana BPPTN. Skor layanannya **${n.omda}**, di bawah rata⁠-⁠rata semua Ormawa **${n.semua}**. Transisi struktur disebut di **${n.transisi} jawaban**.`,
        watch: () => "Kepuasan layanan OMDA dan porsi Ormawa yang memakai BPPTN",
      },
      dana: {
        title: "Transparansi Pendanaan",
        who: "Untuk Ditmawa dan fakultas",
        act: "Publikasikan kriteria dan alokasi BPPTN, dan buka hibah kompetitif bagi Ormawa non-BPPTN (OMDA dan Komunitas).",
        why: (n: Bukti) => `**${n.non}** dana Ormawa bukan dari BPPTN. Porsinya **${n.nonOmda}** di OMDA dan **${n.nonKomunitas}** di Komunitas.`,
        watch: (n: Bukti) => `Skor layanan dana dan fasilitas, kini **${n.fasilitas}** dari 5`,
      },
      regenerasi: {
        title: "Regenerasi dan Koordinasi",
        who: "Untuk Ormawa dan fakultas",
        act: "Kaderisasi berjenjang, pembagian kerja, evaluasi kegiatan, dan penyesuaian kalender akademik.",
        why: (n: Bukti) => `Jawaban soal kendala menyebut komitmen pengurus (**${n.komitmen}**), partisipasi anggota (**${n.partisipasi}**), SDM dan regenerasi (**${n.sdm}**), serta beban akademik (**${n.akademik}**).`,
        watch: (n: Bukti) => `Tema kendala dan realisasi program, kini **${n.realisasi}**`,
      },
      informasi: {
        title: "",
        who: "Untuk Ditmawa",
        act: "Kalender satu periode, kanal informasi terpusat, prosedur izin dan pencairan, serta target waktu layanan.",
        why: (n: Bukti) => `Kritik Ormawa menyoroti informasi (**${n.informasi}**) dan administrasi (**${n.administrasi}**). **${n.mendadak} Ormawa** menyebut agenda yang mendadak, dan **${n.pilihan}** memilih administrasi untuk diperbaiki.`,
        watch: () => "Skor layanan komunikasi",
      },
    },
    score: {
      title: "Skor layanan komunikasi Ditmawa",
      note: "Skala 1 sampai 5",
      names: KOMUNIKASI,
    },
    heading4: "Menyempurnakan Instrumen Pelaporan 2027",
    body4: "Penyempurnaan instrumen pelaporan 2027 perlu diarahkan pada **penyeragaman definisi indikator, metode pengukuran, dan kelengkapan dokumentasi kegiatan**. Prioritasnya mencakup pencatatan peserta, metrik media sosial, kerja sama berulang, sumber pendanaan, serta kategori prestasi. Standardisasi ini diharapkan dapat meningkatkan konsistensi data antarorganisasi dan antartahun, sekaligus memperkuat dasar evaluasi dan kebijakan pendampingan Ormawa.",
    focus: {
      title: "6 Fokus Standardisasi 2027",
      items: [
        "Definisi peserta terdaftar dan hadir, beserta periode ukurnya",
        "Indikator media sosial dan tingkat interaksi, yang baru valid di 83 dari 156 Ormawa",
        "Pencatatan kerja sama berulang dan sumber sponsor",
        "Kategori prestasi tingkat kampus, satuan, dan ajang",
        "Kelengkapan bukti dan dokumentasi LPK",
        "Usulan penilaian risiko dan matriks prioritas Ditmawa",
      ],
    },
  },

  closer: {
    title: "Prestasi dan Praktik Baik Ormawa",
    text: "Di tengah berbagai tantangan pengelolaan dan kebutuhan penguatan, Ormawa tetap menghasilkan prestasi serta praktik baik yang dapat menjadi referensi pengembangan organisasi. Bab V menyoroti capaian tersebut sebagai bentuk apresiasi sekaligus ruang pembelajaran antarklaster.",
    next: "Bab V",
  },
};

export type Text = typeof text;
export default text;
