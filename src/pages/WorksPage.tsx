import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Headphones,
  Image as ImageIcon,
  Lock,
  PlayCircle,
} from 'lucide-react';
import {
  AUDIO_SAMPLES,
  CONTENT_PLANS,
  DOCUMENTS_ARCHIVE,
  FEED_CAROUSELS,
  MASCOT_GALLERY,
  RISE_DREAM_SYNCED_TRACKS,
  VIDEO_PORTFOLIO,
} from '../data/mudaData';
import { SyncedAudioCard } from '../components/SyncedAudioCard';
import { DocumentPreviewModal, type PreviewTarget } from '../components/DocumentPreviewModal';

type TabKey = 'plan' | 'dokumen' | 'gambar' | 'audio' | 'video';

const TABS: { key: TabKey; label: string; icon: typeof FileText }[] = [
  { key: 'plan', label: '1. Content Plan', icon: CalendarRange },
  { key: 'dokumen', label: '2. Dokumen & Caption', icon: FileText },
  { key: 'gambar', label: '3. Gambar & Maskot', icon: ImageIcon },
  { key: 'audio', label: '4. Audio AI', icon: Headphones },
  { key: 'video', label: '5. Video AI', icon: PlayCircle },
];

export function WorksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabKey) || 'plan';
  const [activeTab, setActiveTab] = useState<TabKey>(
    TABS.some((t) => t.key === initialTab) ? initialTab : 'plan'
  );
  const [slideIdx, setSlideIdx] = useState<Record<string, number>>({
    'berbuat-baik': 0,
    'kebaikan-menular': 0,
    'turun-tajam': 0,
  });
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);

  useEffect(() => {
    const t = searchParams.get('tab') as TabKey | null;
    if (t && TABS.some((x) => x.key === t)) {
      setActiveTab(t);
    }
  }, [searchParams]);

  const handleTab = (k: TabKey) => {
    setActiveTab(k);
    setSearchParams({ tab: k });
  };

  const stepSlide = (id: string, total: number, delta: number) => {
    setSlideIdx((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? 0) + delta + total) % total,
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-[#01ABEF]">Arsip Karya &amp; Sumber Daya</p>
        <h1 className="font-serif-display mt-2 text-4xl leading-tight text-[#091540] sm:text-5xl">
          Karya Strategi, Dokumen, Visual, Audio &amp; Video Muda Movement
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Seluruh hasil produksi kreatif dan pemanfaatan Generative AI untuk program{' '}
          <strong>KEPALIN</strong>, <strong>Learning Camp MAI 15 (Kolaborasi MAI Institute)</strong>,
          dan <strong>RISE DREAM (Coming Soon)</strong> dapat dilihat langsung melalui Live Preview
          (hanya baca) di sini.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleTab(tab.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? 'bg-[#091540] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-[#01ABEF] hover:text-[#091540]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONTENT PLAN */}
      {activeTab === 'plan' && (
        <section className="mt-8">
          <div className="muda-card overflow-hidden rounded-3xl">
            <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-4">
              <h2 className="text-base font-bold text-[#091540]">
                Daftar Content Plan &amp; Strategi Komunikasi
              </h2>
              <p className="text-xs text-slate-500">
                Disusun menggunakan ChatGPT, Claude, dan Gemini sesuai standar komunikasi Muda
                Movement.
              </p>
            </div>
            <div className="divide-y divide-slate-200/80">
              {CONTENT_PLANS.map((cp) => (
                <div
                  key={cp.doc}
                  className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#01ABEF]">
                        {cp.program}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">{cp.format}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{cp.doc}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{cp.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewTarget({ title: cp.doc, href: cp.href })}
                    className="btn-muda-secondary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Live Preview
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: DOKUMEN & CAPTION */}
      {activeTab === 'dokumen' && (
        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DOCUMENTS_ARCHIVE.map((doc) => (
            <div key={doc.title} className="muda-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="inline-block rounded-md bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#01ABEF]">
                  {doc.category}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-[#091540]">{doc.title}</h3>
                <p className="mt-0.5 text-xs font-medium text-slate-400">{doc.meta}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{doc.desc}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPreviewTarget({ title: doc.title, href: doc.href })}
                  className="btn-muda-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Live Preview Dokumen
                </button>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                  <Lock className="h-3 w-3" />
                  View Only
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 3: GAMBAR AI & MASKOT */}
      {activeTab === 'gambar' && (
        <section className="mt-8 space-y-12">
          {/* Interactive Carousels */}
          <div>
            <h2 className="font-serif-display text-2xl text-[#091540]">
              Desain Feed Carousel &amp; Single Post (4:5 · 1080×1350 px)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Gunakan tombol panah pada setiap carousel untuk melihat seluruh slide.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {FEED_CAROUSELS.map((car) => {
                const idx = slideIdx[car.id] ?? 0;
                return (
                  <div key={car.id} className="muda-card overflow-hidden rounded-2xl p-3">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={car.slides[idx]}
                        alt={`${car.title} slide ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => stepSlide(car.id, car.slides.length, -1)}
                        aria-label="Slide sebelumnya"
                        className="absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepSlide(car.id, car.slides.length, 1)}
                        aria-label="Slide berikutnya"
                        className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <span className="absolute right-2.5 bottom-2.5 rounded-full bg-[#091540]/80 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {idx + 1} / {car.slides.length}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xs font-bold text-slate-900">{car.title}</h3>
                    <p className="mt-0.5 text-[11px] text-slate-500">{car.format}</p>
                  </div>
                );
              })}

              {/* Single Post */}
              <div className="muda-card overflow-hidden rounded-2xl p-3">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src="/assets/feeds/single/singkatan-kepalin.jpg"
                    alt="Single Post Singkatan KEPALIN"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-3 text-xs font-bold text-slate-900">
                  Single Post: Singkatan KEPALIN
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-500">Single Post · 4:5 (1080×1350 px)</p>
              </div>
            </div>
          </div>

          {/* Mascot Gallery */}
          <div>
            <h2 className="font-serif-display text-2xl text-[#091540]">
              Maskot Muda Movement &amp; Muda-Man Isometrik
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Paket maskot 3D voxel transparan (9 pose) dan sprite isometrik 8-bit (`mudaman.py`)
              dengan palet resmi GSM Muda Movement.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {MASCOT_GALLERY.map((m) => (
                <div key={m.name} className="muda-card rounded-2xl p-4 text-center">
                  <div className="flex h-40 items-center justify-center rounded-xl bg-sky-50/70 p-3">
                    <img
                      src={m.src}
                      alt={m.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="mt-3 text-xs font-bold text-slate-900">{m.name}</p>
                  <p className="text-[11px] text-slate-500">{m.series}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: AUDIO AI */}
      {activeTab === 'audio' && (
        <section className="mt-8 space-y-8">
          <div>
            <h2 className="font-serif-display text-2xl text-[#091540]">
              Audio &amp; Subtitle SRT — Kampanye RISE DREAM
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Dilengkapi subtitle bahasa Indonesia (<code>.srt</code>) sinkron real-time serta
              Live Preview naskah (hanya baca).
            </p>
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {RISE_DREAM_SYNCED_TRACKS.map((track) => (
                <SyncedAudioCard key={track.title} {...track} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif-display text-2xl text-[#091540]">
              Voice-Over AI &amp; BGM — Learning Camp MAI 15
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
              {AUDIO_SAMPLES.map((aud) => (
                <div key={aud.title} className="muda-card rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-md bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        {aud.tool}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-[#091540]">{aud.title}</h3>
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                      {aud.duration}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed italic text-slate-600">
                    {aud.transcript}
                  </p>
                  <audio
                    controls
                    controlsList="nodownload noplaybackrate"
                    preload="none"
                    src={aud.src}
                    onContextMenu={(e) => e.preventDefault()}
                    className="mt-4 w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: VIDEO AI */}
      {activeTab === 'video' && (
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VIDEO_PORTFOLIO.map((vid) => (
            <article key={vid.title} className="muda-card overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={vid.thumb}
                  alt={vid.title}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute right-3 bottom-3 rounded-lg bg-[#091540]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  {vid.duration}
                </span>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold text-[#01ABEF]">{vid.program}</p>
                <h3 className="mt-1 text-lg font-bold text-[#091540]">{vid.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{vid.desc}</p>
                <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                  <p>
                    <strong className="text-slate-700">Format:</strong> {vid.ratio}
                  </p>
                  <p>
                    <strong className="text-slate-700">Produksi:</strong> {vid.tech}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <DocumentPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </div>
  );
}
