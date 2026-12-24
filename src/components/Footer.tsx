import React from 'react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="dark-zone bg-[#0E0C0B] text-[#F2EFE9] py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-[#F2EFE9]/14 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4">
            {/* Single subtle fine-line ink cross mark — only decorative ink accent on the page */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="mt-1 shrink-0 text-[#F2EFE9]/75"
            >
              <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1" />
              <circle cx="12" cy="12" r="2" fill="#8B1E24" />
            </svg>
            <div>
              <p className="text-[1.25rem] font-[660] tracking-[-0.025em]">Blanc 011</p>
              <p className="mt-1 max-w-[36ch] text-[0.9375rem] text-[#A8A29A]">
                {t.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={BARBER_CONFIG.brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[0.9rem] text-[#D7D2CB] hover:text-white"
            >
              {BARBER_CONFIG.brand.handle}
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="ts-button ts-button-light"
            >
              {t.book}
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 text-[0.8125rem] text-[#A8A29A] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <div className="flex items-center gap-4">
            {(['es', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onToggleLang(code)}
                className={`uppercase transition-colors ${
                  lang === code ? 'text-[#F2EFE9] font-medium' : 'text-[#A8A29A] hover:text-[#F2EFE9]'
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
