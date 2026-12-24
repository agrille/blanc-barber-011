import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { FooterSigilMark, SigilDividerFiligree } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface FooterProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#070708] py-14 text-[#F2F0EB] sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SigilDividerFiligree tone="dark" className="mb-10 h-10 sm:h-12" />

        <div className="flex flex-col gap-8 border-b border-[#F2F0EB]/14 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <FooterSigilMark size={54} className="shrink-0 text-[#F2F0EB]" />
            <p className="font-display text-[1.25rem] font-semibold tracking-[-0.03em]">
              Andrew{' '}
              <span className="font-serif italic font-normal text-[#D42A35]">Blanc</span>
            </p>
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
