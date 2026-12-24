import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface StudioInfoSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const StudioInfoSection: React.FC<StudioInfoSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].studioInfo;

  return (
    <section
      id="hours"
      className="bg-[#F4F2EE] text-[#141210] py-20 sm:py-28 border-t border-[#141210]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="ts-title text-[clamp(1.7rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.025em] [overflow-wrap:anywhere]">
          {t.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Opening hours */}
          <div className="lg:col-span-6">
            <h3 className="text-[1.05rem] font-[620] text-[#141210]">{t.hoursHeading}</h3>
            <dl className="mt-5 divide-y divide-[#141210]/14 border-y border-[#141210]/14">
              {BARBER_CONFIG.hours.map((row) => (
                <div
                  key={row.days.en}
                  className="flex items-baseline justify-between gap-4 py-4 text-[0.975rem]"
                >
                  <dt className="font-medium text-[#141210]">{row.days[lang]}</dt>
                  <dd className="tabular-nums text-[#5D5852]">
                    {typeof row.time === 'string' ? row.time : row.time[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Location, Instagram & Demo Notice */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:col-start-8">
            <div>
              <h3 className="text-[1.05rem] font-[620] text-[#141210]">{t.locationHeading}</h3>
              <p className="mt-3 max-w-[44ch] text-[0.975rem] leading-[1.6] text-[#35312D]">
                {t.locationBody}
              </p>

              <div className="mt-7">
                <h3 className="text-[1.05rem] font-[620] text-[#141210]">{t.socialHeading}</h3>
                <div className="mt-3 flex flex-wrap gap-6">
                  <a
                    href={BARBER_CONFIG.brand.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#141210]/40 pb-0.5 text-[0.975rem] font-medium hover:border-[#141210]"
                  >
                    {BARBER_CONFIG.brand.handle}
                  </a>
                  <a
                    href={BARBER_CONFIG.brand.personalInstagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#141210]/40 pb-0.5 text-[0.975rem] font-medium text-[#5D5852] hover:border-[#141210] hover:text-[#141210]"
                  >
                    {BARBER_CONFIG.brand.personalHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="ts-button ts-button-dark"
              >
                {t.bookCta}
              </button>
              <p className="max-w-[48ch] text-[0.8125rem] leading-[1.5] text-[#5D5852]">
                {t.demoNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
