import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  BARBER_CONFIG,
  buildTelegramUrl,
  buildWhatsAppUrl,
  type Lang,
  type StoredBooking,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { buildMessageFromStored, formatReadableDate } from '../utils/bookingMessage';
import { RollButton } from './RollButton';

interface MyBookingsModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  bookings: StoredBooking[];
  onCancelBooking: (id: string) => void;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  open,
  onClose,
  lang,
  bookings,
  onCancelBooking,
}) => {
  const t = TRANSLATIONS[lang].myBookings;
  const wLabels = TRANSLATIONS[lang].availability.windows;
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070708]/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[85vh] w-full max-w-[520px] flex-col border border-[#070708] bg-[#F2F0EB] text-[#070708] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#070708] px-6 py-4 text-[#F2F0EB]">
              <h2 className="font-display text-[1.1rem] font-semibold tracking-[-0.02em]">
                {t.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2F0EB]/20 text-[#F2F0EB]/80 hover:border-[#F2F0EB] hover:text-[#F2F0EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {bookings.length === 0 ? (
                <p className="py-10 text-center text-[0.95rem] text-[#4E4C49]">{t.empty}</p>
              ) : (
                <ul className="divide-y divide-[#070708]/14">
                  {bookings.map((booking) => {
                    const svc = BARBER_CONFIG.services.find((s) => s.id === booking.serviceId);
                    const msg = buildMessageFromStored(booking, lang);
                    return (
                      <li key={booking.id} className="py-4 first:pt-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-medium text-[1rem]">
                            {svc ? svc.name[lang] : booking.serviceId}
                          </p>
                          <span className="tabular-nums font-display text-[0.95rem] font-semibold">
                            {booking.totalPriceEur} €
                          </span>
                        </div>
                        <p className="mt-1 text-[0.875rem] text-[#4E4C49]">
                          {formatReadableDate(booking.dateISO, lang)} ·{' '}
                          {wLabels[booking.window]} · {booking.id}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-[0.85rem]">
                          <a
                            href={buildWhatsAppUrl(msg)}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium underline underline-offset-4 hover:text-[#A61720]"
                          >
                            {t.reopenWa}
                          </a>
                          <a
                            href={buildTelegramUrl(msg)}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium underline underline-offset-4 hover:text-[#A61720]"
                          >
                            {t.reopenTg}
                          </a>
                          <button
                            type="button"
                            onClick={() => onCancelBooking(booking.id)}
                            className="ml-auto text-[#A61720] hover:underline"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-[#070708]/14 px-6 py-4 text-right">
              <RollButton variant="outline-dark" size="sm" onClick={onClose}>
                {t.close}
              </RollButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
