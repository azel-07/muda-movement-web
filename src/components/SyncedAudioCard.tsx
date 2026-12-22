import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, Headphones, Lock, Subtitles } from 'lucide-react';
import { DocumentPreviewModal, PreviewTarget } from './DocumentPreviewModal';

export interface SrtCue {
  index: number;
  start: number;
  end: number;
  text: string;
}

function parseTime(ts: string): number {
  const clean = ts.trim().replace(',', '.');
  const [h, m, s] = clean.split(':').map(Number);
  return h * 3600 + m * 60 + s;
}

function parseSrt(raw: string): SrtCue[] {
  const blocks = raw.replace(/\r/g, '').trim().split(/\n\s*\n/);
  const cues: SrtCue[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 3) continue;
    const match = lines[1].match(/([\d:,]+)\s*-->\s*([\d:,]+)/);
    if (!match) continue;
    cues.push({
      index: Number(lines[0]) || cues.length + 1,
      start: parseTime(match[1]),
      end: parseTime(match[2]),
      text: lines.slice(2).join(' '),
    });
  }
  return cues;
}

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface Props {
  title: string;
  badge: string;
  duration: string;
  description: string;
  audioSrc: string;
  srtSrc: string;
  docHref: string;
  docLabel: string;
}

export function SyncedAudioCard({
  title,
  badge,
  duration,
  description,
  audioSrc,
  srtSrc,
  docHref,
}: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [cues, setCues] = useState<SrtCue[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [showAllCues, setShowAllCues] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);

  useEffect(() => {
    fetch(srtSrc)
      .then((r) => r.text())
      .then((txt) => setCues(parseSrt(txt)))
      .catch(() => setCues([]));
  }, [srtSrc]);

  const activeCue = cues.find((c) => currentTime >= c.start && currentTime <= c.end);

  const seekTo = (timeSec: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = timeSec;
    audioRef.current.play().catch(() => {});
  };

  return (
    <>
      <div
        className="muda-card flex flex-col justify-between rounded-3xl p-6 select-none"
        onContextMenu={(e) => e.preventDefault()}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                <Headphones className="h-3 w-3" />
                {badge}
              </span>
              <h3 className="mt-2 text-lg font-bold text-[#091540]">{title}</h3>
            </div>
            <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
              {duration}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">{description}</p>

          {/* Live Subtitle Display */}
          <div className="mt-4 rounded-2xl bg-[#091540] p-4 text-white">
            <div className="flex items-center justify-between text-[11px] text-sky-300">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Subtitles className="h-3.5 w-3.5" />
                Subtitle Sinkron (SRT)
              </span>
              <span className="font-mono text-slate-300">
                {formatSec(currentTime)} / {duration}
              </span>
            </div>
            <p className="mt-2 min-h-[44px] text-sm leading-relaxed font-medium text-white">
              {activeCue
                ? activeCue.text
                : cues.length > 0
                ? cues[0].text
                : 'Tekan tombol putar untuk mendengarkan narasi beserta subtitle sinkron.'}
            </p>
          </div>

          {/* Audio Control — download disabled */}
          <audio
            ref={audioRef}
            controls
            controlsList="nodownload noplaybackrate"
            preload="metadata"
            src={audioSrc}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onContextMenu={(e) => e.preventDefault()}
            className="mt-4 w-full"
          />

          {/* Expandable Interactive SRT Transcript */}
          {cues.length > 0 && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowAllCues((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01ABEF] hover:text-[#091540]"
              >
                {showAllCues ? (
                  <>
                    Sembunyikan Transkrip SRT ({cues.length} segmen)
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Lihat Transkrip Lengkap SRT ({cues.length} segmen · klik untuk lompat)
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              {showAllCues && (
                <div className="mt-2.5 max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 bg-[#F7F9FB] p-2.5">
                  {cues.map((c) => {
                    const isCurrent = activeCue?.index === c.index;
                    return (
                      <button
                        key={c.index}
                        type="button"
                        onClick={() => seekTo(c.start)}
                        className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                          isCurrent
                            ? 'bg-sky-100 font-semibold text-[#091540]'
                            : 'text-slate-700 hover:bg-white'
                        }`}
                      >
                        <span className="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                          {formatSec(c.start)}
                        </span>
                        <span className="leading-relaxed">{c.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Live Preview Only Buttons (No Download) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPreviewTarget({ title, href: docHref, kind: 'docx' })}
              className="btn-muda-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <Eye className="h-3.5 w-3.5" />
              Live Preview Naskah
            </button>
            <button
              type="button"
              onClick={() =>
                setPreviewTarget({ title: `${title} (.SRT)`, href: srtSrc, kind: 'srt' })
              }
              className="btn-muda-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <Subtitles className="h-3.5 w-3.5" />
              Live Preview .SRT
            </button>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
            <Lock className="h-3 w-3" />
            View Only
          </span>
        </div>
      </div>

      <DocumentPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </>
  );
}
