import { useState } from 'react';
import { ShieldCheck, Sparkles, Quote } from 'lucide-react';
import { CONTACT, EXPERTS, IMPACT_STATS, PILLARS, SERVICES, YOUTH_CHALLENGES } from '../data/mudaData';
import { ConnectCard } from '../components/ConnectCard';

const FIELDS = [
  'Semua',
  'Entrepreneurship',
  'Innovation',
  'Self Development',
  'Leadership',
  'Education',
];

const TESTIMONIALS = [
  {
    program: 'Program Persiapan PTN · Alumni 2023',
    quote:
      'Pendampingan akademik dan penguatan mental di Muda Movement membantu saya yang awalnya ragu masuk PTN menjadi lebih terarah hingga akhirnya lolos di kampus impian.',
  },
  {
    program: 'Program Pelatihan Kepemimpinan · Alumni 2022',
    quote:
      'Delapan hari pelatihan kepemimpinan mengubah cara saya melihat kolaborasi. Bukan cuma teori, tapi langsung praktik memecahkan masalah nyata di kampus dan masyarakat.',
  },
  {
    program: 'Beasiswa & Kewirausahaan · Alumni 2021',
    quote:
      'Dari program inkubasi dan mentoring bisnis, saya belajar membangun usaha yang punya nilai sosial sekaligus tetap berkelanjutan.',
  },
];

export function AboutPage() {
  const [selectedField, setSelectedField] = useState('Semua');

  const filteredExperts =
    selectedField === 'Semua'
      ? EXPERTS
      : EXPERTS.filter((e) => e.field.toLowerCase().includes(selectedField.toLowerCase()));

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="max-w-3xl">
        <p className="text-sm font-semibold text-[#01ABEF]">Tentang Muda Movement Indonesia</p>
        <h1 className="font-serif-display mt-2 text-4xl leading-tight text-[#091540] sm:text-5xl">
          Jalan bagi MUDA People untuk Menemukan Versi Terbaik Dirinya
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          MUDA Movement Indonesia merupakan lembaga sosial pendidikan yang bergerak dalam bidang
          pendidikan dan pelatihan. Kami memfasilitasi MUDA People untuk belajar, meningkatkan, dan
          mengembangkan skill sesuai minat dan bakat yang dimiliki dengan mengusung slogan{' '}
          <strong>Learning, Developing, Empowering</strong>.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="h-4 w-4 text-[#05CB8F]" />
          {CONTACT.legal}
        </div>
      </section>

      {/* Stats */}
      <section className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {IMPACT_STATS.map((s) => (
          <div key={s.label} className="muda-card rounded-2xl p-5">
            <p className="font-serif-display text-3xl text-[#091540]">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{s.label}</p>
            <p className="mt-1 text-xs text-slate-500">{s.detail}</p>
          </div>
        ))}
      </section>

      {/* Why It Matters */}
      <section className="mt-16">
        <div className="muda-card rounded-[28px] p-7 sm:p-10">
          <p className="text-xs font-bold tracking-wider text-[#01ABEF] uppercase">
            Mengapa Ini Penting
          </p>
          <h2 className="font-serif-display mt-2 text-3xl text-[#091540]">
            Tantangan yang Dihadapi Pemuda Indonesia
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            &ldquo;Empowering youth is not a choice. It&apos;s a necessity for Indonesia&apos;s
            future.&rdquo;
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {YOUTH_CHALLENGES.map((c) => (
              <div key={c.title} className="rounded-2xl border border-slate-200 bg-[#F7F9FB] p-5">
                <p className="text-xs font-semibold text-[#01ABEF]">{c.source}</p>
                <h3 className="mt-1.5 text-base font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mt-16">
        <h2 className="font-serif-display text-3xl text-[#091540]">3 Pilar Pendampingan</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.code} className="muda-card rounded-2xl p-6">
              <span className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-bold ${p.accent}`}>
                {p.code} · {p.title}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Services */}
      <section className="mt-16">
        <h2 className="font-serif-display text-3xl text-[#091540]">6 Layanan Utama</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((srv) => (
            <div key={srv.num} className="muda-card rounded-2xl p-6">
              <p className="text-xs font-bold text-[#01ABEF]">
                {srv.num} · {srv.category}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{srv.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {srv.tags.map((t) => (
                  <span key={t} className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expert Network */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01ABEF]">
              <Sparkles className="h-4 w-4" />
              Expert Network
            </p>
            <h2 className="font-serif-display mt-1 text-3xl text-[#091540]">
              Jaringan Mentor &amp; Praktisi
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FIELDS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSelectedField(f)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedField === f
                    ? 'bg-[#091540] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#01ABEF]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredExperts.map((ex) => (
            <div key={ex.name} className="muda-card rounded-2xl p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sm font-bold text-[#01ABEF]">
                {ex.name
                  .split(' ')
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')}
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">{ex.name}</h3>
              <p className="mt-0.5 text-xs text-slate-600">{ex.role}</p>
              <span className="mt-3 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                {ex.field}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Stories */}
      <section className="mt-16">
        <h2 className="font-serif-display text-3xl text-[#091540]">Cerita Inspiratif Alumni</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.program} className="muda-card rounded-2xl p-6">
              <Quote className="h-6 w-6 text-[#01ABEF]/40" />
              <p className="mt-3 text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 text-xs font-semibold text-[#091540]">{t.program}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section className="mt-16">
        <ConnectCard />
      </section>
    </div>
  );
}
