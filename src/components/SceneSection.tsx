import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface SceneSectionProps {
  lang: Lang;
}

export const SceneSection: React.FC<SceneSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].scene;

  return (
    <section className="flash-grain bg-[#F2F0EB] py-20 text-[#070708] sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.03em] [overflow-wrap:anywhere]">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-[1.55] text-[#4E4C49]">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="hidden grid-cols-12 border-b border-[#070708]/24 pb-3 text-[0.8rem] font-medium text-[#4E4C49] sm:grid">
              <span className="col-span-5">{t.colVenue}</span>
              <span className="col-span-4">{t.colRole}</span>
              <span className="col-span-3 text-right">{t.colHandle}</span>
            </div>

            <ul className="m-rows divide-y divide-[#070708]/14 border-b border-[#070708]/14">
              {BARBER_CONFIG.sceneCredits.map((credit) => (
                <li
                  key={credit.handle}
                  className="m-row grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-display text-[0.98rem] font-medium text-[#070708] sm:col-span-5">
                    {credit.label}
                  </span>
                  <span className="text-[0.92rem] text-[#4E4C49] sm:col-span-4">
                    {credit.role[lang]}
                  </span>
                  <a
                    href={`https://www.instagram.com/${credit.handle.replace('@', '')}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="m-line justify-self-start break-all text-[0.9rem] text-[#42403C] transition-colors hover:text-[#A61720] sm:col-span-3 sm:justify-self-end"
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
