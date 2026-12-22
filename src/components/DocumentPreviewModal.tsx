import { useEffect, useState } from 'react';
import { Eye, Lock, X } from 'lucide-react';
import { RICH_DOC_PREVIEWS } from '../data/previewContent';

export interface PreviewTarget {
  title: string;
  href: string;
  kind?: 'pdf' | 'docx' | 'srt';
}

interface ParsedCue {
  index: number;
  timeRange: string;
  text: string;
}

function parseSrtDisplay(raw: string): ParsedCue[] {
  const blocks = raw.replace(/\r/g, '').trim().split(/\n\s*\n/);
  const list: ParsedCue[] = [];
  for (const b of blocks) {
    const lines = b.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 3) continue;
    list.push({
      index: Number(lines[0]) || list.length + 1,
      timeRange: lines[1],
      text: lines.slice(2).join(' '),
    });
  }
  return list;
}

export function DocumentPreviewModal({
  target,
  onClose,
}: {
  target: PreviewTarget | null;
  onClose: () => void;
}) {
  const [srtCues, setSrtCues] = useState<ParsedCue[]>([]);
  const [loadingSrt, setLoadingSrt] = useState(false);

  const detectedKind =
    target?.kind ||
    (target?.href.toLowerCase().endsWith('.srt')
      ? 'srt'
      : target?.href.toLowerCase().endsWith('.pdf')
      ? 'pdf'
      : 'docx');

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    if (detectedKind === 'srt') {
      setLoadingSrt(true);
      fetch(target.href)
        .then((r) => r.text())
        .then((txt) => setSrtCues(parseSrtDisplay(txt)))
        .catch(() => setSrtCues([]))
        .finally(() => setLoadingSrt(false));
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [target, detectedKind, onClose]);

  if (!target) return null;

  const richDoc = RICH_DOC_PREVIEWS[target.href];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live Preview: ${target.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091540]/70 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl select-none"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#091540] px-5 py-4 text-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#01ABEF] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                <Eye className="h-3 w-3" />
                Live Preview
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-sky-200">
                <Lock className="h-3 w-3" />
                Hanya Baca · Tidak Dapat Diunduh
              </span>
            </div>
            <h2 className="mt-1.5 truncate text-sm font-bold sm:text-base">{target.title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto bg-[#F7F9FB]">
          {/* 1. Structured DOCX Live Preview */}
          {detectedKind === 'docx' && richDoc && (
            <div className="mx-auto my-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
              <p className="text-[11px] font-bold tracking-widest text-amber-600 uppercase">
                {richDoc.eyebrow}
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-[#091540] sm:text-3xl">
                {richDoc.title}
              </h3>
              <p className="mt-1 text-sm italic text-slate-500">{richDoc.subtitle}</p>
              <div className="mt-4 h-1 w-full rounded-full bg-amber-500" />

              {/* Metadata Table */}
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-200">
                    {richDoc.metaRows.map(([k, v]) => (
                      <tr key={k}>
                        <td className="w-40 bg-slate-50 px-4 py-2.5 font-semibold text-[#091540] sm:w-48">
                          {k}
                        </td>
                        <td className="px-4 py-2.5 text-slate-700">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Sections */}
              <div className="mt-7 space-y-6">
                {richDoc.sections.map((sec) => (
                  <div key={sec.num}>
                    <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-2">
                      <span className="rounded bg-[#091540] px-2.5 py-0.5 text-xs font-bold text-white">
                        {sec.num}
                      </span>
                      <h4 className="text-xs font-extrabold tracking-wide text-[#091540] uppercase sm:text-sm">
                        {sec.heading}
                      </h4>
                      {sec.subtitle && (
                        <span className="text-xs italic text-slate-500">— {sec.subtitle}</span>
                      )}
                    </div>

                    {sec.paragraphs && (
                      <div className="mt-3 space-y-2 rounded-r-xl border-l-4 border-[#091540] bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
                        {sec.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    )}

                    {sec.bullets && (
                      <div className="mt-3 space-y-3">
                        {sec.bullets.map((b) => (
                          <div
                            key={b.label}
                            className="rounded-r-xl border-l-4 border-amber-500 bg-slate-50/80 px-4 py-3"
                          >
                            <p className="text-xs font-bold text-amber-700">{b.label}</p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-800">{b.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.highlightQuote && (
                      <div className="mt-3 rounded-xl border-2 border-amber-400 bg-amber-50/70 px-5 py-4 text-center">
                        {sec.highlightQuote.label && (
                          <p className="text-[11px] font-bold tracking-wider text-amber-700 uppercase">
                            {sec.highlightQuote.label}
                          </p>
                        )}
                        <p className="mt-1 text-base font-extrabold text-[#091540] sm:text-lg">
                          {sec.highlightQuote.title}
                        </p>
                        {sec.highlightQuote.sub && (
                          <p className="mt-1 text-xs italic text-slate-600">
                            {sec.highlightQuote.sub}
                          </p>
                        )}
                      </div>
                    )}

                    {sec.closingBanner && (
                      <div className="mt-3 rounded-xl bg-[#091540] px-6 py-5 text-center text-white">
                        <p className="text-xs font-semibold italic text-[#FFCC00]">
                          {sec.closingBanner.sub}
                        </p>
                        <p className="mt-1 text-base font-bold sm:text-lg">
                          {sec.closingBanner.main}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Live SRT Subtitle Viewer */}
          {detectedKind === 'srt' && (
            <div className="mx-auto my-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <p className="text-xs font-bold text-[#01ABEF] uppercase">Subtitle File (.SRT)</p>
                  <h3 className="text-lg font-bold text-[#091540]">{target.title}</h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {srtCues.length} Segmen
                </span>
              </div>

              {loadingSrt ? (
                <p className="py-8 text-center text-sm text-slate-500">Memuat subtitle...</p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {srtCues.map((c) => (
                    <div
                      key={c.index}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F7F9FB] p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#091540] text-xs font-bold text-white">
                        {c.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-semibold text-[#01ABEF]">
                          {c.timeRange}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-800">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. Embedded Toolbar-Free PDF Live Preview */}
          {detectedKind === 'pdf' && (
            <div className="relative h-full w-full bg-slate-800">
              <iframe
                title={target.title}
                src={`${encodeURI(target.href)}#toolbar=0&navpanes=0&view=FitH`}
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
