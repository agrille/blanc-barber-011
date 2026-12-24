import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { BookingMode, Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

interface BackstageSectionProps {
  lang: Lang;
  onOpenBooking: (mode: BookingMode) => void;
}

export const BackstageSection: React.FC<BackstageSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].backstage;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      id="vip"
      ref={ref}
      className="border-t border-[#F2F0EB]/12 bg-[#101012] py-20 text-[#F2F0EB] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.03em] [overflow-wrap:anywhere]">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-[1rem] leading-[1.58] text-[#B8B9BE] lg:col-span-5">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Parallax backstage tools photo */}
          <div className="relative overflow-hidden border border-[#B8B9BE]/25 bg-[#070708] lg:col-span-5">
            <motion.img
              src="/images/studio-backstage.jpg"
              alt={t.vipTitle}
              width={1152}
              height={864}
              style={reduced ? undefined : { y: imgY, scale: 1.12 }}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          {/* Contrasting Flash-Paper vs Carbon/Oxblood option panels */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {/* Private Studio (Flash Paper) */}
            <div className="flash-grain flex flex-col justify-between border border-[#070708]/20 p-7 text-[#070708]">
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {t.studioTitle}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.55] text-[#2F2E2B]">
                  {t.studioBody}
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9rem] text-[#1C1B19]">
                  {t.studioFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#070708]/14 pb-2.5">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <RollButton variant="dark" onClick={() => onOpenBooking('studio')}>
                  {t.bookStudio}
                </RollButton>
              </div>
            </div>

            {/* VIP & Backstage (Pitch Black + Oxblood top needle) */}
            <div className="flex flex-col justify-between border border-[#B8B9BE]/25 border-t-2 border-t-[#A61720] bg-[#070708] p-7 text-[#F2F0EB]">
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {t.vipTitle}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.55] text-[#B8B9BE]">
                  {t.vipBody}
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9rem] text-[#E6E4DF]">
                  {t.vipFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#F2F0EB]/12 pb-2.5">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <RollButton variant="oxblood" onClick={() => onOpenBooking('vip')}>
                  {t.bookVip}
                </RollButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
