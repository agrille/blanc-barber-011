import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { SpineInkPath } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface CraftSectionProps {
  lang: Lang;
}

export const CraftSection: React.FC<CraftSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].craft;
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Two-pass ink plate slides subtly into exact register as you scroll through
  const inkAX = useTransform(scrollYProgress, [0.1, 0.55], ['-3.5%', '0%']);
  const inkBX = useTransform(scrollYProgress, [0.1, 0.55], ['3.5%', '0%']);

  return (
    <section
      ref={sectionRef}
      className="flash-grain relative overflow-hidden bg-[#F2F0EB] py-20 text-[#070708] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative border border-[#070708]/14 p-6 sm:p-10 lg:p-14">
          {/* Minimal 10px flash-sheet registration ticks */}
          <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#070708]" />
          <span aria-hidden="true" className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#070708]" />

          {/* Single-needle vertical spine tracing on scroll (desktop center gutter) */}
          <SpineInkPath
            progress={scrollYProgress}
            className="absolute left-1/2 top-8 hidden h-[85%] w-24 -translate-x-1/2 opacity-80 lg:block"
          />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Interactive two-ink oxblood skin fade plate */}
            <figure className="lg:col-span-5">
              <div className="mx-auto max-w-[440px] border border-[#070708]/20 bg-[#F2F0EB] p-2 lg:mx-0">
                <span
                  className="ts-ink ts-ink-pull"
                  role="img"
                  aria-label={t.caption}
                  style={
                    {
                      '--ts-print-a': '#070708',
                      '--ts-print-b': '#a61720',
                      '--ts-print-paper': '#f2f0eb',
                      aspectRatio: '3 / 4',
                    } as React.CSSProperties
                  }
                >
                  <motion.span
                    className="ink-layer ink-layer-a"
                    style={reduced ? undefined : { x: inkAX }}
                  >
                    <img src="/images/ink-a.webp" alt="" width={720} height={960} />
                  </motion.span>
                  <motion.span
                    className="ink-layer ink-layer-b"
                    style={reduced ? undefined : { x: inkBX }}
                  >
                    <img src="/images/ink-b.webp" alt="" width={720} height={960} />
                  </motion.span>
                </span>
              </div>
              <figcaption className="mt-4 max-w-[42ch] text-[0.85rem] leading-snug text-[#4E4C49]">
                {t.caption}
              </figcaption>
            </figure>

            {/* Expressive mixed display + serif italic statement */}
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#070708] [overflow-wrap:anywhere]">
                {t.headingLead}{' '}
                <span className="font-serif text-[1.22em] font-normal italic tracking-normal text-[#A61720]">
                  {t.headingAccent}
                </span>{' '}
                {t.headingTail}
              </h2>

              <p className="mt-6 max-w-[48ch] text-[1.03rem] leading-[1.62] text-[#262523]">
                {t.body}
              </p>

              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[#070708]/16 pt-6 sm:grid-cols-2">
                <p className="text-[0.9rem] leading-[1.5] text-[#4E4C49]">{t.noteOne}</p>
                <p className="text-[0.9rem] leading-[1.5] text-[#4E4C49]">{t.noteTwo}</p>
              </div>

              <div className="mt-9">
                <RollButton variant="dark" href="#services">
                  {t.cta}
                </RollButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
