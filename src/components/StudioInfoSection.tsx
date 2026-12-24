import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

interface StudioInfoSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const StudioInfoSection: React.FC<StudioInfoSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].contact;

  return (
    <section
      id="contact"
      className="flash-grain bg-[#F2F0EB] py-20 text-[#070708] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-none tracking-[-0.03em]">
              {t.heading}
            </h2>
            <p className="mt-6 max-w-[42ch] text-[1.08rem] leading-[1.58] text-[#262523]">
              {t.body}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            {/* ONLY @blanc.barber011 linked */}
            <div>
              <a
                href={BARBER_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="m-line font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[#070708] hover:text-[#A61720]"
              >
                {BARBER_CONFIG.brand.handle}
              </a>
            </div>

            <div className="pt-1">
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
