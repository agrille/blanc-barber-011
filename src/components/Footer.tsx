import React from 'react';
import { ArrowUpRight, Instagram, MessageCircle, Send } from 'lucide-react';
import {
  BARBER_CONFIG,
  buildTelegramUrl,
  buildWhatsAppUrl,
  type Lang,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { SigilDivider } from './TattooOrnaments';

interface FooterProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].footer;
  const quickMsg =
    lang === 'es'
      ? 'Hola Andrew! Quiero consultar disponibilidad para un corte en BLANC 011.'
      : 'Hey Andrew! Checking availability for a cut at BLANC 011.';

  return (
    <>
      <footer className="bg-[#0A0A0A] text-[#F3F1EC] pt-16 pb-28 md:pb-12 border-t border-[#F3F1EC]/10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F3F1EC]/15">
            <div className="md:col-span-6">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#C81E1E]">
                {BARBER_CONFIG.brand.city.toUpperCase()} · {BARBER_CONFIG.brand.coordinates}
              </p>
              <p className="mt-3 text-sm md:text-base text-[#F3F1EC]/75 max-w-md leading-relaxed">
                {t.tagline}
              </p>
              <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-[#F3F1EC]/45">
                {t.configNote}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-8 md:gap-14">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#F3F1EC]/45 mb-3">
                  INSTAGRAM
                </p>
                <div className="flex flex-col gap-2 font-mono text-xs">
                  <a
                    href={BARBER_CONFIG.brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#C81E1E] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    {BARBER_CONFIG.brand.handle}
                  </a>
                  <a
                    href={BARBER_CONFIG.brand.personalInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#C81E1E] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    {BARBER_CONFIG.brand.personalHandle}
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#F3F1EC]/45 mb-3">
                  {t.directLine}
                </p>
                <div className="flex flex-col gap-2 font-mono text-xs">
                  <a
                    href={buildWhatsAppUrl(quickMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#22C55E] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={buildTelegramUrl(quickMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>

          <SigilDivider light className="my-10" />

          {/* Edge-to-edge Bershka Wordmark */}
          <div className="overflow-hidden select-none text-center">
            <p className="font-display text-[clamp(4.4rem,18vw,15rem)] leading-[0.82] tracking-[-0.03em] text-[#F3F1EC] uppercase">
              BLANC 011
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-[#F3F1EC]/10 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-[#F3F1EC]/45">
            <span>{t.rights}</span>
            <span>{BARBER_CONFIG.brand.barberName.toUpperCase()}</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#0A0A0A]/92 backdrop-blur-md border-t border-[#F3F1EC]/15">
        <button
          type="button"
          onClick={onOpenBooking}
          className="w-full py-3.5 px-5 bg-[#C81E1E] text-[#F3F1EC] font-mono text-xs font-semibold tracking-[0.2em] flex items-center justify-between"
        >
          <span>{t.stickyBook}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
};
