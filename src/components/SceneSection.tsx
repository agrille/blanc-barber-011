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
          <div className="lg:col-span-3">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
              {t.heading}
            </h2>
          </div>

          <ul className="m-rows divide-y divide-[#070708]/16 border-y border-[#070708]/16 lg:col-span-8 lg:col-start-5">
            {BARBER_CONFIG.sceneCredits.map((credit, idx) => (
              <li
                key={credit.handle}
                className="group m-row relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-all duration-300 ease-out hover:pl-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 h-px w-0 -translate-y-1/2 bg-[#A61720] transition-all duration-300 ease-out group-hover:w-3.5"
                />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span
                    className={
                      idx % 2 === 0
                        ? 'font-display text-[clamp(1.15rem,2.2vw,1.8rem)] font-semibold tracking-[-0.025em] text-[#070708]'
                        : 'font-serif text-[clamp(1.5rem,2.8vw,2.35rem)] italic text-[#070708]'
                    }
                  >
                    {credit.label}
                  </span>
                  <span className="hidden text-[0.78rem] font-medium text-[#A61720] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline">
                    {credit.role[lang]}
                  </span>
                </div>
                <a
                  href={`https://www.instagram.com/${credit.handle.replace('@', '')}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="m-line break-all text-[0.9rem] text-[#42403C] transition-colors hover:text-[#A61720]"
                >
                  {credit.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
