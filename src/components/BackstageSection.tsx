import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { BookingMode, Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { BackstageSigilBridge, SigilDividerFiligree } from './CyberSigilInk';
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

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="vip"
      ref={ref}
      className="bg-[#101012] py-20 text-[#F2F0EB] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SigilDividerFiligree tone="dark" className="mb-12 h-10 sm:mb-14 sm:h-12" />

        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.9rem)] font-semibold leading-none tracking-[-0.035em]">
            {t.heading}
          </h2>
          <BackstageSigilBridge className="hidden h-9 w-44 sm:block" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Slightly tilted parallax backstage tools frame */}
          <div className="relative overflow-hidden border border-[#B8B9BE]/28 bg-[#070708] lg:col-span-5 lg:-rotate-[1deg]">
            <motion.img
              src="/images/studio-backstage.jpg"
              alt={t.vipTitle}
              width={1152}
              height={864}
              style={reduced ? undefined : { y: imgY, scale: 1.14 }}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          {/* Staggered contrasting Flash-Paper vs Carbon/Oxblood panels */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="flash-grain flex flex-col justify-between border border-[#070708]/20 p-7 text-[#070708] lg:-translate-y-4">
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {t.studioTitle}
                </h3>
                <ul className="mt-6 space-y-3 text-[0.95rem] text-[#1C1B19]">
                  {t.studioFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#070708]/14 pb-3">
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

            <div className="flex flex-col justify-between border border-[#B8B9BE]/25 border-t-2 border-t-[#D42A35] bg-[#070708] p-7 text-[#F2F0EB] lg:translate-y-4">
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {t.vipTitle}
                </h3>
                <ul className="mt-6 space-y-3 text-[0.95rem] text-[#E6E4DF]">
                  {t.vipFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#F2F0EB]/12 pb-3">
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
