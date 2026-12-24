import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, Trash2, X } from 'lucide-react';
import {
  BARBER_CONFIG,
  buildTelegramUrl,
  buildWhatsAppUrl,
  type Lang,
  type StoredBooking,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { buildMessageFromStored, formatReadableDate } from '../utils/bookingMessage';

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
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="relative z-10 w-full max-w-lg bg-[#F3F1EC] border border-[#0A0A0A] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#0A0A0A] text-[#F3F1EC] flex items-center justify-between">
              <h2 className="font-display text-2xl uppercase tracking-wide">{t.title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="w-8 h-8 border border-[#F3F1EC]/25 hover:bg-[#F3F1EC] hover:text-[#0A0A0A] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-3">
              {bookings.length === 0 ? (
                <p className="font-mono text-xs text-[#0A0A0A]/60 text-center py-8">{t.empty}</p>
              ) : (
                bookings.map((b) => {
                  const svc = BARBER_CONFIG.services.find((s) => s.id === b.serviceId);
                  const msg = buildMessageFromStored(b, lang);
                  return (
                    <div
                      key={b.id}
                      className="p-4 border border-[#0A0A0A]/25 bg-white space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] font-semibold text-[#C81E1E]">
                            {b.id}
                          </span>
                          <p className="font-display text-xl uppercase leading-tight">
                            {svc ? svc.name[lang] : b.serviceId}
                          </p>
                          <p className="font-mono text-[11px] text-[#0A0A0A]/65 mt-0.5 uppercase">
                            {formatReadableDate(b.dateISO, lang)} · {b.slot} · {b.totalPriceEur}
                            {BARBER_CONFIG.currency}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(b.id)}
                          title={t.cancel}
                          className="p-2 border border-[#0A0A0A]/15 text-[#0A0A0A]/60 hover:text-[#C81E1E] hover:border-[#C81E1E] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={buildWhatsAppUrl(msg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#16A34A] transition-colors font-mono text-[10px] font-semibold tracking-[0.14em] inline-flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {t.reopenWa}
                        </a>
                        <a
                          href={buildTelegramUrl(msg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7] transition-colors font-mono text-[10px] font-semibold tracking-[0.14em] inline-flex items-center justify-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          {t.reopenTg}
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
