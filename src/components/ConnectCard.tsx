import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/mudaData';

export function ConnectCard() {
  return (
    <div className="muda-card rounded-[28px] p-8 sm:p-11 lg:p-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left column — faithful to user's reference screenshot */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-slate-600">We are ready to collaborate</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-[42px]">
            Let&apos;s Connect!
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
            Join us in unlocking the potential of Indonesia&apos;s next generation of leaders,
            innovators, and changemakers.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-muda-primary inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi via WhatsApp
            </a>
            <a
              href={CONTACT.emailUrl}
              className="btn-muda-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Kirim email
            </a>
          </div>
        </div>

        {/* Right column — exact contact rows from screenshot */}
        <div className="divide-y divide-slate-200/80 lg:col-span-7 lg:pl-6">
          <div className="grid grid-cols-[40px_100px_1fr] items-center gap-3 py-4 first:pt-0 sm:grid-cols-[44px_120px_1fr]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="text-sm text-slate-500">WhatsApp</span>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-slate-900 underline decoration-slate-400 underline-offset-4 transition hover:text-[#01ABEF] hover:decoration-[#01ABEF]"
            >
              {CONTACT.whatsappDisplay}
            </a>
          </div>

          <div className="grid grid-cols-[40px_100px_1fr] items-center gap-3 py-4 sm:grid-cols-[44px_120px_1fr]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Mail className="h-4 w-4" />
            </span>
            <span className="text-sm text-slate-500">Email</span>
            <a
              href={CONTACT.emailUrl}
              className="break-all text-sm font-medium text-slate-900 underline decoration-slate-400 underline-offset-4 transition hover:text-[#01ABEF] hover:decoration-[#01ABEF]"
            >
              {CONTACT.email}
            </a>
          </div>

          <div className="grid grid-cols-[40px_100px_1fr] items-center gap-3 py-4 sm:grid-cols-[44px_120px_1fr]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Instagram className="h-4 w-4" />
            </span>
            <span className="text-sm text-slate-500">Instagram</span>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-slate-900 underline decoration-slate-400 underline-offset-4 transition hover:text-[#01ABEF] hover:decoration-[#01ABEF]"
            >
              {CONTACT.instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-[40px_100px_1fr] items-start gap-3 py-4 last:pb-0 sm:grid-cols-[44px_120px_1fr]">
            <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="pt-1.5 text-sm text-slate-500">Alamat</span>
            <p className="pt-1 text-sm leading-relaxed text-slate-900">{CONTACT.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
