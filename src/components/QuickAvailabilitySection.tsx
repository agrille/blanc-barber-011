import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BARBER_CONFIG,
  formatDateISO,
  getDemoOccupiedSlots,
  getUpcomingDays,
  type Lang,
  type SlotPeriod,
  type StoredBooking,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface QuickAvailabilitySectionProps {
  lang: Lang;
  existingBookings: StoredBooking[];
  onPickSlot: (dateISO: string, slot: string) => void;
}

export const QuickAvailabilitySection: React.FC<QuickAvailabilitySectionProps> = ({
  lang,
  existingBookings,
  onPickSlot,
}) => {
  const t = TRANSLATIONS[lang].availability;
  const reduced = useReducedMotion();
  const days = useMemo(() => getUpcomingDays(7), []);
  const [selectedDateISO, setSelectedDateISO] = useState<string>(() => formatDateISO(days[0]));
  const [period, setPeriod] = useState<SlotPeriod>('afternoon');

  const occupied = useMemo(() => {
    const demo = getDemoOccupiedSlots(selectedDateISO);
    const saved = existingBookings
      .filter((b) => b.dateISO === selectedDateISO)
      .map((b) => b.slot);
    return new Set([...demo, ...saved]);
  }, [selectedDateISO, existingBookings]);

  const slots = BARBER_CONFIG.timeSlots[period];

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

            <div className="mt-6 flex gap-6 border-b border-[#F2F0EB]/14">
              {(['morning', 'afternoon', 'night'] as SlotPeriod[]).map((p) => {
                const active = period === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`border-b-2 pb-2.5 text-[0.9rem] font-medium transition-colors ${
                      active
                        ? 'border-[#D42A35] text-[#F2F0EB]'
                        : 'border-transparent text-[#8D8E94] hover:text-[#F2F0EB]'
                    }`}
                  >
                    {t.periods[p]}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {slots.map((slot) => {
                const isTaken = occupied.has(slot);
                return (
                  <motion.button
                    key={slot}
                    type="button"
                    disabled={isTaken}
                    whileHover={isTaken || reduced ? undefined : { y: -2 }}
                    whileTap={isTaken || reduced ? undefined : { scale: 0.96 }}
                    onClick={() => onPickSlot(selectedDateISO, slot)}
                    className={`border px-3 py-4 text-center transition-colors ${
                      isTaken
                        ? 'cursor-not-allowed border-[#F2F0EB]/10 bg-[#121215]/70 text-[#8B8C92] line-through'
                        : 'border-[#F2F0EB]/28 bg-[#121215] text-[#F2F0EB] hover:border-[#F2F0EB] hover:bg-[#F2F0EB] hover:text-[#070708]'
                    }`}
                  >
                    <span className="block tabular-nums font-display text-[1rem] font-medium">
                      {slot}
                    </span>
                    <span className="mt-1 block text-[0.75rem] opacity-75">
                      {isTaken ? t.taken : t.open}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
