import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Download, MessageCircle, Send, X } from 'lucide-react';
import {
  BARBER_CONFIG,
  buildTelegramUrl,
  buildWhatsAppUrl,
  downloadIcsInvite,
  formatDateISO,
  generateTicketId,
  getUpcomingDays,
  type BookingMode,
  type BookingWindow,
  type ContactChannel,
  type Lang,
  type StoredBooking,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { buildBookingMessage, formatReadableDate } from '../utils/bookingMessage';
import { FooterSigilMark } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialServiceId?: string;
  initialMode?: BookingMode;
  initialDateISO?: string;
  initialWindow?: BookingWindow;
  onBookingCreated: (booking: StoredBooking) => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  open,
  onClose,
  lang,
  initialServiceId,
  initialMode,
  initialDateISO,
  initialWindow,
  onBookingCreated,
}) => {
  const t = TRANSLATIONS[lang].booking;
  const wLabels = TRANSLATIONS[lang].availability.windows;
  const wHints = TRANSLATIONS[lang].availability.windowHints;
  const reduced = useReducedMotion();
  const upcomingDays = useMemo(() => getUpcomingDays(14), []);

  const [step, setStep] = useState<number>(1);
  const [serviceId, setServiceId] = useState<string>(BARBER_CONFIG.services[0].id);
  const [mode, setMode] = useState<BookingMode>('private');
  const [venueAddress, setVenueAddress] = useState<string>('');
  const [dateISO, setDateISO] = useState<string>(() => formatDateISO(upcomingDays[0]));
  const [bookingWindow, setBookingWindow] = useState<BookingWindow>('afternoon');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientInstagram, setClientInstagram] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [createdBooking, setCreatedBooking] = useState<StoredBooking | null>(null);

  useEffect(() => {
    if (!open) return;
    setError('');
    setCopied(false);
    setCreatedBooking(null);

    const chosenService = initialServiceId || BARBER_CONFIG.services[0].id;
    const svcObj = BARBER_CONFIG.services.find((s) => s.id === chosenService);
    setServiceId(chosenService);

    if (svcObj?.isVipOnly || initialMode === 'vip') {
      setMode('vip');
    } else {
      setMode('private');
    }

    setDateISO(initialDateISO || formatDateISO(upcomingDays[0]));
    setBookingWindow(initialWindow || 'afternoon');
    setStep(1);
  }, [open, initialServiceId, initialMode, initialDateISO, initialWindow, upcomingDays]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const activeService = useMemo(
    () => BARBER_CONFIG.services.find((s) => s.id === serviceId) || BARBER_CONFIG.services[0],
    [serviceId]
  );

  const totalPriceEur = activeService.priceEur;
  const ticketRef = createdBooking?.id || 'AB-NEW';

  const previewMessage = useMemo(
    () =>
      buildBookingMessage(
        {
          id: ticketRef,
          serviceId,
          mode,
          venueAddress,
          dateISO,
          window: bookingWindow,
          totalPriceEur,
          clientName: clientName.trim() || '—',
          clientPhone: clientPhone.trim() || '—',
          clientInstagram,
          notes,
        },
        lang
      ),
    [
      ticketRef,
      serviceId,
      mode,
      venueAddress,
      dateISO,
      bookingWindow,
      totalPriceEur,
      clientName,
      clientPhone,
      clientInstagram,
      notes,
      lang,
    ]
  );

  const handleNext = () => {
    setError('');
    if (step === 1) {
      setMode(activeService.isVipOnly ? 'vip' : 'private');
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!clientName.trim() || !clientPhone.trim()) {
        setError(t.requiredErr);
        return;
      }
      const newBooking: StoredBooking = {
        id: generateTicketId(),
        serviceId,
        mode: activeService.isVipOnly ? 'vip' : 'private',
        venueAddress: activeService.isVipOnly ? venueAddress.trim() : undefined,
        dateISO,
        window: bookingWindow,
        totalPriceEur,
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        clientInstagram: clientInstagram.trim() || undefined,
        notes: notes.trim() || undefined,
        channel,
        createdAt: new Date().toISOString(),
      };
      setCreatedBooking(newBooking);
      onBookingCreated(newBooking);
      setStep(4);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleReset = () => {
    setCreatedBooking(null);
    setNotes('');
    setError('');
    setCopied(false);
    setStep(1);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070708]/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 38 }}
            className="relative z-10 flex h-full w-full flex-col bg-[#F2F0EB] text-[#070708] shadow-2xl md:w-[520px]"
          >
            {/* Header */}
            <div className="shrink-0 bg-[#070708] px-5 pt-5 pb-4 text-[#F2F0EB] sm:px-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[1.2rem] font-semibold tracking-[-0.025em]">
                  {t.title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F2F0EB]/20 text-[#F2F0EB]/80 transition-colors hover:border-[#F2F0EB] hover:text-[#F2F0EB]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {t.steps.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const done = step > num;
                  return (
                    <div key={label} className="space-y-1.5">
                      <div className="h-[2px] w-full bg-[#F2F0EB]/18">
                        <div
                          className={`h-full transition-all duration-300 ${
                            active || done ? 'w-full bg-[#D42A35]' : 'w-0'
                          }`}
                        />
                      </div>
                      <span
                        className={`block truncate text-[0.74rem] ${
                          active
                            ? 'font-semibold text-[#F2F0EB]'
                            : done
                            ? 'text-[#B8B9BE]'
                            : 'text-[#8D8E94]'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-[1.08rem] font-semibold">{t.step1Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#4E4C49]">{t.step1Sub}</p>
                    </div>

                    <div className="divide-y divide-[#070708]/14 border-y border-[#070708]/14">
                      {BARBER_CONFIG.services.map((svc) => {
                        const selected = svc.id === serviceId;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => {
                              setServiceId(svc.id);
                              setMode(svc.isVipOnly ? 'vip' : 'private');
                            }}
                            className={`flex w-full items-start justify-between gap-4 py-5 px-3 text-left transition-colors ${
                              selected ? 'bg-[#070708] text-[#F2F0EB]' : 'hover:bg-[#E8E5DE]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-display text-[1rem] font-semibold">
                                {svc.name[lang]}
                              </p>
                              <p
                                className={`mt-1 text-[0.86rem] leading-snug ${
                                  selected ? 'text-[#B8B9BE]' : 'text-[#4E4C49]'
                                }`}
                              >
                                {svc.description[lang]}
                              </p>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1.5">
                              <span className="tabular-nums font-display text-[1.1rem] font-semibold">
                                {svc.priceEur} €
                              </span>
                              {selected && (
                                <span className="inline-flex h-5 w-5 items-center justify-center bg-[#D42A35] text-[#F2F0EB]">
                                  <Check className="h-3 w-3" />
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {activeService.isVipOnly && (
                      <div>
                        <label
                          htmlFor="drawer-venue"
                          className="mb-1.5 block text-[0.86rem] font-medium text-[#070708]"
                        >
                          {t.venueLabel}
                        </label>
                        <input
                          id="drawer-venue"
                          type="text"
                          value={venueAddress}
                          onChange={(e) => setVenueAddress(e.target.value)}
                          placeholder={t.venuePlaceholder}
                          className="w-full border border-[#070708]/24 bg-[#FAF9F6] px-3.5 py-2.5 text-[0.9375rem] outline-none focus:border-[#070708]"
                        />
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-[1.08rem] font-semibold">{t.step2Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#4E4C49]">{t.step2Sub}</p>
                    </div>

                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {upcomingDays.map((day) => {
                        const iso = formatDateISO(day);
                        const active = iso === dateISO;
                        const weekday = day
                          .toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
                            weekday: 'short',
                          })
                          .replace('.', '');
                        const month = day
                          .toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
                            month: 'short',
                          })
                          .replace('.', '');

                        return (
                          <button
                            key={iso}
                            type="button"
                            onClick={() => setDateISO(iso)}
                            className={`shrink-0 min-w-[68px] border px-2.5 py-3 text-center transition-colors ${
                              active
                                ? 'border-[#A61720] bg-[#A61720] text-[#F2F0EB]'
                                : 'border-[#070708]/20 text-[#070708] hover:border-[#070708]'
                            }`}
                          >
                            <span className="block text-[0.72rem] capitalize opacity-80">
                              {weekday}
                            </span>
                            <span className="mt-0.5 block tabular-nums font-display text-[1.15rem] font-semibold leading-none">
                              {day.getDate()}
                            </span>
                            <span className="mt-1 block text-[0.7rem] capitalize opacity-70">
                              {month}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {BARBER_CONFIG.windows.map((win) => {
                        const active = bookingWindow === win;
                        return (
                          <button
                            key={win}
                            type="button"
                            onClick={() => setBookingWindow(win)}
                            className={`flex items-center justify-between border px-4 py-4 text-left transition-colors ${
                              active
                                ? 'border-[#070708] bg-[#070708] text-[#F2F0EB]'
                                : 'border-[#070708]/22 bg-[#FAF9F6] text-[#070708] hover:border-[#070708]'
                            }`}
                          >
                            <div>
                              <span className="block font-display text-[1rem] font-semibold">
                                {wLabels[win]}
                              </span>
                              <span
                                className={`mt-0.5 block text-[0.8rem] ${
                                  active ? 'text-[#B8B9BE]' : 'text-[#4E4C49]'
                                }`}
                              >
                                {wHints[win]}
                              </span>
                            </div>
                            {active && <Check className="h-4 w-4 text-[#D42A35]" />}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-[0.9rem] text-[#2F2E2B]">
                      {formatReadableDate(dateISO, lang)} ·{' '}
                      <span className="font-semibold">{wLabels[bookingWindow]}</span>
                    </p>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-[1.08rem] font-semibold">{t.step3Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#4E4C49]">{t.step3Sub}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="mb-1.5 block text-[0.875rem] font-medium"
                        >
                          {t.nameLabel}
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => {
                            setClientName(e.target.value);
                            setError('');
                          }}
                          placeholder={t.namePlaceholder}
                          className="w-full border border-[#070708]/24 bg-[#FAF9F6] px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#070708]"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="client-phone"
                            className="mb-1.5 block text-[0.875rem] font-medium"
                          >
                            {t.phoneLabel}
                          </label>
                          <input
                            id="client-phone"
                            type="tel"
                            value={clientPhone}
                            onChange={(e) => {
                              setClientPhone(e.target.value);
                              setError('');
                            }}
                            placeholder={t.phonePlaceholder}
                            className="w-full border border-[#070708]/24 bg-[#FAF9F6] px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#070708]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="client-ig"
                            className="mb-1.5 block text-[0.875rem] font-medium"
                          >
                            {t.igLabel}
                          </label>
                          <input
                            id="client-ig"
                            type="text"
                            value={clientInstagram}
                            onChange={(e) => setClientInstagram(e.target.value)}
                            placeholder={t.igPlaceholder}
                            className="w-full border border-[#070708]/24 bg-[#FAF9F6] px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#070708]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="client-notes"
                          className="mb-1.5 block text-[0.875rem] font-medium"
                        >
                          {t.notesLabel}
                        </label>
                        <textarea
                          id="client-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="w-full resize-none border border-[#070708]/24 bg-[#FAF9F6] px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#070708]"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-[0.875rem] font-medium">{t.channelLabel}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setChannel('whatsapp')}
                          className={`border p-3.5 text-left transition-colors ${
                            channel === 'whatsapp'
                              ? 'border-[#070708] bg-[#070708] text-[#F2F0EB]'
                              : 'border-[#070708]/22 hover:border-[#070708]'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-[0.95rem] font-semibold">
                            <MessageCircle className="h-4 w-4" />
                            WhatsApp
                          </div>
                          <p
                            className={`mt-1 text-[0.78rem] ${
                              channel === 'whatsapp' ? 'text-[#B8B9BE]' : 'text-[#4E4C49]'
                            }`}
                          >
                            {t.channelWhatsappSub}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setChannel('telegram')}
                          className={`border p-3.5 text-left transition-colors ${
                            channel === 'telegram'
                              ? 'border-[#070708] bg-[#070708] text-[#F2F0EB]'
                              : 'border-[#070708]/22 hover:border-[#070708]'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-[0.95rem] font-semibold">
                            <Send className="h-4 w-4" />
                            Telegram
                          </div>
                          <p
                            className={`mt-1 text-[0.78rem] ${
                              channel === 'telegram' ? 'text-[#B8B9BE]' : 'text-[#4E4C49]'
                            }`}
                          >
                            {t.channelTelegramSub}
                          </p>
                        </button>
                      </div>
                    </div>

                    {error && <p className="text-[0.875rem] font-medium text-[#A61720]">{error}</p>}
                  </motion.div>
                )}

                {step === 4 && createdBooking && (
                  <motion.div
                    key="step-4"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.025em]">
                        {t.step4Title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-[#4E4C49]">
                        {t.step4Sub}
                      </p>
                    </div>

                    <div className="relative overflow-hidden border border-[#070708] bg-[#FAF9F6] p-5">
                      <FooterSigilMark
                        size={112}
                        className="pointer-events-none absolute -right-5 -bottom-5 text-[#070708]/[0.07]"
                      />
                      <dl className="relative space-y-2.5 text-[0.9rem]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#4E4C49]">{t.ticketFields.pass}</dt>
                          <dd className="tabular-nums font-display font-semibold">
                            {createdBooking.id}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#4E4C49]">{t.ticketFields.service}</dt>
                          <dd className="font-medium text-right">{activeService.name[lang]}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#4E4C49]">{t.ticketFields.mode}</dt>
                          <dd className="text-right">
                            {createdBooking.mode === 'vip'
                              ? t.ticketFields.modeVip
                              : t.ticketFields.modePrivate}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#4E4C49]">{t.ticketFields.when}</dt>
                          <dd className="font-medium text-right">
                            {formatReadableDate(createdBooking.dateISO, lang)} ·{' '}
                            {wLabels[createdBooking.window]}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#4E4C49]">{t.ticketFields.client}</dt>
                          <dd className="text-right">{createdBooking.clientName}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-t border-[#070708]/16 pt-3 text-[1.05rem]">
                          <dt className="font-semibold">{t.ticketFields.total}</dt>
                          <dd className="tabular-nums font-display font-semibold text-[#A61720]">
                            {createdBooking.totalPriceEur} €
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="space-y-3">
                      <RollButton
                        variant="oxblood"
                        href={buildWhatsAppUrl(previewMessage)}
                        target="_blank"
                        rel="noreferrer"
                        icon={<MessageCircle className="h-4 w-4" />}
                        className="w-full"
                      >
                        {t.sendWhatsapp}
                      </RollButton>
                      <RollButton
                        variant="outline-dark"
                        href={buildTelegramUrl(previewMessage)}
                        target="_blank"
                        rel="noreferrer"
                        icon={<Send className="h-4 w-4" />}
                        className="w-full"
                      >
                        {t.sendTelegram}
                      </RollButton>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-1 text-[0.875rem]">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-[#070708] underline underline-offset-4 hover:text-[#A61720]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? t.copied : t.copyMessage}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadIcsInvite(
                            createdBooking,
                            activeService.name[lang],
                            wLabels[createdBooking.window]
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-[#070708] underline underline-offset-4 hover:text-[#A61720]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {t.downloadIcs}
                      </button>
                    </div>

                    <p className="text-[0.8rem] leading-relaxed text-[#4E4C49]">
                      {t.demoNotice}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer bar */}
            <div className="shrink-0 border-t border-[#070708]/14 bg-[#F2F0EB] px-5 py-4 sm:px-7">
              {step < 4 ? (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.75rem] text-[#4E4C49]">{t.totalLabel}</p>
                    <p className="tabular-nums font-display text-[1.15rem] font-semibold">
                      {totalPriceEur} €
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setError('');
                          setStep((s) => s - 1);
                        }}
                        className="px-3 py-2 text-[0.9rem] font-medium text-[#4E4C49] hover:text-[#070708]"
                      >
                        {t.back}
                      </button>
                    )}
                    <RollButton variant="dark" onClick={handleNext}>
                      {step === 3 ? t.confirm : t.continue}
                    </RollButton>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[0.9rem] font-medium text-[#4E4C49] hover:text-[#070708]"
                  >
                    {t.newBooking}
                  </button>
                  <RollButton variant="outline-dark" size="sm" onClick={onClose}>
                    {TRANSLATIONS[lang].myBookings.close}
                  </RollButton>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
