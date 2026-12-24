import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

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
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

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

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#F2F0EB]/12 bg-[#070708] text-[#F2F0EB]">
        <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            rel="home"
            className="font-display text-[0.95rem] font-semibold tracking-[-0.03em] text-[#F2F0EB] whitespace-nowrap shrink-0"
          >
            Blanc 011
          </a>

          <nav aria-label="Main" className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="m-line text-[0.92rem] font-medium text-[#F2F0EB]/82 transition-colors hover:text-[#F2F0EB] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className="hidden sm:flex items-center border border-[#F2F0EB]/20 p-0.5 text-[0.78rem] font-medium"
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
                    className={`px-2.5 py-1 uppercase transition-colors ${
                      active
                        ? 'bg-[#F2F0EB] text-[#070708]'
                        : 'text-[#B8B9BE] hover:text-[#F2F0EB]'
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
                className="m-line hidden lg:inline-flex items-center text-[0.88rem] font-medium text-[#F2F0EB]/85 hover:text-[#F2F0EB] whitespace-nowrap"
              >
                {t.myBookings} ({bookingCount})
              </button>
            )}

            <div className="hidden sm:block">
              <RollButton variant="light" size="sm" onClick={onOpenBooking}>
                {t.book}
              </RollButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center text-[#F2F0EB] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Razor-thin oxblood scroll-progress needle */}
        {!reduced && (
          <motion.div
            style={{ scaleX, transformOrigin: '0% 50%' }}
            aria-hidden="true"
            className="pointer-events-none h-[2px] w-full bg-[#A61720]"
          />
        )}
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-40 border-b border-[#F2F0EB]/15 bg-[#070708] px-5 pb-7 pt-4 text-[#F2F0EB] shadow-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#F2F0EB]/12">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 font-display text-[1rem] font-medium"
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
                  className="py-3.5 text-left font-display text-[1rem] font-medium"
                >
                  {t.myBookings} ({bookingCount})
                </button>
              )}
            </nav>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center border border-[#F2F0EB]/20 p-0.5 text-[0.82rem] font-medium">
                {(['es', 'en'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onToggleLang(code)}
                    className={`px-3 py-1.5 uppercase ${
                      lang === code ? 'bg-[#F2F0EB] text-[#070708]' : 'text-[#B8B9BE]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <RollButton
                variant="oxblood"
                size="md"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="flex-1"
              >
                {t.book}
              </RollButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
