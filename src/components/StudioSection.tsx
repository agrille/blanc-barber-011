import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Lock, Sparkles } from 'lucide-react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { CornerMarks, InkStamp } from './TattooOrnaments';

interface StudioSectionProps {
  lang: Lang;
  onOpenBooking: (mode: 'studio' | 'vip') => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].studio;

  return (
    <section
      id="studio"
      className="bg-[#0A0A0A] bg-grain-dark text-[#F3F1EC] py-20 md:py-28 border-b border-[#F3F1EC]/15 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Top split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Atmospheric studio still life */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#F3F1EC]/20 bg-[#141416]">
              <img
                src="/images/studio-backstage.jpg"
                alt="BLANC 011 private barber station"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <CornerMarks light />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-[#0A0A0A]/85 border border-[#F3F1EC]/25 font-mono text-[10px] tracking-[0.2em]">
                  STATION 011 · {BARBER_CONFIG.brand.city.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="hidden sm:block absolute -top-9 -right-7 bg-[#0A0A0A] rounded-full p-1 border border-[#F3F1EC]/15">
              <InkStamp
                light
                text="STUDIO • VIP • BACKSTAGE • 011 • "
                className="w-24 h-24"
              />
            </div>
          </motion.div>

          {/* Info & privacy */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#C81E1E]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] uppercase">
              {t.title}
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#F3F1EC]/75 leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            <div className="mt-6 flex items-start gap-3 p-4 border border-[#F3F1EC]/15 bg-[#141416]">
              <Lock className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
              <p className="font-mono text-[11px] leading-relaxed text-[#F3F1EC]/80">
                {t.privacyNote}
              </p>
            </div>

            {/* Hours table */}
            <div className="mt-8">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#F3F1EC]/50 mb-3">
                {t.hoursTitle}
              </p>
              <div className="border-t border-[#F3F1EC]/15">
                {BARBER_CONFIG.hours.map((row) => (
                  <div
                    key={row.days.en}
                    className="flex items-center justify-between py-2.5 border-b border-[#F3F1EC]/15 font-mono text-xs"
                  >
                    <span className="text-[#F3F1EC]/80">{row.days[lang]}</span>
                    <span className="text-[#F3F1EC]">
                      {typeof row.time === 'string' ? row.time : row.time[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Two mode comparison cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Studio Card */}
          <div className="border border-[#F3F1EC]/20 bg-[#141416] p-7 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#F3F1EC]/60">
                {t.modes.studioTag}
              </span>
              <h3 className="mt-2 font-display text-3xl md:text-4xl uppercase">
                {t.modes.studioTitle}
              </h3>
              <p className="mt-2 text-sm text-[#F3F1EC]/70">{t.modes.studioDesc}</p>
              <ul className="mt-5 space-y-2.5">
                {t.modes.studioPerks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm text-[#F3F1EC]/85">
                    <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('studio')}
              data-cursor="STUDIO"
              className="w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#F3F1EC] text-[#0A0A0A] hover:bg-[#E5E1D8] transition-colors font-mono text-xs font-semibold tracking-[0.18em]"
            >
              <span>{t.bookNow}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* VIP Card */}
          <div className="border border-[#C81E1E]/70 bg-[#141416] p-7 md:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-[#C81E1E]">
                <Sparkles className="w-3 h-3" />
                {t.modes.vipTag}
              </span>
              <h3 className="mt-2 font-display text-3xl md:text-4xl uppercase">
                {t.modes.vipTitle}
              </h3>
              <p className="mt-2 text-sm text-[#F3F1EC]/70">{t.modes.vipDesc}</p>
              <ul className="mt-5 space-y-2.5">
                {t.modes.vipPerks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm text-[#F3F1EC]/85">
                    <Check className="w-4 h-4 text-[#C81E1E] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('vip')}
              data-cursor="VIP"
              className="relative z-10 w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#C81E1E] text-[#F3F1EC] hover:bg-[#a81818] transition-colors font-mono text-xs font-semibold tracking-[0.18em]"
            >
              <span>{t.bookNow}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
