import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BookingMode, Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface BackstageSectionProps {
  lang: Lang;
  onOpenBooking: (mode: BookingMode) => void;
}

export const BackstageSection: React.FC<BackstageSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].backstage;
  const reduced = useReducedMotion();

  return (
    <section id="vip" className="dark-zone bg-[#0E0C0B] text-[#F2EFE9] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="ts-title text-[clamp(1.85rem,5vw,4.5rem)] leading-[1.01] tracking-[-0.028em] [text-wrap:balance] [overflow-wrap:anywhere]">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-[1.02rem] leading-[1.55] text-[#C8C2B9] lg:col-span-5">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Studio image anchor */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-[#181513] lg:col-span-5"
          >
            <img
              src="/images/studio-backstage.jpg"
              alt={t.vipTitle}
              width={1152}
              height={864}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </motion.div>

          {/* Two contrasting options separated by clean hairlines */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-7 lg:gap-12">
            {/* Private Studio */}
            <div className="flex flex-col justify-between border-t border-[#F2EFE9]/20 pt-7">
              <div>
                <h3 className="text-[1.5rem] font-[620] tracking-[-0.02em] text-[#F2EFE9]">
                  {t.studioTitle}
                </h3>
                <p className="mt-3 text-[0.975rem] leading-[1.55] text-[#BEB7AE]">
                  {t.studioBody}
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-[#E3DED6]">
                  {t.studioFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#F2EFE9]/10 pb-2.5">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenBooking('studio')}
                  className="ts-button ts-button-outline-light"
                >
                  {t.bookStudio}
                </button>
              </div>
            </div>

            {/* VIP & Backstage */}
            <div className="flex flex-col justify-between border-t border-[#8B1E24] pt-7">
              <div>
                <h3 className="text-[1.5rem] font-[620] tracking-[-0.02em] text-[#F2EFE9]">
                  {t.vipTitle}
                </h3>
                <p className="mt-3 text-[0.975rem] leading-[1.55] text-[#BEB7AE]">
                  {t.vipBody}
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-[#E3DED6]">
                  {t.vipFacts.map((fact) => (
                    <li key={fact} className="border-b border-[#F2EFE9]/10 pb-2.5">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenBooking('vip')}
                  className="ts-button ts-button-light"
                >
                  {t.bookVip}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
