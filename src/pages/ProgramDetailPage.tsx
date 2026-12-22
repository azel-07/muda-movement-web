import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  HeartHandshake,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { CONTACT, KEPALIN_BANDUNG_DATA, RISE_DREAM_PARTICIPATION_WAYS, RISE_DREAM_SYNCED_TRACKS } from '../data/mudaData';
import { SyncedAudioCard } from '../components/SyncedAudioCard';
import { DocumentPreviewModal, type PreviewTarget } from '../components/DocumentPreviewModal';

export function ProgramDetailPage() {
  const { slug } = useParams();
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);

  if (slug === 'kepalin') {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link
          to="/program"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#01ABEF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar Program
        </Link>

        {/* Hero */}
        <section className="muda-card mt-5 overflow-hidden rounded-[28px] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <HeartHandshake className="h-3.5 w-3.5" />
                Program Aktif · Kolaborasi Muda Movement × Rumah Zakat
              </span>
              <h1 className="font-serif-display mt-3 text-4xl text-[#091540] sm:text-5xl">
                KEPALIN — Kebaikan Punya Banyak Cara
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#01ABEF]">
                Kepalkan Kebaikan, Bagikan Keberkahan · Campaign: &ldquo;Berbuat Baik Itu Mudah&rdquo;
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                KEPALIN merupakan gerakan sosial yang diinisiasi oleh Muda Movement sebagai wadah
                kolaborasi dan penyaluran kebaikan untuk membuka akses serta kesempatan pendidikan
                bagi masyarakat dan mahasiswa yang menghadapi keterbatasan—dimulai dari aksi Jumat
                Berkah berbagi 200 porsi nasi kepal bergizi (Rp12.000/porsi) hingga penguatan ruang
                belajar di Kota Bandung.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-muda-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ikut Berkontribusi / Donasi
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewTarget({
                      title: 'Profil Program KEPALIN — Revisi',
                      href: '/docs/Profil Program KEPALIN - Revisi.pdf',
                      kind: 'pdf',
                    })
                  }
                  className="btn-muda-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <Eye className="h-4 w-4" />
                  Live Preview Profil Program
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <img
                src="/assets/feeds/berbuat-baik/1.png"
                alt="Berbuat Baik Itu Mudah KEPALIN"
                className="w-full rounded-2xl border border-slate-200 object-cover"
              />
              <img
                src="/assets/feeds/single/singkatan-kepalin.jpg"
                alt="Singkatan KEPALIN"
                className="w-full rounded-2xl border border-slate-200 object-cover"
              />
            </div>
          </div>
        </section>

        {/* Urgensi Pendidikan Kota Bandung */}
        <section className="mt-14">
          <h2 className="font-serif-display text-3xl text-[#091540]">
            Urgensi Pendidikan di Kota Bandung
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Repositioning KEPALIN berangkat dari data nyata pendidikan Kota Bandung untuk melengkapi
            program pemerintah (seperti Program RMP 2025 yang menjangkau 22.924 siswa dengan
            anggaran &gt;Rp38 miliar) tanpa tumpang tindih.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KEPALIN_BANDUNG_DATA.map((d) => (
              <div key={d.title} className="muda-card rounded-2xl p-5">
                <p className="font-serif-display text-3xl text-[#01ABEF]">{d.metric}</p>
                <h3 className="mt-2 text-sm font-bold text-slate-900">{d.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{d.note}</p>
                <p className="mt-3 text-[11px] font-medium text-slate-400">Sumber: {d.source}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 Fokus Gerakan & 4 Model Penyaluran */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="muda-card rounded-3xl p-7">
            <h2 className="font-serif-display text-2xl text-[#091540]">5 Fokus Gerakan KEPALIN</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                ['Perlengkapan & Kebutuhan Belajar', 'Buku, alat tulis, tas, dan perangkat belajar.'],
                ['Ruang & Fasilitas Belajar', 'Penguatan ruang belajar, taman bacaan, dan komunitas belajar.'],
                ['Dukungan Tenaga Pengajar', 'Kontribusi profesional, akademisi, dan relawan pendamping.'],
                ['Dukungan Biaya Pendidikan', 'Bantuan biaya sekolah, administrasi, dan transportasi.'],
                ['Kebutuhan Penunjang Pendidikan', 'Dukungan pangan bergizi (nasi kepal) & kesehatan dasar.'],
              ].map(([title, desc]) => (
                <li key={title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05CB8F]" />
                  <div>
                    <strong className="text-slate-900">{title}:</strong> {desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="muda-card rounded-3xl p-7">
            <h2 className="font-serif-display text-2xl text-[#091540]">4 Jalur Kontribusi</h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ['Sedekah & Donasi Dana', 'Mulai Rp12.000 per porsi nasi kepal atau dukungan pendidikan.'],
                ['Donasi Barang Belajar', 'Buku bacaan, alat tulis, dan perlengkapan sekolah/kuliah.'],
                ['Keahlian & Tenaga', 'Terlibat sebagai relawan distribusi, pengajar, atau mentor.'],
                ['Fasilitas & Sumber Daya', 'Kolaborasi ruang belajar, CSR korporasi, & jejaring kampus.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4">
                  <p className="text-sm font-bold text-[#091540]">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DocumentPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
      </div>
    );
  }

  if (slug === 'learning-camp') {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link
          to="/program"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#01ABEF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar Program
        </Link>

        {/* Hero */}
        <section className="muda-card mt-5 overflow-hidden rounded-[28px] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                  <Sparkles className="h-3.5 w-3.5 text-[#01ABEF]" />
                  Kolaborasi dengan MAI Institute
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Pelaksana Program: Muda Movement
                </span>
              </div>

              <h1 className="font-serif-display mt-3 text-4xl text-[#091540] sm:text-5xl">
                Learning Camp MAI 15
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-[#01ABEF]">
                Program Kolaborasi Muda Movement bersama MAI Institute (Mandiri Amal Insani)
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Beasiswa bimbingan belajar persiapan UTBK-SNBT gratis selama 3 bulan secara online
                bagi siswa kelas XII SMA/SMK/sederajat dan alumni (<em>gap year</em> maksimal 2
                tahun). Diselenggarakan oleh <strong>MAI Institute (@mai_institute)</strong> dan{' '}
                <strong>MAI Foundation</strong> dengan <strong>Muda Movement</strong> sebagai
                mitra pelaksana program.
              </p>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F7F9FB] p-3.5">
                <img
                  src="/assets/brand/mai-logo.png"
                  alt="Logo MAI Institute"
                  className="h-10 w-auto rounded-lg bg-white p-1 object-contain"
                />
                <div className="text-xs text-slate-600">
                  <strong className="text-slate-900">Penyelenggara Resmi:</strong> Mandiri Amal
                  Insani (<span className="font-semibold text-[#01ABEF]">@mai_institute</span>).
                  Seluruh pendaftaran resmi dilakukan melalui{' '}
                  <strong className="text-slate-900">learningcampmai.com</strong>.
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://learningcampmai.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-muda-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  Kunjungi learningcampmai.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewTarget({
                      title: 'Strategi Konten Learning Camp MAI 15',
                      href: '/docs/Strategi_Konten_Learning_Camp_MAI_15.docx',
                      kind: 'docx',
                    })
                  }
                  className="btn-muda-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <Eye className="h-4 w-4" />
                  Live Preview Dokumen Strategi
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <img
                src="/assets/videos/out_stills_k1-s3-poster.png"
                alt="Animasi Cerita Raka Learning Camp MAI 15"
                className="w-full rounded-2xl border border-slate-200 object-cover"
              />
              <img
                src="/assets/videos/out_stills_k3_element-0300.png"
                alt="Animasi Konten 3 Learning Camp MAI 15"
                className="w-full rounded-2xl border border-slate-200 object-cover"
              />
            </div>
          </div>
        </section>

        {/* Benefits & Eligibility */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="muda-card rounded-3xl p-7">
            <h2 className="font-serif-display text-2xl text-[#091540]">Benefit Peserta</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                'Bimbel persiapan UTBK-SNBT 100% GRATIS selama 3 bulan secara online.',
                'Didampingi tutor akademik (materi UTBK) & mentor pembinaan karakter dan spiritual.',
                'Pulsa dan kuota internet gratis selama kegiatan berlangsung.',
                'Biaya pendaftaran SNBT ditanggung (*syarat & ketentuan berlaku).',
                'Peluang Beasiswa Bintang Mandiri: total uang masuk kuliah Rp50 juta untuk 50 peserta terbaik (*S&K berlaku).',
                'Kesempatan terpilih menjadi 175 peserta Leadership Camp offline semi militer.',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05CB8F]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="muda-card rounded-3xl p-7">
            <h2 className="font-serif-display text-2xl text-[#091540]">
              Strategi Komunikasi 4 Tahap (Serial Raka)
            </h2>
            <div className="mt-5 space-y-3">
              {[
                ['01 · Building Trust', 'Cerita Raka: Hampir Nyerah Cari Bimbel — pendekatan storytelling yang relatable.'],
                ['02 · Conversion & Urgency', 'Time Loop Hari ke-47 — mematahkan kebiasaan menunda pendaftaran.'],
                ['03 · Problem Solving', 'Ini Aku, Tiga Bulan Lagi — memperjelas seluruh manfaat & kemudahan daftar.'],
                ['04 · Supporting Content', 'Umur 45 Baru Daftar Kuliah — membangun keyakinan pentingnya kuliah.'],
              ].map(([stage, desc]) => (
                <div key={stage} className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4">
                  <p className="text-xs font-bold text-[#01ABEF]">{stage}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DocumentPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
      </div>
    );
  }

  // Default: RISE DREAM (Coming Soon)
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <Link
        to="/program"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#01ABEF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Program
      </Link>

      {/* Hero with clear Coming Soon status */}
      <section className="muda-card mt-5 overflow-hidden rounded-[28px] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-900">
              <Clock className="h-3.5 w-3.5" />
              COMING SOON · SEGERA DILUNCURKAN
            </span>
            <h1 className="font-serif-display mt-3 text-4xl text-[#091540] sm:text-5xl">
              RISE DREAM
            </h1>
            <p className="mt-1.5 text-sm font-semibold text-[#01ABEF]">
              Every Dream Deserves a Chance — Setiap Mimpi Berhak Mendapatkan Kesempatan
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              RISE DREAM adalah program pengembangan diri, pemetaan cita-cita, dan dukungan
              pendidikan yang sedang disiapkan oleh Muda Movement bagi pelajar yatim piatu dan/atau
              dhuafa (terutama siswa SMA/SMK sederajat) agar memiliki arah, akses informasi,
              kebiasaan positif, dan jejaring dukungan untuk melangkah menuju masa depan.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-muda-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4" />
                Daftar Minat / Kolaborasi Peluncuran
              </a>
              <button
                type="button"
                onClick={() =>
                  setPreviewTarget({
                    title: 'RISE DREAM — Content Strategy (3 Acts of Change)',
                    href: '/docs/RISEDREAM - Content Strategy.pdf',
                    kind: 'pdf',
                  })
                }
                className="btn-muda-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Eye className="h-4 w-4" />
                Live Preview Content Strategy
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-[#F7F9FB] p-4 lg:col-span-5">
            <img
              src="/assets/videos/out_muda-full-check_element-0900.png"
              alt="Preview RISE DREAM 8-Bit Isometrik"
              className="max-h-80 w-auto rounded-xl border border-slate-200 object-contain shadow-xs"
            />
            <p className="text-center text-xs font-medium text-slate-500">
              Preview visual kampanye RISE DREAM 8-Bit Isometrik (Coming Soon)
            </p>
          </div>
        </div>
      </section>

      {/* 3 Acts of Change */}
      <section className="mt-14">
        <h2 className="font-serif-display text-3xl text-[#091540]">
          Kerangka Kampanye: 3 Acts of Change
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              act: 'ACT 01 · THE PROBLEM',
              title: 'The Same Dream, Different Starting Point',
              msg: 'Not every dream has the same opportunity.',
              desc: 'Membangun kesadaran bahwa setiap anak muda punya mimpi, tetapi tidak semua memulai dari akses, informasi, dan pendampingan yang setara.',
            },
            {
              act: 'ACT 02 · THE SOLUTION',
              title: 'From Dream to Direction',
              msg: 'Dreams need direction, support, and opportunity.',
              desc: 'Memperkenalkan RISE DREAM melalui Buku Ruang Mimpi (Dream Mapping Canvas), Habit Tracker, RISE Scholarship, dan jejaring mentor.',
            },
            {
              act: 'ACT 03 · THE MOVEMENT',
              title: "Be Part of Someone's Dream",
              msg: 'Everyone has a role to play.',
              desc: 'Mengajak individu, komunitas, sekolah, dan perusahaan untuk membuka akses belajar, berbagi ilmu, dan menjadi bagian dari perjalanan mimpi mereka.',
            },
          ].map((a) => (
            <div key={a.act} className="muda-card rounded-2xl p-6">
              <span className="text-[11px] font-bold tracking-wide text-[#01ABEF]">{a.act}</span>
              <h3 className="mt-2 text-lg font-bold text-[#091540]">{a.title}</h3>
              <p className="mt-1 text-xs font-semibold italic text-amber-700">&ldquo;{a.msg}&rdquo;</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Program Elements */}
      <section className="mt-14">
        <div className="muda-card rounded-3xl p-7">
          <div className="flex items-center gap-2 text-[#091540]">
            <BookOpen className="h-5 w-5 text-[#01ABEF]" />
            <h2 className="font-serif-display text-2xl">5 Elemen Program RISE DREAM</h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['RISE Dream Up', 'Workshop kelas inspirasi & pengenalan potensi diri di sekolah.'],
              ['Buku Ruang Mimpi', 'Dream Mapping Canvas untuk menuliskan cita-cita & langkah realistis.'],
              ['RISE Habit Builder', 'Habit Tracker untuk membangun 2–3 kebiasaan positif harian.'],
              ['RISE Scholarship', 'Dukungan pendidikan berbasis asesmen kebutuhan & verifikasi.'],
              ['Komunitas RISE School', 'Grup pendampingan pasca-workshop agar semangat tetap terjaga.'],
            ].map(([name, desc]) => (
              <div key={name} className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4">
                <p className="text-sm font-bold text-[#091540]">{name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pesan Kunci & 4 Cara Ikut Ambil Bagian (dari Naskah RISE DREAM 3) */}
      <section className="mt-14">
        <div className="rounded-[28px] bg-[#091540] p-7 text-white sm:p-10">
          <p className="text-xs font-bold tracking-wider text-[#FFCC00] uppercase">
            Pesan Kunci · Naskah RISE DREAM 3
          </p>
          <blockquote className="font-serif-display mt-3 text-2xl leading-snug sm:text-3xl">
            &ldquo;Karena mimpi mereka nggak butuh dikasihani. Mereka butuh ditemani.&rdquo;
          </blockquote>
          <p className="mt-2 text-sm text-sky-200">
            Be part of someone&apos;s dream. <strong>RISE DREAM — Tuliskan mimpimu, mulailah langkahmu.</strong>
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RISE_DREAM_PARTICIPATION_WAYS.map((w) => (
              <div
                key={w.code}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFCC00] text-xs font-bold text-[#091540]">
                  {w.code}
                </span>
                <h3 className="mt-3 text-sm font-bold text-white">{w.target}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{w.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audio & Subtitle Sinkron (SRT) — Naskah RISE DREAM 3 & Presentasi Konten */}
      <section className="mt-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#01ABEF]">Audio Narasi &amp; Subtitle SRT</p>
          <h2 className="font-serif-display mt-1 text-3xl text-[#091540]">
            Dengarkan Naskah RISE DREAM 3 &amp; Presentasi Strategi Konten
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Putar audio di bawah ini untuk melihat subtitle bahasa Indonesia (<code>.srt</code>)
            berjalan secara sinkron, klik baris transkrip untuk melompat ke detik tertentu, atau
            buka Live Preview naskah &amp; subtitle (hanya baca).
          </p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {RISE_DREAM_SYNCED_TRACKS.map((track) => (
            <SyncedAudioCard key={track.title} {...track} />
          ))}
        </div>
      </section>

      <DocumentPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </div>
  );
}
