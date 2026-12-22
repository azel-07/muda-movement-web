import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Sparkles } from 'lucide-react';
import { CONTACT } from '../data/mudaData';

interface Msg {
  id: number;
  role: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'Apa itu KEPALIN?',
  'Info Learning Camp MAI 15',
  'Kapan RISE DREAM rilis?',
  'Cara kolaborasi & kontak',
];

function localReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes('kepalin') || s.includes('nasi kepal') || s.includes('donasi')) {
    return 'KEPALIN (Kepalkan Kebaikan, Bagikan Keberkahan) adalah gerakan kolaborasi sosial Muda Movement untuk membuka akses dan kesempatan pendidikan—termasuk berbagi 200 porsi nasi kepal bergizi setiap Jumat bagi mahasiswa (Rp12.000/porsi) serta dukungan perlengkapan & ruang belajar. Anda bisa ikut sebagai donatur, relawan, atau mitra melalui halaman Program KEPALIN atau WhatsApp 0815-6002-626 (Kiky).';
  }
  if (s.includes('learning camp') || s.includes('mai') || s.includes('utbk') || s.includes('bimbel')) {
    return 'Learning Camp MAI 15 merupakan kolaborasi bersama MAI Institute (@mai_institute) dengan Muda Movement sebagai pelaksana program. Program ini menawarkan bimbel UTBK gratis 3 bulan secara online, pendampingan tutor & mentor, pulsa/kuota & biaya SNBT ditanggung, serta peluang Beasiswa Bintang Mandiri total Rp50 juta untuk 50 peserta terbaik (*S&K berlaku). Info & pendaftaran di learningcampmai.com.';
  }
  if (s.includes('rise dream') || s.includes('raise dream') || s.includes('mimpi')) {
    return 'RISE DREAM ("Every Dream Deserves a Chance") saat ini berstatus Coming Soon! Program ini dirancang untuk membantu pelajar yatim piatu/dhuafa mengenali potensi melalui Buku Ruang Mimpi (Dream Mapping Canvas), Habit Tracker, RISE Scholarship, dan Komunitas RISE School. Hubungi kami via WhatsApp jika ingin menjadi mitra peluncuran.';
  }
  if (s.includes('kontak') || s.includes('alamat') || s.includes('kolaborasi') || s.includes('wa') || s.includes('email')) {
    return `Anda dapat menghubungi tim Muda Movement melalui WhatsApp ${CONTACT.whatsappDisplay}, Email ${CONTACT.email}, Instagram ${CONTACT.instagramHandle}, atau datang ke kantor kami di ${CONTACT.address}.`;
  }
  return 'Halo! Saya MUDA Assistant. Anda bisa bertanya tentang program KEPALIN, Learning Camp (Kolaborasi MAI Institute), RISE DREAM (Coming Soon), karya & dokumen, atau cara kolaborasi bersama Muda Movement.';
}

function getVisitorSessionId(): string {
  try {
    const key = 'muda_chat_session_id';
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? `muda-web-${crypto.randomUUID()}`
        : `muda-web-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(key, generated);
    return generated;
  } catch {
    return 'muda-web-visitor';
  }
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#091540]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ChatWidget() {
  const webhookUrl = import.meta.env.VITE_N8N_CHAT_WEBHOOK_URL as string | undefined;
  const isN8nConnected = Boolean(webhookUrl);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [sessionId] = useState<string>(() => getVisitorSessionId());
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 1,
      role: 'bot',
      text: 'Halo MUDA People! Saya MUDA Assistant. Ada yang ingin ditanyakan seputar program KEPALIN, Learning Camp (Kolaborasi MAI Institute), RISE DREAM (Coming Soon), atau kolaborasi?',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  async function sendMessage(textRaw: string) {
    const text = textRaw.trim();
    if (!text || sending) return;
    const userMsg: Msg = { id: Date.now(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);

    try {
      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chatInput: text, sessionId }),
        });
        const data = await res.json();
        if (!res.ok) {
          const errReply = data?.message || localReply(text);
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: String(errReply) }]);
        } else {
          const replyText =
            data?.output || data?.text || data?.reply || localReply(text);
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: String(replyText) }]);
        }
      } else {
        await new Promise((r) => setTimeout(r, 320));
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: localReply(text) }]);
      }
    } catch {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: localReply(text) }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {open && (
        <div
          role="dialog"
          aria-label="MUDA Assistant Chatbot"
          className="mb-3 flex h-[470px] w-[340px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[370px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#091540] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#01ABEF]">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">MUDA Assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-sky-200">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isN8nConnected ? 'bg-[#05CB8F]' : 'bg-amber-300'
                    }`}
                  />
                  {isN8nConnected ? 'Online · Powered by n8n AI' : 'Mode Lokal (n8n Ready)'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Tutup chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F9FB] p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === 'user'
                      ? 'rounded-br-sm bg-[#01ABEF] text-white'
                      : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-xs'
                  }`}
                >
                  {m.role === 'bot' ? renderFormattedText(m.text) : m.text}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  Mengetik...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-white px-3 pt-2.5 pb-1.5">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-[#01ABEF] hover:bg-sky-50 hover:text-[#091540]"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan Anda..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#01ABEF] focus:bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              aria-label="Kirim pesan"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#01ABEF] text-white transition hover:bg-[#0296D4] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Buka MUDA Assistant"
        className="btn-muda-primary flex h-13 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-lg"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">Tanya MUDA AI</span>
      </button>
    </div>
  );
}
