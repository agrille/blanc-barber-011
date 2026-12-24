import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface SceneSectionProps {
  lang: Lang;
}

export const SceneSection: React.FC<SceneSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].scene;

  return (
    <section className="bg-[#F4F2EE] text-[#141210] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="ts-title text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.025em]">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-[34ch] text-[0.975rem] leading-[1.55] text-[#5D5852]">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="hidden grid-cols-12 border-b border-[#141210]/20 pb-3 text-[0.8125rem] font-medium text-[#5D5852] sm:grid">
              <span className="col-span-5">{t.colVenue}</span>
              <span className="col-span-4">{t.colRole}</span>
              <span className="col-span-3 text-right">{t.colHandle}</span>
            </div>

            <ul className="divide-y divide-[#141210]/12 border-b border-[#141210]/12">
              {BARBER_CONFIG.sceneCredits.map((credit) => (
                <li
                  key={credit.handle}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="text-[1.05rem] font-[580] text-[#141210] sm:col-span-5">
                    {credit.label}
                  </span>
                  <span className="text-[0.9375rem] text-[#5D5852] sm:col-span-4">
                    {credit.role[lang]}
                  </span>
                  <a
                    href={`https://www.instagram.com/${credit.handle.replace('@', '')}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.9rem] text-[#5D5852] transition-colors hover:text-[#141210] sm:col-span-3 sm:text-right"
                  >
                    {credit.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
