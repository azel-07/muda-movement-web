import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, MessageCircle, Instagram, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../data/mudaData';
import { ChatWidget } from './ChatWidget';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/tentang', label: 'Tentang' },
  { to: '/program', label: 'Program' },
  { to: '/karya', label: 'Karya & Dokumen' },
  { to: '/kontak', label: 'Kontak' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      {/* Top Announcement Bar — echoing mudamovement.com */}
      <div className="bg-[#091540] px-4 py-2 text-center text-xs text-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>
            <strong className="font-semibold text-[#FFCC00]">Segera Hadir:</strong> Program{' '}
            <strong className="text-white">RISE DREAM</strong> (Coming Soon) &amp; Gerakan{' '}
            <strong className="text-white">KEPALIN</strong> Setiap Jumat di Bandung.
          </span>
          <Link
            to="/program/rise-dream"
            className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] underline underline-offset-2 hover:text-white"
          >
            Lihat Program
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <img
              src="/assets/brand/muda-logo.png"
              alt="Muda Movement Indonesia"
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-50 text-[#01ABEF]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-muda-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi via WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
            aria-label="Buka menu navigasi"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-sky-50 text-[#01ABEF]' : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-muda-primary mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4" />
                Konsultasi via WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src="/assets/brand/muda-logo.png"
                alt="Muda Movement Indonesia"
                className="h-9 w-auto object-contain"
              />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                MUDA Movement Indonesia adalah lembaga sosial pendidikan dan pelatihan pemuda dengan
                semangat <strong>Learning, Developing, Empowering</strong> — mewujudkan 10.000 mimpi
                anak Indonesia.
              </p>
              <p className="mt-3 text-xs text-slate-500">{CONTACT.legal}</p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram Muda Movement"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#01ABEF] hover:text-[#01ABEF]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Muda Movement"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#01ABEF] hover:text-[#01ABEF]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT.emailUrl}
                  aria-label="Email Muda Movement"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#01ABEF] hover:text-[#01ABEF]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-slate-900">Halaman</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition hover:text-[#01ABEF]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-slate-900">Program</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/program/kepalin" className="transition hover:text-[#01ABEF]">
                    KEPALIN
                  </Link>
                </li>
                <li>
                  <Link to="/program/learning-camp" className="transition hover:text-[#01ABEF]">
                    Learning Camp MAI 15
                  </Link>
                </li>
                <li>
                  <Link to="/program/rise-dream" className="transition hover:text-[#01ABEF]">
                    RISE DREAM (Coming Soon)
                  </Link>
                </li>
                <li>
                  <Link to="/karya" className="transition hover:text-[#01ABEF]">
                    Arsip Dokumen &amp; Karya
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-slate-900">Kontak Resmi</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#01ABEF]"
                  >
                    WA: {CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.emailUrl} className="hover:text-[#01ABEF]">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="text-xs leading-relaxed text-slate-500">{CONTACT.address}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 Muda Movement Indonesia. Learning, Developing, Empowering.</p>
            <div className="flex items-center gap-4">
              <a
                href={CONTACT.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#01ABEF]"
              >
                mudamovement.com
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#01ABEF]"
              >
                @mudamovement
              </a>
              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#01ABEF]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}
