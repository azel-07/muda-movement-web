import { useState, FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { COLLAB_STEPS, COLLAB_TYPES, CONTACT } from '../data/mudaData';
import { ConnectCard } from '../components/ConnectCard';

export function ContactPage() {
  const [selectedType, setSelectedType] = useState(COLLAB_TYPES[0].id);
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState('Kolaborasi Program');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeCollab = COLLAB_TYPES.find((c) => c.id === selectedType) ?? COLLAB_TYPES[0];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const waBody = encodeURIComponent(
      `Halo Muda Movement,\nNama: ${name}\nInstansi/Komunitas: ${org || '-'}\nTopik: ${topic}\nPesan: ${message}`
    );
    window.open(`https://wa.me/628156002626?text=${waBody}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-[#01ABEF]">Kolaborasi &amp; Kontak</p>
        <h1 className="font-serif-display mt-2 text-4xl leading-tight text-[#091540] sm:text-5xl">
          Mari Berkolaborasi Menghadirkan Dampak Bersama
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Baik sebagai mitra program, sponsor korporasi, komunitas relawan, maupun institusi
          pendidikan — tim Muda Movement siap terhubung dengan Anda.
        </p>
      </div>

      {/* Main Connect Card (exact match to screenshot) */}
      <section className="mt-8">
        <ConnectCard />
      </section>

      {/* 4 Steps Collaboration */}
      <section className="mt-16">
        <h2 className="font-serif-display text-3xl text-[#091540]">Alur Kolaborasi</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLAB_STEPS.map((st) => (
            <div key={st.step} className="muda-card rounded-2xl p-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-xs font-bold text-[#01ABEF]">
                {st.step}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{st.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partnership Types + Interactive Form */}
      <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-serif-display text-3xl text-[#091540]">Pilihan Kemitraan</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {COLLAB_TYPES.map((ct) => (
              <button
                key={ct.id}
                type="button"
                onClick={() => setSelectedType(ct.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedType === ct.id
                    ? 'bg-[#091540] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#01ABEF]'
                }`}
              >
                {ct.label}
              </button>
            ))}
          </div>

          <div className="muda-card mt-5 rounded-3xl p-6 sm:p-7">
            <h3 className="text-lg font-bold text-[#091540]">{activeCollab.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeCollab.desc}</p>
            <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
              {activeCollab.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05CB8F]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Message Form */}
        <div className="lg:col-span-6">
          <div className="muda-card rounded-3xl p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl text-[#091540]">Kirim Pesan Cepat</h2>
            <p className="mt-1 text-xs text-slate-500">
              Pesan akan diteruskan langsung ke WhatsApp resmi Muda Movement ({CONTACT.whatsappDisplay}).
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-slate-700">
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F9FB] px-3.5 py-2.5 text-sm outline-none focus:border-[#01ABEF] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="org" className="block text-xs font-semibold text-slate-700">
                    Instansi / Komunitas / Sekolah
                  </label>
                  <input
                    id="org"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Opsional"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F9FB] px-3.5 py-2.5 text-sm outline-none focus:border-[#01ABEF] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="topic" className="block text-xs font-semibold text-slate-700">
                    Topik
                  </label>
                  <select
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F9FB] px-3.5 py-2.5 text-sm outline-none focus:border-[#01ABEF] focus:bg-white"
                  >
                    <option>Kolaborasi Program</option>
                    <option>Donasi &amp; Relawan KEPALIN</option>
                    <option>Informasi Learning Camp (Kolaborasi MAI Institute)</option>
                    <option>Minat Peluncuran RISE DREAM (Coming Soon)</option>
                    <option>Kemitraan CSR / Sponsor</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="msg" className="block text-xs font-semibold text-slate-700">
                  Pesan Anda
                </label>
                <textarea
                  id="msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat kebutuhan kolaborasi atau pertanyaan Anda..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F7F9FB] px-3.5 py-2.5 text-sm outline-none focus:border-[#01ABEF] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="btn-muda-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Send className="h-4 w-4" />
                Kirim via WhatsApp
              </button>

              {submitted && (
                <p className="text-center text-xs font-medium text-emerald-700">
                  Terima kasih! Jendela WhatsApp telah disiapkan dengan ringkasan pesan Anda.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
