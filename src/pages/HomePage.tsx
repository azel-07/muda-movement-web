import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Handshake,
  Headphones,
  Image as ImageIcon,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  COLLAB_STEPS,
  CONTACT,
  FLAGSHIP_CRP_PROGRAMS,
  IMPACT_STATS,
  PARTNERS,
  PILLARS,
  SERVICES,
  VIDEO_PORTFOLIO,
} from '../data/mudaData';
import { ConnectCard } from '../components/ConnectCard';

export function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION — Editorial dark-card hero inspired by mudamovement.com */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#091540] text-white shadow-xl">
          {/* Subtle atmospheric photo backdrop */}
          <img
            src="/assets/kepalin/sampul-3.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#091540]/95 via-[#091540]/88 to-[#01ABEF]/35" />

          <div className="relative grid grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:px-14 lg:py-20">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky-200 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#05CB8F]" />
                Terdaftar resmi di Kemenkumham · Program di seluruh Indonesia
              </div>

              <h1 className="font-serif-display mt-5 text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Membantu Anak Muda Temukan Versi Terbaiknya
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                <strong className="font-semibold text-white">
                  Learning, Developing, Empowering.
                </strong>{' '}
                Lembaga sosial pendidikan dan pelatihan yang memfasilitasi MUDA People untuk
                belajar, mengembangkan skill sesuai minat dan bakat, serta mewujudkan 10.000 mimpi
                anak Indonesia.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-muda-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konsultasi via WhatsApp
                </a>
                <Link
                  to="/program"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Lihat Program
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right visual showcase using real Muda Movement assets */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5">
                <Link
                  to="/program/kepalin"
                  className="group overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm transition hover:border-[#05CB8F]/60"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-xl bg-white">
                    <img
                      src="/assets/feeds/berbuat-baik/1.png"
                      alt="Program KEPALIN Muda Movement"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 px-1 text-xs font-semibold text-white">KEPALIN · Aktif</p>
                </Link>

                <div className="flex flex-col gap-3.5">
                  <Link
                    to="/program/learning-camp"
                    className="group overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm transition hover:border-[#01ABEF]/70"
                  >
                    <div className="aspect-[16/11] overflow-hidden rounded-xl bg-[#0F172A]">
                      <img
                        src="/assets/videos/out_stills_k1-s3-poster.png"
                        alt="Learning Camp MAI 15 Kolaborasi MAI Institute"
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 px-1 text-[11px] font-semibold text-sky-200">
                      Learning Camp × MAI Institute
                    </p>
                  </Link>

                  <Link
                    to="/program/rise-dream"
                    className="group flex items-center gap-3 rounded-2xl border border-[#FFCC00]/30 bg-white/10 p-3 backdrop-blur-sm transition hover:bg-white/15"
                  >
                    <img
                      src="/assets/mascot/07_ide_berbinar.png"
                      alt="Maskot Muda Movement"
                      className="h-14 w-12 shrink-0 object-contain"
                    />
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#FFCC00] px-2 py-0.5 text-[10px] font-bold text-[#091540]">
                        COMING SOON
                      </span>
                      <p className="mt-1 truncate text-xs font-semibold text-white">RISE DREAM</p>
                      <p className="text-[11px] text-slate-300">Every Dream Deserves a Chance</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT NUMBERS STRIP */}
      <section className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="muda-card rounded-2xl p-5 sm:p-6">
              <p className="font-serif-display text-3xl text-[#091540] sm:text-4xl">{stat.value}</p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. THREE PILLARS: LEARNING, DEVELOPING, EMPOWERING */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#01ABEF]">Filosofi &amp; Gerakan</p>
            <h2 className="font-serif-display mt-2 text-3xl text-[#091540] sm:text-4xl">
              Learning, Developing, Empowering.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Memberdayakan anak muda bukan sekadar pilihan, melainkan kebutuhan bagi masa depan
              Indonesia. Muda Movement mendampingi pemuda dari tahap belajar hingga berdampak.
            </p>
          </div>
          <Link
            to="/tentang"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01ABEF] hover:text-[#091540]"
          >
            Tentang Muda Movement
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.code} className="muda-card rounded-2xl p-6 sm:p-7">
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold ${p.accent}`}
              >
                {p.code} · {p.title}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FLAGSHIP PROGRAMS FROM CRP (KEPALIN, LEARNING CAMP × MAI INSTITUTE, RISE DREAM COMING SOON) */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#01ABEF]">Program Utama &amp; Kolaborasi</p>
            <h2 className="font-serif-display mt-2 text-3xl text-[#091540] sm:text-4xl">
              Gerakan Nyata untuk Pendidikan &amp; Masa Depan Pemuda
            </h2>
          </div>
          <Link
            to="/program"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01ABEF] hover:text-[#091540]"
          >
            Semua Program
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FLAGSHIP_CRP_PROGRAMS.map((prog) => {
            const badgeClass =
              prog.badgeTone === 'emerald'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : prog.badgeTone === 'sky'
                ? 'bg-sky-50 text-sky-700 border-sky-200'
                : 'bg-amber-100 text-amber-900 border-amber-300';

            return (
              <article
                key={prog.slug}
                className="muda-card flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden bg-sky-50/60 p-3">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="max-h-full max-w-full rounded-xl object-contain shadow-xs"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${badgeClass}`}
                  >
                    {prog.badgeTone === 'amber' && <Clock className="h-3.5 w-3.5" />}
                    {prog.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[#091540]">{prog.title}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#01ABEF]">{prog.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{prog.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#05CB8F]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/program/${prog.slug}`}
                      className="btn-muda-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                    >
                      Lihat Detail Program
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. SIX SERVICES OF MUDA MOVEMENT */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#01ABEF]">Layanan &amp; Ekosistem</p>
          <h2 className="font-serif-display mt-2 text-3xl text-[#091540] sm:text-4xl">
            6 Layanan Pengembangan Pemuda &amp; Program
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Dari implementasi program kolaborasi hingga pelatihan keterampilan digital dan inkubasi
            bisnis pemuda.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((srv) => (
            <div key={srv.num} className="muda-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#01ABEF]">{srv.category}</span>
                <span className="text-xs font-semibold text-slate-400">{srv.num}</span>
              </div>
              <h3 className="mt-2.5 text-lg font-bold text-slate-900">{srv.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {srv.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CREATIVE & GEN AI SHOWCASE PREVIEW (LINKS TO /karya) */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="muda-card overflow-hidden rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01ABEF]">
                <Sparkles className="h-4 w-4" />
                Pusat Karya, Dokumen &amp; Aset Kreatif
              </p>
              <h2 className="font-serif-display mt-2 text-3xl text-[#091540] sm:text-4xl">
                Dokumentasi Strategi, Maskot, Audio &amp; Video Kampanye
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Seluruh materi publikasi, profil program, naskah, desain feed, maskot Muda-Man,
                audio voice-over AI, dan video motion grafis 3D tersedia dalam satu halaman arsip.
              </p>
            </div>
            <Link
              to="/karya"
              className="btn-muda-primary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Buka Halaman Karya &amp; Dokumen
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Link
              to="/karya?tab=dokumen"
              className="group rounded-2xl border border-slate-200 bg-[#F7F9FB] p-4 transition hover:border-[#01ABEF]"
            >
              <FileText className="h-5 w-5 text-[#01ABEF]" />
              <p className="mt-3 text-sm font-bold text-slate-900">Content Plan &amp; Dokumen</p>
              <p className="mt-1 text-xs text-slate-600">
                13+ dokumen strategi, profil KEPALIN, naskah 1–4, &amp; storyboard dalam Live Preview.
              </p>
            </Link>
            <Link
              to="/karya?tab=gambar"
              className="group rounded-2xl border border-slate-200 bg-[#F7F9FB] p-4 transition hover:border-[#01ABEF]"
            >
              <ImageIcon className="h-5 w-5 text-[#05CB8F]" />
              <p className="mt-3 text-sm font-bold text-slate-900">Galeri Feed &amp; Maskot</p>
              <p className="mt-1 text-xs text-slate-600">
                Carousel 4:5 KEPALIN, infografis pendidikan Bandung, 9 pose Maskot &amp; Muda-Man.
              </p>
            </Link>
            <Link
              to="/karya?tab=audio"
              className="group rounded-2xl border border-slate-200 bg-[#F7F9FB] p-4 transition hover:border-[#01ABEF]"
            >
              <Headphones className="h-5 w-5 text-amber-600" />
              <p className="mt-3 text-sm font-bold text-slate-900">Audio AI &amp; Voice-Over</p>
              <p className="mt-1 text-xs text-slate-600">
                45+ track VO multi-karakter ElevenLabs + BGM 8-bit yang bisa diputar langsung.
              </p>
            </Link>
            <Link
              to="/karya?tab=video"
              className="group rounded-2xl border border-slate-200 bg-[#F7F9FB] p-4 transition hover:border-[#01ABEF]"
            >
              <PlayCircle className="h-5 w-5 text-[#091540]" />
              <p className="mt-3 text-sm font-bold text-slate-900">Video 3D Voxel &amp; 8-Bit</p>
              <p className="mt-1 text-xs text-slate-600">
                4 video Learning Camp, 3 video RISE DREAM 8-bit, &amp; video kampanye KEPALIN.
              </p>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {VIDEO_PORTFOLIO.slice(0, 4).map((v) => (
              <Link
                key={v.title}
                to="/karya?tab=video"
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={v.thumb}
                    alt={v.title}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-white p-2.5">
                  <p className="truncate text-xs font-semibold text-slate-900">{v.title}</p>
                  <p className="text-[11px] text-slate-500">{v.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARTNERS & COLLABORATION FLOW */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#01ABEF]">Kolaborasi &amp; Mitra</p>
          <h2 className="font-serif-display mt-2 text-3xl text-[#091540] sm:text-4xl">
            Bergerak Bersama Ekosistem Kebaikan
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-600">
            Dipercaya oleh berbagai lembaga filantropi, perusahaan, yayasan pendidikan, dan
            komunitas di Indonesia.
          </p>
        </div>

        {/* Partner Pills Marquee */}
        <div className="mt-7 overflow-hidden py-2">
          <div className="animate-marquee flex items-center gap-4">
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div
                key={`${partner}-${idx}`}
                className="muda-card inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#091540]"
              >
                <Handshake className="h-4 w-4 text-[#01ABEF]" />
                {partner}
              </div>
            ))}
          </div>
        </div>

        {/* 4 Steps of Collaboration */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLAB_STEPS.map((st) => (
            <div key={st.step} className="muda-card rounded-2xl p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-xs font-bold text-[#01ABEF]">
                {st.step}
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{st.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{st.desc}</p>
            </div>
          ))}
        </div>

        {/* Community Link Banner (Instagram + LinkedIn) */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#01ABEF] text-white">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#091540]">
                Terhubung dengan 7.100+ MUDA People di Instagram &amp; LinkedIn
              </p>
              <p className="text-xs text-slate-600">
                Ikuti pembaruan Event Update, We Care, Open Donasi KEPALIN, dan peluang kolaborasi
                terbaru.
              </p>
            </div>
          </div>
          <Link
            to="/kontak"
            className="btn-muda-secondary shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            Ajukan Kolaborasi
          </Link>
        </div>
      </section>

      {/* 8. LET'S CONNECT CARD — Exact layout & data from user's screenshot */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <ConnectCard />
      </section>
    </div>
  );
}
