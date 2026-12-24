import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Instagram } from 'lucide-react';
import { BARBER_CONFIG, getNextAvailableSlot, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { CornerMarks, InkStamp, RazorStar } from './TattooOrnaments';

interface HeroProps {
  lang: Lang;
  onOpenBooking: (presetSlot?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].hero;
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const nextSlot = getNextAvailableSlot();

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative bg-[#F3F1EC] bg-grain pt-20 md:pt-24 pb-12 md:pb-16 overflow-x-clip border-b border-[#0A0A0A]/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Top editorial rail */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-[#0A0A0A]/15 font-mono text-[10px] md:text-[11px] tracking-[0.22em] text-[#0A0A0A]/70">
          <span className="inline-flex items-center gap-2">
            <RazorStar className="w-3 h-3 text-[#C81E1E]" filled />
            {t.eyebrow}
          </span>
          <span className="hidden sm:inline">{BARBER_CONFIG.brand.coordinates}</span>
          <a
            href={BARBER_CONFIG.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="IG"
            className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A] transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>{BARBER_CONFIG.brand.handle}</span>
          </a>
        </div>

        {/* Main Bershka Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left typography column */}
          <div className="lg:col-span-7 flex flex-col justify-between z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1 md:space-y-0"
            >
              <h1 className="font-display uppercase leading-[0.88] tracking-[-0.02em] text-[#0A0A0A]">
                <span className="block text-[clamp(3.6rem,11.5vw,8.6rem)]">
                  {t.titleLine1}
                </span>
                <span className="block text-[clamp(2.9rem,9.2vw,6.8rem)] editorial-outline">
                  {t.titleLine2}
                </span>
                <span className="block text-[clamp(3rem,9.6vw,7rem)] flex items-baseline gap-3">
                  <span>{t.titleLine3}</span>
                  <span className="inline-block w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#C81E1E] shrink-0 translate-y-[-0.1em]" />
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl"
            >
              <p className="text-sm md:text-[16px] leading-relaxed text-[#0A0A0A]/80 font-sans">
                {t.manifesto}
              </p>

              {/* CTA cluster */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenBooking()}
                  data-cursor="BOOK"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#C81E1E] transition-colors duration-200 font-mono text-xs font-semibold tracking-[0.2em]"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>

                <a
                  href="#services"
                  data-cursor="MENU"
                  className="inline-flex items-center gap-2 px-6 py-4 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1EC] transition-colors duration-200 font-mono text-xs font-medium tracking-[0.2em]"
                >
                  <span>{t.secondaryCta}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>

              {/* Live Next Slot Pill */}
              <button
                type="button"
                onClick={() => onOpenBooking(nextSlot.slot)}
                data-cursor="SLOT"
                className="mt-7 inline-flex items-center gap-3 px-4 py-2.5 border border-[#0A0A0A]/20 bg-[#E5E1D8]/60 hover:border-[#0A0A0A] transition-colors group"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C81E1E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C81E1E]" />
                </span>
                <span className="font-mono text-[10px] md:text-[11px] tracking-[0.16em] text-[#0A0A0A]/75">
                  {t.nextSlotLabel}:{' '}
                  <strong className="text-[#0A0A0A] font-semibold">
                    {t.today} {nextSlot.slot}
                  </strong>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0A0A0A]/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Right editorial portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-[460px] lg:max-w-none mx-auto overflow-hidden border border-[#0A0A0A]/20 bg-[#E5E1D8]">
              <motion.img
                src="/images/hero-portrait.jpg"
                alt="BLANC 011 — Andrew Blanco Editorial Cut"
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent pointer-events-none" />
              <CornerMarks light />

              {/* Vertical side micro tag */}
              <div className="hidden sm:block absolute top-6 right-3 writing-vertical font-mono text-[10px] tracking-[0.26em] text-[#F3F1EC]/90 mix-blend-difference">
                EDITION 011 / 2026
              </div>

              {/* Bottom spec strip inside frame */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between gap-3">
                <div className="text-[#F3F1EC]">
                  <p className="font-mono text-[10px] tracking-[0.22em] opacity-85">
                    {BARBER_CONFIG.brand.city.toUpperCase()}
                  </p>
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] mt-0.5">
                    {t.specLine}
                  </p>
                </div>
                <span className="font-display text-2xl leading-none text-[#F3F1EC] opacity-90">
                  011
                </span>
              </div>
            </div>

            {/* Rotating fine-line tattoo stamp floating bottom-left */}
            <div className="absolute -bottom-8 -left-6 md:-left-10 bg-[#F3F1EC] rounded-full p-1 border border-[#0A0A0A]/15 shadow-sm hidden sm:block">
              <InkStamp text={t.stampText} className="w-28 h-28 md:w-32 md:h-32" />
            </div>
          </motion.div>
        </div>

        {/* Bottom mini scroll indicator */}
        <div className="mt-12 md:mt-14 pt-4 border-t border-[#0A0A0A]/10 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#0A0A0A]/55">
          <span>WHATSAPP + TELEGRAM BOOKING</span>
          <a href="#lookbook" className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A] transition-colors">
            <span>{t.scrollHint}</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
