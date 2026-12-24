import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { AsymmetricSigilSpine } from './CyberSigilInk';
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

  // Imperfect-to-perfect: two ink plates start offset & tilted, locking cleanly into register on scroll
  const inkAX = useTransform(scrollYProgress, [0.08, 0.52], ['-4.5%', '0%']);
  const inkBX = useTransform(scrollYProgress, [0.08, 0.52], ['4.5%', '0%']);
  const plateRotate = useTransform(scrollYProgress, [0.08, 0.52], [1.8, 0]);

  return (
    <section
      ref={sectionRef}
      className="flash-grain relative overflow-hidden bg-[#F2F0EB] py-20 text-[#070708] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative border border-[#070708]/16 p-6 sm:p-10 lg:p-16">
          <span aria-hidden="true" className="absolute -left-px -top-px h-3.5 w-3.5 border-l border-t border-[#A61720]" />
          <span aria-hidden="true" className="absolute -right-px -top-px h-3.5 w-3.5 border-r border-t border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r border-[#A61720]" />

          {/* Organic cybersigilism thorn spine drawing down the center */}
          <AsymmetricSigilSpine
            progress={scrollYProgress}
            className="absolute left-[54%] top-6 hidden h-[90%] w-32 -translate-x-1/2 opacity-90 lg:block"
          />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Two-ink print plate straightening into alignment on scroll */}
            <figure className="lg:col-span-5">
              <motion.div
                style={reduced ? undefined : { rotate: plateRotate }}
                className="mx-auto max-w-[430px] border border-[#070708]/22 bg-[#F2F0EB] p-2 lg:mx-0"
              >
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
              </motion.div>
              <figcaption className="mt-4 text-[0.85rem] text-[#42403C]">
                {t.caption}
              </figcaption>
            </figure>

            {/* Minimal high-impact statement */}
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-display text-[clamp(2rem,4.4vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#070708] [overflow-wrap:anywhere]">
                {t.headingLead}
                <br />
                <span className="font-serif text-[1.24em] font-normal italic tracking-normal text-[#A61720]">
                  {t.headingAccent}
                </span>
              </h2>

              <p className="mt-6 max-w-[36ch] text-[1.08rem] leading-[1.55] text-[#262523]">
                {t.body}
              </p>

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
