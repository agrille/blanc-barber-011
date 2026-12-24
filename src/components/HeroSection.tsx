import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].hero;
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="dark-zone relative bg-[#0E0C0B] text-[#F2EFE9] pt-[98px] pb-14 sm:pt-[118px] sm:pb-20 lg:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Taste Skill 'register' editorial header: dominant title + concise offer + action */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="ts-title text-[clamp(2.85rem,10vw,8.25rem)] leading-[0.94] tracking-[-0.03em] text-[#F2EFE9] break-words"
            >
              {t.title}
            </motion.h1>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-5 lg:col-span-5 lg:pb-2"
          >
            <p className="max-w-[40ch] text-[1.0625rem] leading-[1.52] text-[#D7D2CB] sm:text-[1.15rem]">
              {t.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="ts-button ts-button-light"
              >
                {t.primaryCta}
              </button>
              <a
                href="#cuts"
                className="group inline-flex min-h-[44px] items-center text-[0.95rem] font-medium text-[#F2EFE9]/90 transition-colors hover:text-white"
              >
                <span className="border-b border-[#F2EFE9]/45 pb-0.5 transition-colors group-hover:border-[#F2EFE9]">
                  {t.secondaryCta}
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Rock-solid overlapping two-photo composition inspired by Taste Skill 'register' */}
        <div className="relative mt-12 flex flex-col gap-5 sm:mt-14 lg:mt-16 lg:block">
          {/* Primary moody wide studio frame matching dark background edge */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-[#171412] lg:w-[76%]"
          >
            <img
              src="/images/studio-backstage.jpg"
              alt={t.imageAltMain}
              width={1152}
              height={864}
              className="aspect-[4/3] w-full object-cover lg:aspect-[16/10]"
            />
          </motion.div>

          {/* Secondary editorial portrait overlapping the bottom-right edge on desktop */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 overflow-hidden bg-[#E6E2DC] lg:absolute lg:right-0 lg:-bottom-16 lg:w-[30%] lg:max-w-[410px] lg:shadow-[0_28px_70px_rgba(0,0,0,0.5)]"
          >
            <img
              src="/images/hero-portrait.jpg"
              alt={t.imageAltPortrait}
              width={864}
              height={1152}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
