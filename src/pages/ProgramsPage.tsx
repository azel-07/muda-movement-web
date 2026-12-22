import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { FLAGSHIP_CRP_PROGRAMS, REGULAR_PROGRAMS } from '../data/mudaData';

const FILTERS = ['Semua', 'Program Aktif', 'Kolaborasi', 'Coming Soon', 'Program Reguler'];

export function ProgramsPage() {
  const [filter, setFilter] = useState('Semua');

  const showFlagship = (slug: string) => {
    if (filter === 'Semua') return true;
    if (filter === 'Program Aktif') return slug === 'kepalin';
    if (filter === 'Kolaborasi') return slug === 'learning-camp' || slug === 'kepalin';
    if (filter === 'Coming Soon') return slug === 'rise-dream';
    return false;
  };

  const showRegular = filter === 'Semua' || filter === 'Program Reguler';

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-[#01ABEF]">Program Muda Movement</p>
        <h1 className="font-serif-display mt-2 text-4xl leading-tight text-[#091540] sm:text-5xl">
          Program Pendidikan, Kepemimpinan &amp; Gerakan Sosial
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Mencakup gerakan sosial <strong>KEPALIN</strong>, program{' '}
          <strong>Learning Camp MAI 15 (Kolaborasi dengan MAI Institute)</strong>, inisiatif baru{' '}
          <strong>RISE DREAM (Coming Soon)</strong>, serta program implementasi reguler Muda
          Movement di seluruh Indonesia.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-7 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === f
                ? 'bg-[#091540] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-[#01ABEF]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Flagship CRP Programs */}
      {FLAGSHIP_CRP_PROGRAMS.some((p) => showFlagship(p.slug)) && (
        <section className="mt-10 space-y-6">
          {FLAGSHIP_CRP_PROGRAMS.filter((p) => showFlagship(p.slug)).map((prog) => {
            const badgeClass =
              prog.badgeTone === 'emerald'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : prog.badgeTone === 'sky'
                ? 'bg-sky-50 text-sky-700 border-sky-200'
                : 'bg-amber-100 text-amber-900 border-amber-300';

            return (
              <div
                key={prog.slug}
                className="muda-card overflow-hidden rounded-[28px] p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 bg-sky-50/60 p-3">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="max-h-full max-w-full rounded-xl object-contain shadow-xs"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass}`}
                    >
                      {prog.badgeTone === 'amber' ? (
                        <Clock className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      {prog.badge}
                    </span>
                    <h2 className="font-serif-display mt-3 text-3xl text-[#091540]">
                      {prog.title}
                    </h2>
                    <p className="text-sm font-semibold text-[#01ABEF]">{prog.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{prog.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {prog.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05CB8F]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link
                        to={`/program/${prog.slug}`}
                        className="btn-muda-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                      >
                        Buka Halaman {prog.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Regular Muda Movement Programs */}
      {showRegular && (
        <section className="mt-16">
          <h2 className="font-serif-display text-3xl text-[#091540]">
            Program Implementasi &amp; Pembinaan Muda Movement
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Program berkelanjutan Muda Movement Indonesia sejak 2013 hingga saat ini.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REGULAR_PROGRAMS.map((rp) => (
              <div key={rp.name} className="muda-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#01ABEF]">
                      {rp.status}
                    </span>
                    <span className="text-[11px] text-slate-400">{rp.period}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{rp.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{rp.desc}</p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#091540]">
                  {rp.impact}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
