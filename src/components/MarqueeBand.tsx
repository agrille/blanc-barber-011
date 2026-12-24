import React from 'react';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RazorStar } from './TattooOrnaments';

export const MarqueeBand: React.FC<{ lang: Lang }> = ({ lang }) => {
  const items = TRANSLATIONS[lang].marquee;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative bg-[#0A0A0A] text-[#F3F1EC] border-y border-[#F3F1EC]/15 py-4 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="marquee-track flex items-center gap-10">
        {repeated.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span
              className={`font-display text-2xl md:text-3xl tracking-[0.06em] uppercase ${
                idx % 2 === 1 ? 'editorial-outline-light' : ''
              }`}
            >
              {word}
            </span>
            <RazorStar className="w-4 h-4 text-[#C81E1E]" filled />
          </div>
        ))}
      </div>
    </div>
  );
};
