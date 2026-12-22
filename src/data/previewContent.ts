export interface DocSection {
  num: string;
  heading: string;
  subtitle?: string;
  paragraphs?: string[];
  highlightQuote?: { label?: string; title: string; sub?: string };
  bullets?: { label: string; text: string }[];
  closingBanner?: { sub: string; main: string };
}

export interface RichDocPreview {
  eyebrow: string;
  title: string;
  subtitle: string;
  metaRows: [string, string][];
  sections: DocSection[];
}

export const RICH_DOC_PREVIEWS: Record<string, RichDocPreview> = {
  '/docs/Naskah RISE DREAM 3.docx': {
    eyebrow: 'KAMPANYE RISE DREAM • MUDA MOVEMENT',
    title: 'NASKAH RISE DREAM 3',
    subtitle: 'Naskah Video Seri ke-3 — Ajakan Kolaborasi & Ikut Ambil Bagian',
    metaRows: [
      ['Judul Dokumen', 'Naskah RISE DREAM 3'],
      ['Seri Video', 'RISE DREAM — Video 3 (Penutup / Ajakan Aksi)'],
      ['Penyelenggara', 'Muda Movement (@mudamovement)'],
      ['Kontak Resmi', 'Instagram @mudamovement | 08156002626'],
      ['Estimasi Durasi VO', '± 60–75 detik (tempo hangat, reflektif, dan mengajak)'],
    ],
    sections: [
      {
        num: '01',
        heading: 'OPENING',
        subtitle: 'Recap Video 1 & 2 serta Hook',
        paragraphs: [
          'Di video pertama, kita lihat bahwa garis start setiap mimpi itu berbeda-beda.',
          'Di video kedua, kita lihat bahwa garis itu bisa dikejar.',
          'Tapi satu hal yang belum kita bahas...',
        ],
      },
      {
        num: '02',
        heading: 'TRANSISI & PERTANYAAN INTI',
        subtitle: 'Mengajak Penonton Masuk ke Cerita',
        paragraphs: [
          'Jadi, siapa yang akan menemani mereka berjalan?',
          'Ya benar. Jawabannya yaitu kamu.',
          'Kamu nggak harus jadi orang besar buat ikut ambil bagian.',
        ],
      },
      {
        num: '03',
        heading: 'ISI NASKAH',
        subtitle: 'Empat Cara Ikut Ambil Bagian',
        bullets: [
          {
            label: 'A. UNTUK INDIVIDU (BEASISWA & MENTORING)',
            text: 'Kalau kamu individu, kamu bisa mendukung pendidikan mereka lewat RISE Scholarship. Atau berbagi ilmu dan pengalaman, jadi mentor yang menemani mereka bertumbuh.',
          },
          {
            label: 'B. UNTUK KOMUNITAS (KOLABORASI & JEJARING)',
            text: 'Kalau kamu bagian dari komunitas, kita bisa berkolaborasi, saling menghubungkan peluang, informasi, dan jejaring.',
          },
          {
            label: 'C. UNTUK PERUSAHAAN ATAU LEMBAGA (KEMITRAAN)',
            text: 'Kalau kamu dari perusahaan atau lembaga, mari jadi mitra, agar lebih banyak anak muda bisa terjangkau.',
          },
          {
            label: 'D. UNTUK SEMUA PENONTON (SEBARKAN CERITA)',
            text: 'Dan kalau kamu cuma bisa membagikan video ini... itu juga berarti. Karena satu cerita yang sampai ke orang yang tepat, bisa mengubah satu masa depan.',
          },
        ],
      },
      {
        num: '04',
        heading: 'PESAN KUNCI',
        subtitle: 'Inti Emosional / Punchline',
        highlightQuote: {
          title: 'Karena mimpi mereka nggak butuh dikasihani. Mereka butuh ditemani.',
        },
      },
      {
        num: '05',
        heading: 'CALL TO ACTION (CTA)',
        subtitle: 'Ajakan & Informasi Kontak',
        paragraphs: [
          'Mulai hari ini, ikut ambil bagian.',
          'Kunjungi instagram @mudamovement, atau hubungi kami di 08156002626.',
        ],
      },
      {
        num: '06',
        heading: 'CLOSING & TAGLINE',
        subtitle: 'Penutup Kampanye RISE DREAM',
        closingBanner: {
          sub: "Be part of someone's dream.",
          main: 'RISE DREAM. Tuliskan mimpimu, mulailah langkahmu.',
        },
      },
    ],
  },

  '/docs/Penjelasan Konten RISE DREAM.docx': {
    eyebrow: 'RISE DREAM — CONTENT STRATEGY',
    title: 'PENJELASAN KONTEN RISE DREAM',
    subtitle: '3 ACTS OF CHANGE',
    metaRows: [
      ['Judul Dokumen', 'Penjelasan Konten RISE DREAM'],
      ['Konsep Kampanye', '3 Acts of Change (The Problem • The Solution • The Movement)'],
      ['Gagasan Utama', 'Every Dream Deserves a Chance — Setiap mimpi berhak mendapatkan kesempatan'],
      ['Format Video', '3 Video Vertikal 9:16 | 45–60 detik | Cinematic Documentary'],
      ['Kanal & Jadwal', 'Instagram (Reels, Feed, Story, Collab Post) & WhatsApp — Hari ke-1, ke-3, dan ke-5'],
    ],
    sections: [
      {
        num: '01',
        heading: 'PROFIL PROGRAM & GAGASAN UTAMA',
        subtitle: 'Latar Belakang dan Pesan Inti',
        paragraphs: [
          'RISE DREAM merupakan program pengembangan diri dan dukungan pendidikan bagi pelajar yatim piatu dan dhuafa, khususnya siswa kelas dua belas SMA atau sederajat.',
          'Untuk memperkenalkan program ini, strategi komunikasi yang digunakan mengusung satu gagasan utama:',
        ],
        highlightQuote: {
          label: 'GAGASAN UTAMA (BIG IDEA)',
          title: 'Every Dream Deserves a Chance.',
          sub: 'Setiap mimpi berhak mendapatkan kesempatan.',
        },
      },
      {
        num: '02',
        heading: 'STRUKTUR KAMPANYE: 3 ACTS OF CHANGE',
        subtitle: 'Alur Cerita Tiga Babak',
        bullets: [
          {
            label: 'Act One. The Problem.',
            text: 'Babak pertama membangun kesadaran bahwa setiap anak muda memiliki mimpi, tetapi tidak memiliki kesempatan yang sama. Hambatan seperti biaya, keterbatasan informasi, fasilitas belajar, dan minimnya pendampingan menjadi fokus cerita.',
          },
          {
            label: 'Act Two. The Solution.',
            text: 'Babak kedua memperkenalkan RISE DREAM sebagai solusi. Melalui RISE Dream Up, peserta mengenali potensi dan memetakan cita-cita. Habit Builder membantu membangun kebiasaan positif. RISE Scholarship menyediakan dukungan pendidikan berdasarkan kebutuhan dan kriteria, sementara Komunitas RISE School menghadirkan jejaring pendampingan.',
          },
          {
            label: 'Act Three. The Movement.',
            text: 'Babak ketiga mengajak individu, komunitas, institusi pendidikan, dan perusahaan untuk terlibat melalui mentoring, berbagi keahlian, membuka akses informasi, serta kolaborasi pendidikan.',
          },
        ],
      },
      {
        num: '03',
        heading: 'KONSEP PRODUKSI & VISUAL',
        subtitle: 'Format Video dan Benang Merah Visual',
        bullets: [
          {
            label: 'Spesifikasi Produksi',
            text: 'Ketiga video diproduksi dengan durasi empat puluh lima hingga enam puluh detik, format vertikal sembilan banding enam belas, menggunakan pendekatan cinematic documentary.',
          },
          {
            label: 'Simbol & Benang Merah Visual',
            text: 'Kesinambungan visual dibangun melalui Buku Ruang Mimpi: awalnya kosong, kemudian terisi tujuan, hingga menjadi simbol perjalanan yang didukung bersama.',
          },
        ],
      },
      {
        num: '04',
        heading: 'STRATEGI DISTRIBUSI',
        subtitle: 'Tahapan Rilis dan Kanal Publikasi',
        paragraphs: [
          'Distribusi dilakukan bertahap pada hari pertama, ketiga, dan kelima melalui Instagram Reels, Feed, Story, Collab Post, dan WhatsApp, dilengkapi konten pendukung.',
        ],
      },
      {
        num: '05',
        heading: 'PENGUKURAN KEBERHASILAN',
        subtitle: 'Tahapan Evaluasi dan Indikator Kinerja',
        paragraphs: [
          'Keberhasilan diukur melalui tiga tahap: awareness, understanding, dan engagement. Indikatornya mencakup jangkauan, penayangan, interaksi, penyimpanan, hingga pertanyaan dan peluang kolaborasi.',
        ],
      },
      {
        num: '06',
        heading: 'ETIKA PRODUKSI & AKURASI',
        subtitle: 'Perlindungan Martabat, Privasi, dan Transparansi',
        paragraphs: [
          'Dalam produksi, martabat dan privasi peserta harus dijaga, serta setiap bentuk dukungan pendidikan disampaikan secara akurat.',
        ],
      },
      {
        num: '07',
        heading: 'PENUTUP & TAGLINE',
        subtitle: 'Tujuan Akhir Strategi Komunikasi',
        paragraphs: [
          'Pada akhirnya, strategi ini bukan sekadar memperkenalkan RISE DREAM, tetapi membangun pemahaman, kepercayaan, dan menggerakkan partisipasi.',
        ],
        closingBanner: {
          sub: "Be Part of Someone's Dream.",
          main: 'Mari tumbuh bersama RISE DREAM.',
        },
      },
    ],
  },

  '/docs/Ide_Strategi_Learning_Camp_MAI15.docx': {
    eyebrow: 'LEARNING CAMP MAI 15 • KOLABORASI MAI INSTITUTE',
    title: 'Ide dan Strategi Meningkatkan Pendaftar Learning Camp MAI 15',
    subtitle: 'Usulan Strategi Konversi & Jangkauan — Pelaksana: Muda Movement',
    metaRows: [
      ['Penyelenggara', 'Mandiri Amal Insani (@mai_institute & @mai_foundation)'],
      ['Pelaksana Program', 'Muda Movement (Kolaborasi dengan MAI Institute)'],
      ['Bentuk Program', 'Bimbel UTBK gratis 3 bulan online (tutor akademik + mentor karakter)'],
      ['Sasaran', 'Siswa kelas XII SMA/SMK/sederajat & alumni gap year maks. 2 tahun'],
      ['Link Pendaftaran', 'learningcampmai.com | Batas: 15 Desember 2026'],
    ],
    sections: [
      {
        num: '01',
        heading: 'DIAGNOSIS KONDISI & PRIORITAS',
        subtitle: 'Celah Konversi & Jangkauan SMK',
        paragraphs: [
          'Dari sekitar 2.000 pendaftar awal, baru sekitar 100–200 yang mengirimkan berkas lengkap (drop-off ±90%). Memperbaiki celah konversi menjadi prioritas pertama, disusul perluasan jangkauan ke pelajar SMK.',
        ],
      },
      {
        num: '02',
        heading: '9 IDE & CARA PENERAPAN',
        subtitle: 'Diurutkan dari dampak tercepat',
        bullets: [
          { label: '1. Audit Alur Pendaftaran', text: 'Uji coba pendaftaran langsung lewat HP untuk mencatat titik hambatan upload berkas dan mengusulkan penyederhanaan.' },
          { label: '2. Broadcast WhatsApp Berseri (4 Tahap)', text: 'Pengingat ramah pada 1 Des, 8 Des, 12 Des (H-3), dan 14 Des (H-1) disertai panduan berkas.' },
          { label: '3. Panduan Berkas Visual & Video 60 Detik', text: 'Infografis checklist 1 halaman & tutorial singkat cara upload berkas.' },
          { label: '4. Klinik Berkas', text: 'Sesi tanya jawab singkat via Zoom atau Live milik MAI untuk membantu kendala berkas.' },
          { label: '5. Konten Khusus SMK', text: 'Carousel "SMK juga boleh daftar", FAQ "Beneran gratis?", dan cuplikan Leadership Camp semi militer.' },
          { label: '6. Kit Sekolah, Testimoni Alumni, Challenge Story & Duta Sekolah', text: 'Paket poster & teks broadcast untuk guru BK/wali kelas XII serta video testimoni 30–60 detik alumni.' },
        ],
      },
      {
        num: '03',
        heading: 'JADWAL EKSEKUSI',
        subtitle: '30 November – 15 Desember 2026',
        bullets: [
          { label: '30 Nov – 4 Des', text: 'Audit alur pendaftaran, susun template broadcast, desain panduan berkas & kit sekolah.' },
          { label: '7 – 11 Des', text: 'Broadcast WA berjalan, sebar kit sekolah, serahkan materi konten SMK ke MAI, Klinik Berkas.' },
          { label: '12 – 15 Des', text: 'Dorongan akhir intensif, testimoni alumni, pemantauan pendaftar hingga penutupan.' },
        ],
      },
    ],
  },

  '/docs/Strategi_Konten_Learning_Camp_MAI_15.docx': {
    eyebrow: 'LEARNING CAMP MAI 15 • KOLABORASI MAI INSTITUTE',
    title: 'STRATEGI KONTEN LEARNING CAMP MAI 15',
    subtitle: 'Pendekatan komunikasi 4 tahap untuk membangun kepercayaan & mendorong pendaftaran',
    metaRows: [
      ['Program', 'Learning Camp MAI 15 (Kolaborasi dengan MAI Institute)'],
      ['Kerangka Funnel', '01 Building Trust • 02 Conversion • 03 Problem Solving • 04 Supporting'],
      ['Pola Analisis', 'Problem → Insight → Content Solution → Expected Impact'],
    ],
    sections: [
      {
        num: '01',
        heading: 'KERANGKA 4 KONTEN UTAMA',
        subtitle: 'Setiap konten menjalankan peran berbeda dalam perjalanan calon peserta',
        bullets: [
          { label: 'Konten 1 — Building Trust (Cerita Raka)', text: 'Memperkenalkan Learning Camp lewat cerita relatable pelajar yang bingung mencari bimbel terjangkau, menonjolkan seluruh benefit tanpa terasa seperti iklan keras.' },
          { label: 'Konten 2 — Conversion & Urgency (Time Loop Hari ke-47)', text: 'Menggunakan dorongan psikologis, social proof jumlah pendaftar, dan tenggat 15 Desember agar audiens tidak menunda mendaftar.' },
          { label: 'Konten 3 — Problem Solving (Ini Aku, Tiga Bulan Lagi)', text: 'Menghilangkan persepsi rumitnya pengumpulan berkas lewat langkah terstruktur dan memperlihatkan perubahan nyata dalam 3 bulan.' },
          { label: 'Konten 4 — Supporting Content (Umur 45 Baru Daftar Kuliah)', text: 'Memperkuat keyakinan calon peserta mengenai nilai pendidikan tinggi sebagai alat membuka cara berpikir dan peluang baru.' },
        ],
      },
      {
        num: '02',
        heading: 'PENUTUP STRATEGI',
        subtitle: 'Satu Tujuan: Meningkatkan Konversi Pendaftaran',
        closingBanner: {
          sub: 'Kolaborasi Muda Movement × MAI Institute',
          main: 'Membangun kepercayaan, mendorong keputusan, menghilangkan hambatan, dan memperkuat keyakinan kuliah.',
        },
      },
    ],
  },
};
