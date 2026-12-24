import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BARBER_CONFIG,
  formatDateISO,
  getUpcomingDays,
  type BookingWindow,
  type Lang,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface QuickAvailabilitySectionProps {
  lang: Lang;
  onPickWindow: (dateISO: string, win: BookingWindow) => void;
}

export const QuickAvailabilitySection: React.FC<QuickAvailabilitySectionProps> = ({
  lang,
  onPickWindow,
}) => {
  const t = TRANSLATIONS[lang].availability;
  const reduced = useReducedMotion();
  const days = useMemo(() => getUpcomingDays(7), []);
  const [selectedDateISO, setSelectedDateISO] = useState<string>(() => formatDateISO(days[0]));

  return (
    <section
      id="availability"
      className="border-t border-[#F2F0EB]/12 bg-[#070708] py-20 text-[#F2F0EB] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
              {t.heading}
            </h2>
            <p className="mt-3 text-[0.95rem] text-[#B8B9BE]">{t.subtitle}</p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {days.map((day, idx) => {
                const iso = formatDateISO(day);
                const active = iso === selectedDateISO;
                const weekday =
                  idx === 0
                    ? t.today
                    : day
                        .toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
                          weekday: 'short',
                        })
                        .replace('.', '');
                const dayNum = day.getDate();
                const month = day
                  .toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
                    month: 'short',
                  })
                  .replace('.', '');

                return (
                  <motion.button
                    key={iso}
                    type="button"
                    whileTap={reduced ? undefined : { scale: 0.95 }}
                    onClick={() => setSelectedDateISO(iso)}
                    className={`shrink-0 min-w-[76px] border px-3 py-3 text-center transition-colors ${
                      active
                        ? 'border-[#A61720] bg-[#A61720] text-[#F2F0EB]'
                        : 'border-[#F2F0EB]/18 bg-transparent text-[#F2F0EB] hover:border-[#F2F0EB]/60'
                    }`}
                  >
                    <span className="block text-[0.75rem] capitalize opacity-80">{weekday}</span>
                    <span className="mt-0.5 block tabular-nums font-display text-[1.25rem] font-semibold leading-none">
                      {dayNum}
                    </span>
                    <span className="mt-1 block text-[0.7rem] capitalize opacity-70">{month}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Day window buttons (zero hardcoded fake clock hours) */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BARBER_CONFIG.windows.map((win) => (
                <motion.button
                  key={win}
                  type="button"
                  whileHover={reduced ? undefined : { y: -2 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  onClick={() => onPickWindow(selectedDateISO, win)}
                  className="border border-[#F2F0EB]/28 bg-[#121215] px-4 py-6 text-left transition-colors hover:border-[#F2F0EB] hover:bg-[#F2F0EB] hover:text-[#070708]"
                >
                  <span className="block font-display text-[1.1rem] font-semibold tracking-[-0.02em]">
                    {t.windows[win]}
                  </span>
                  <span className="mt-1.5 block text-[0.8rem] opacity-75">
                    {t.windowHints[win]}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
