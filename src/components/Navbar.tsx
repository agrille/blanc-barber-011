import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarCheck, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RazorStar } from './TattooOrnaments';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  onOpenBooking: () => void;
  onOpenMyBookings: () => void;
  bookingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onOpenBooking,
  onOpenMyBookings,
  bookingCount,
}) => {
  const t = TRANSLATIONS[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#lookbook', label: t.lookbook },
    { href: '#services', label: t.services },
    { href: '#backstage', label: t.backstage },
    { href: '#studio', label: t.studio },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F3F1EC]/92 backdrop-blur-md border-b border-[#0A0A0A]/15'
          : 'bg-[#F3F1EC]/80 backdrop-blur-sm border-b border-[#0A0A0A]/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand mark */}
        <a
          href="#top"
          data-cursor="011"
          className="flex items-center gap-2 group shrink-0"
        >
          <RazorStar className="w-3.5 h-3.5 text-[#0A0A0A] group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-display text-xl md:text-2xl tracking-tight leading-none text-[#0A0A0A]">
            BLANC
          </span>
          <span className="font-mono text-[11px] font-medium px-1.5 py-0.5 border border-[#0A0A0A]/25 text-[#0A0A0A] leading-none">
            011
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="GO"
              className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#0A0A0A]/75 hover:text-[#0A0A0A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#0A0A0A] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 md:gap-3">
          {/* ES / EN switcher */}
          <div
            className="flex items-center border border-[#0A0A0A]/20 p-0.5 bg-[#F3F1EC]"
            role="group"
            aria-label="Language switcher"
          >
            {(['es', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onToggleLang(code)}
                data-cursor={code.toUpperCase()}
                className={`px-2 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                  lang === code
                    ? 'bg-[#0A0A0A] text-[#F3F1EC]'
                    : 'text-[#0A0A0A]/60 hover:text-[#0A0A0A]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* My bookings badge */}
          {bookingCount > 0 && (
            <button
              type="button"
              onClick={onOpenMyBookings}
              data-cursor="PASS"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#0A0A0A]/25 hover:border-[#0A0A0A] text-[#0A0A0A] font-mono text-[10px] font-medium tracking-[0.15em] transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{t.myBookings}</span>
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#C81E1E] text-[#F3F1EC] text-[9px] font-bold">
                {bookingCount}
              </span>
            </button>
          )}

          {/* Primary Book button */}
          <button
            type="button"
            onClick={onOpenBooking}
            data-cursor="BOOK"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#C81E1E] transition-colors duration-200 font-mono text-[11px] font-semibold tracking-[0.18em] shrink-0"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
            </span>
            <span>{t.book}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#0A0A0A]/20 text-[#0A0A0A]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#0A0A0A] text-[#F3F1EC] border-t border-[#F3F1EC]/10"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-[#F3F1EC]/10 font-display text-2xl tracking-wide"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#F3F1EC]/45">0{idx + 1}</span>
                </a>
              ))}
              {bookingCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenMyBookings();
                  }}
                  className="flex items-center justify-between py-2 border-b border-[#F3F1EC]/10 font-mono text-xs tracking-[0.2em] text-[#F3F1EC]/85"
                >
                  <span>{t.myBookings}</span>
                  <span className="px-2 py-0.5 bg-[#C81E1E] text-[#F3F1EC] text-[10px]">
                    {bookingCount}
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
