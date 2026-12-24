import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

interface StudioInfoSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const StudioInfoSection: React.FC<StudioInfoSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].studioInfo;

  return (
    <section
      id="hours"
      className="flash-grain bg-[#F2F0EB] py-20 text-[#070708] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-none tracking-[-0.03em]">
              {t.heading}
            </h2>
            <dl className="mt-8 divide-y divide-[#070708]/16 border-y border-[#070708]/16">
              {BARBER_CONFIG.hours.map((row) => (
                <div
                  key={row.days.en}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 text-[0.975rem]"
                >
                  <dt className="font-medium text-[#070708]">{row.days[lang]}</dt>
                  <dd className="tabular-nums text-[#42403C]">
                    {typeof row.time === 'string' ? row.time : row.time[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            <p className="max-w-[38ch] text-[1.05rem] leading-[1.55] text-[#262523]">
              {t.locationBody}
            </p>

            <div className="flex flex-wrap gap-6">
              <a
                href={BARBER_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="m-line text-[0.975rem] font-medium text-[#070708] hover:text-[#A61720]"
              >
                {BARBER_CONFIG.brand.handle}
              </a>
              <a
                href={BARBER_CONFIG.brand.personalInstagramUrl}
                target="_blank"
                rel="noreferrer"
                className="m-line text-[0.975rem] font-medium text-[#42403C] hover:text-[#A61720]"
              >
                {BARBER_CONFIG.brand.personalHandle}
              </a>
            </div>

            <div className="pt-2">
              <RollButton variant="dark" onClick={onOpenBooking}>
                {t.bookCta}
              </RollButton>
            </div>

            <p className="text-[0.8rem] text-[#4E4C49]">{t.demoNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
