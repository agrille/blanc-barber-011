import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { HeroCyberSigil } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface HeroSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].hero;
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Kinetic split headline parts smoothly outward as portrait scales up
  const leftX = useTransform(scrollYProgress, [0, 0.85], ['0vw', '-22vw']);
  const rightX = useTransform(scrollYProgress, [0, 0.85], ['0vw', '22vw']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.85, 0.12]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.38]);
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.38], [1, 0]);
  const bottomY = useTransform(scrollYProgress, [0, 0.38], [0, 28]);

  return (
    <section
      id="top"
      ref={trackRef}
      className={`relative bg-[#070708] text-[#F2F0EB] ${
        reduced ? '' : 'lg:h-[165vh]'
      }`}
    >
      {/* Desktop sticky kinetic campaign stage */}
      <div
        className={`relative flex flex-col justify-between overflow-hidden px-5 pt-[92px] pb-10 sm:px-8 lg:px-12 ${
          reduced
            ? 'min-h-[90svh] pb-14'
            : 'min-h-[92svh] lg:sticky lg:top-0 lg:h-screen lg:min-h-[680px] lg:pt-[86px] lg:pb-9'
        }`}
      >
        {/* Scroll-drawn single-needle fine-line filigree */}
        <HeroCyberSigil progress={scrollYProgress} />

        {/* Subtle flash-sheet top chrome hairline */}
        <div
          aria-hidden="true"
          className="relative z-10 hidden h-px w-full bg-gradient-to-r from-transparent via-[#B8B9BE]/25 to-transparent lg:block"
        />

        {/* Desktop split headline flanking centered portrait */}
        <div className="relative z-10 my-auto hidden w-full items-center justify-center gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] xl:gap-10">
          <motion.div
            style={reduced ? undefined : { x: leftX, opacity: titleOpacity }}
            className="text-right"
          >
            <h1 className="font-display text-[clamp(3.25rem,6.6vw,6.75rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-[#F2F0EB]">
              Blanc
            </h1>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={reduced ? undefined : { scale: portraitScale }}
            className="relative w-[clamp(240px,24vw,350px)] border border-[#B8B9BE]/35 bg-[#121215] p-1.5 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="overflow-hidden bg-[#161618]">
              <img
                src="/images/hero-portrait.jpg"
                alt={t.imageAltPortrait}
                width={864}
                height={1152}
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            {/* Fine-line registration corner ticks */}
            <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#A61720]" />
            <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t border-[#A61720]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l border-[#A61720]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#A61720]" />
          </motion.div>

          <motion.div
            style={reduced ? undefined : { x: rightX, opacity: titleOpacity }}
            className="text-left"
          >
            <span
              aria-hidden="true"
              className="block font-display text-[clamp(3.25rem,6.6vw,6.75rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#F2F0EB]"
            >
              011
            </span>
          </motion.div>
        </div>

        {/* Mobile / tablet clean poster layout */}
        <div className="relative z-10 flex flex-col gap-6 lg:hidden">
          <div className="pt-2">
            <h1 className="font-display text-[clamp(2.4rem,11.5vw,4.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-[#F2F0EB] [overflow-wrap:anywhere]">
              Blanc{' '}
              <span className="font-serif italic font-normal text-[#D42A35] tracking-normal">
                011
              </span>
            </h1>
            <p className="mt-4 max-w-[38ch] text-[1rem] leading-[1.52] text-[#C8C9CE]">
              {t.subtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <RollButton variant="oxblood" onClick={onOpenBooking}>
                {t.primaryCta}
              </RollButton>
              <a
                href="#cuts"
                className="m-line inline-flex min-h-[44px] items-center text-[0.95rem] font-medium text-[#F2F0EB]/90"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[390px] border border-[#B8B9BE]/30 bg-[#121215] p-1.5">
            <img
              src="/images/hero-portrait.jpg"
              alt={t.imageAltPortrait}
              width={864}
              height={1152}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Desktop bottom editorial strip (visible cleanly above the fold on load, fades on scroll) */}
        <motion.div
          style={reduced ? undefined : { opacity: bottomOpacity, y: bottomY }}
          className="relative z-10 hidden items-end justify-between gap-8 border-t border-[#F2F0EB]/14 pt-5 lg:flex"
        >
          <p className="max-w-[46ch] text-[0.975rem] leading-[1.5] text-[#C8C9CE]">
            {t.subtitle}
          </p>

          <div className="flex items-center gap-6 shrink-0">
            <a
              href="#cuts"
              className="m-line inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-[#F2F0EB]/88 hover:text-[#F2F0EB]"
            >
              {t.secondaryCta}
            </a>
            <RollButton variant="oxblood" onClick={onOpenBooking}>
              {t.primaryCta}
            </RollButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
