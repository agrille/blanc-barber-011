import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { FooterSigilMark } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface FooterProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-[#F2F0EB]/12 bg-[#070708] py-14 text-[#F2F0EB] sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-[#F2F0EB]/14 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4">
            <FooterSigilMark size={42} className="shrink-0 text-[#F2F0EB]" />
            <div>
              <p className="font-display text-[1.2rem] font-semibold tracking-[-0.03em]">
                Blanc 011
              </p>
              <p className="mt-1 max-w-[36ch] text-[0.9375rem] text-[#B8B9BE]">
                {t.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={BARBER_CONFIG.brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="m-line text-[0.9rem] text-[#D7D8DC] hover:text-[#F2F0EB]"
            >
              {BARBER_CONFIG.brand.handle}
            </a>
            <RollButton variant="oxblood" onClick={onOpenBooking}>
              {t.book}
            </RollButton>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 text-[0.8125rem] text-[#9A9BA2] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <div className="flex items-center gap-4">
            {(['es', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onToggleLang(code)}
                className={`uppercase transition-colors ${
                  lang === code
                    ? 'font-medium text-[#F2F0EB]'
                    : 'text-[#8D8E94] hover:text-[#F2F0EB]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
