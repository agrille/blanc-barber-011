import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import type { BookingMode, Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { CyberSigil3DCanvas } from './CyberSigil3DCanvas';
import { SigilDividerFiligree } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface BackstageSectionProps {
  lang: Lang;
  onOpenBooking: (mode: BookingMode) => void;
}

export const BackstageSection: React.FC<BackstageSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].backstage;
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      id="vip"
      ref={ref}
      className="bg-[#101012] py-20 text-[#F2F0EB] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SigilDividerFiligree tone="dark" className="mb-12 h-10 sm:mb-14 sm:h-12" />

        <h2 className="font-display text-[clamp(2rem,4.5vw,3.9rem)] font-semibold leading-none tracking-[-0.035em]">
          {t.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* 3D math-based cybersigilism sculpture panel (NO studio photo!) */}
          <div className="relative h-[300px] overflow-hidden border border-[#B8B9BE]/25 bg-[#070708] sm:h-[360px] lg:col-span-5 lg:h-[420px]">
            <CyberSigil3DCanvas variant="section" progress={scrollYProgress} />
            <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#D42A35]" />
            <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#D42A35]" />
          </div>

          {/* Staggered Flash-Paper vs Carbon/Oxblood cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="flash-grain flex flex-col justify-between border border-[#070708]/20 p-7 text-[#070708] lg:-translate-y-4">
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {t.privateTitle}
                </h3>
                <ul className="mt-6 space-y-3 text-[0.95rem] text-[#1C1B19]">
                  {t.privateFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#070708]/14 pb-3">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <RollButton variant="dark" onClick={() => onOpenBooking('private')}>
                  {t.bookPrivate}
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
