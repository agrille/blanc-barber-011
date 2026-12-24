import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = [
    { href: '#cuts', label: t.cuts },
    { href: '#services', label: t.services },
    { href: '#vip', label: t.vip },
    { href: '#hours', label: t.hours },
  ];

  const surfaceClass = scrolled
    ? 'bg-[#F4F2EE] text-[#141210] border-b border-[#141210]/15'
    : 'bg-[#0E0C0B] text-[#F2EFE9] border-b border-[#F2EFE9]/12';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${surfaceClass}`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand wordmark outside menu */}
          <a
            href="#top"
            rel="home"
            className="text-[1.125rem] font-[680] tracking-[-0.025em] whitespace-nowrap shrink-0"
          >
            Blanc 011
          </a>

          {/* Primary desktop nav links */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.95rem] font-medium opacity-80 transition-opacity hover:opacity-100 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Language switcher */}
            <div
              className={`hidden sm:flex items-center rounded-md border p-0.5 text-[0.8rem] font-medium ${
                scrolled ? 'border-[#141210]/15' : 'border-[#F2EFE9]/20'
              }`}
              role="group"
              aria-label="Language"
            >
              {(['es', 'en'] as Lang[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onToggleLang(code)}
                    className={`rounded-[4px] px-2.5 py-1 uppercase transition-colors ${
                      active
                        ? scrolled
                          ? 'bg-[#141210] text-[#F4F2EE]'
                          : 'bg-[#F2EFE9] text-[#0E0C0B]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {bookingCount > 0 && (
              <button
                type="button"
                onClick={onOpenMyBookings}
                className="hidden lg:inline-flex items-center text-[0.9rem] font-medium opacity-85 hover:opacity-100 whitespace-nowrap"
              >
                {t.myBookings} ({bookingCount})
              </button>
            )}

            <button
              type="button"
              onClick={onOpenBooking}
              className={`hidden sm:inline-flex items-center justify-center rounded-[6px] px-4 py-2 text-[0.9rem] font-medium transition-colors whitespace-nowrap ${
                scrolled
                  ? 'bg-[#141210] text-[#F4F2EE] hover:bg-[#2B2623]'
                  : 'bg-[#F2EFE9] text-[#0E0C0B] hover:bg-white'
              }`}
            >
              {t.book}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-width dropdown sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-40 border-b border-[#141210]/15 bg-[#F4F2EE] px-5 pb-7 pt-5 text-[#141210] shadow-lg md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#141210]/10">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-[1.1rem] font-medium"
                >
                  {item.label}
                </a>
              ))}
              {bookingCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenMyBookings();
                  }}
                  className="py-3.5 text-left text-[1.1rem] font-medium"
                >
                  {t.myBookings} ({bookingCount})
                </button>
              )}
            </nav>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center rounded-md border border-[#141210]/20 p-0.5 text-[0.85rem] font-medium">
                {(['es', 'en'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onToggleLang(code)}
                    className={`rounded-[4px] px-3 py-1.5 uppercase ${
                      lang === code ? 'bg-[#141210] text-[#F4F2EE]' : 'text-[#5D5852]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="ts-button ts-button-dark flex-1"
              >
                {t.book}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
