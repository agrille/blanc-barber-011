import React, { useMemo, useState } from 'react';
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
      className="bg-[#FAF9F6] text-[#141210] py-20 sm:py-28 border-t border-[#141210]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="ts-title text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.025em]">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-[34ch] text-[0.975rem] leading-[1.55] text-[#5D5852]">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {/* 7-day strip */}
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
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDateISO(iso)}
                    className={`shrink-0 min-w-[74px] rounded-[6px] border px-3 py-3 text-center transition-colors ${
                      active
                        ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                        : 'border-[#141210]/16 bg-transparent text-[#141210] hover:border-[#141210]/50'
                    }`}
                  >
                    <span className="block text-[0.75rem] capitalize opacity-75">{weekday}</span>
                    <span className="mt-0.5 block tabular-nums text-[1.35rem] font-[620] leading-none">
                      {dayNum}
                    </span>
                    <span className="mt-1 block text-[0.7rem] capitalize opacity-65">{month}</span>
                  </button>
                );
              })}
            </div>

            {/* Period selector */}
            <div className="mt-6 flex gap-6 border-b border-[#141210]/12">
              {(['morning', 'afternoon', 'night'] as SlotPeriod[]).map((p) => {
                const active = period === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`border-b-2 pb-2.5 text-[0.9rem] font-medium transition-colors ${
                      active
                        ? 'border-[#141210] text-[#141210]'
                        : 'border-transparent text-[#5D5852] hover:text-[#141210]'
                    }`}
                  >
                    {t.periods[p]}
                  </button>
                );
              })}
            </div>

            {/* Slot grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {slots.map((slot) => {
                const isTaken = occupied.has(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isTaken}
                    onClick={() => onPickSlot(selectedDateISO, slot)}
                    className={`rounded-[6px] border px-3 py-4 text-center transition-colors ${
                      isTaken
                        ? 'cursor-not-allowed border-[#141210]/10 bg-[#ECE9E3]/70 text-[#5D5852]/55 line-through'
                        : 'border-[#141210]/22 bg-[#FAF9F6] text-[#141210] hover:border-[#141210] hover:bg-[#141210] hover:text-[#FAF9F6]'
                    }`}
                  >
                    <span className="block tabular-nums text-[1.05rem] font-[600]">{slot}</span>
                    <span className="mt-1 block text-[0.75rem] opacity-75">
                      {isTaken ? t.taken : t.open}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
