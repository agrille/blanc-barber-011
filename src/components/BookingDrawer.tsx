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
  getDemoOccupiedSlots,
  getUpcomingDays,
  type BookingMode,
  type ContactChannel,
  type Lang,
  type SlotPeriod,
  type StoredBooking,
} from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { buildBookingMessage, formatReadableDate } from '../utils/bookingMessage';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialServiceId?: string;
  initialMode?: BookingMode;
  initialDateISO?: string;
  initialSlot?: string;
  existingBookings: StoredBooking[];
  onBookingCreated: (booking: StoredBooking) => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  open,
  onClose,
  lang,
  initialServiceId,
  initialMode,
  initialDateISO,
  initialSlot,
  existingBookings,
  onBookingCreated,
}) => {
  const t = TRANSLATIONS[lang].booking;
  const reduced = useReducedMotion();
  const upcomingDays = useMemo(() => getUpcomingDays(14), []);

  const [step, setStep] = useState<number>(1);
  const [serviceId, setServiceId] = useState<string>(BARBER_CONFIG.services[0].id);
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [mode, setMode] = useState<BookingMode>('studio');
  const [venueAddress, setVenueAddress] = useState<string>('');
  const [dateISO, setDateISO] = useState<string>(() => formatDateISO(upcomingDays[0]));
  const [period, setPeriod] = useState<SlotPeriod>('afternoon');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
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
    setAddonIds([]);

    if (svcObj?.isVipOnly) {
      setMode('vip');
    } else if (initialMode) {
      setMode(initialMode);
    } else {
      setMode('studio');
    }

    const fallbackISO = formatDateISO(upcomingDays[0]);
    setDateISO(initialDateISO || fallbackISO);

    if (initialSlot) {
      setSelectedSlot(initialSlot);
      if (BARBER_CONFIG.timeSlots.morning.includes(initialSlot)) setPeriod('morning');
      else if (BARBER_CONFIG.timeSlots.night.includes(initialSlot)) setPeriod('night');
      else setPeriod('afternoon');
    } else {
      setSelectedSlot('');
    }
    setStep(1);
  }, [open, initialServiceId, initialMode, initialDateISO, initialSlot, upcomingDays]);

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

  const selectedAddons = useMemo(
    () => BARBER_CONFIG.addons.filter((a) => addonIds.includes(a.id)),
    [addonIds]
  );

  const vipExtraEur =
    mode === 'vip' && !activeService.isVipOnly ? BARBER_CONFIG.vipUpgradeFee : 0;

  const totalPriceEur =
    activeService.priceEur +
    selectedAddons.reduce((sum, a) => sum + a.priceEur, 0) +
    vipExtraEur;

  const totalDurationMin =
    activeService.durationMin + selectedAddons.reduce((sum, a) => sum + a.durationMin, 0);

  const occupiedSlots = useMemo(() => {
    const demo = getDemoOccupiedSlots(dateISO);
    const saved = existingBookings.filter((b) => b.dateISO === dateISO).map((b) => b.slot);
    return new Set([...demo, ...saved]);
  }, [dateISO, existingBookings]);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const ticketRef = createdBooking?.id || 'BLC-011-NEW';

  const previewMessage = useMemo(
    () =>
      buildBookingMessage(
        {
          id: ticketRef,
          serviceId,
          addonIds,
          mode,
          venueAddress,
          dateISO,
          slot: selectedSlot || '17:30',
          totalPriceEur,
          totalDurationMin,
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
      addonIds,
      mode,
      venueAddress,
      dateISO,
      selectedSlot,
      totalPriceEur,
      totalDurationMin,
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
      if (activeService.isVipOnly) setMode('vip');
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!selectedSlot || occupiedSlots.has(selectedSlot)) {
        setError(t.slotRequiredErr);
        return;
      }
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
        addonIds,
        mode,
        venueAddress: mode === 'vip' ? venueAddress.trim() : undefined,
        dateISO,
        slot: selectedSlot,
        totalPriceEur,
        totalDurationMin,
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
    setSelectedSlot('');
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
            className="absolute inset-0 bg-[#0E0C0B]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 38 }}
            className="relative z-10 flex h-full w-full flex-col bg-[#FAF9F6] text-[#141210] shadow-2xl md:w-[540px]"
          >
            {/* Header */}
            <div className="shrink-0 border-b border-[#141210]/12 px-5 pt-5 pb-4 sm:px-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-[1.35rem] font-[640] tracking-[-0.02em]">{t.title}</h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#141210]/70 transition-colors hover:bg-[#141210]/8 hover:text-[#141210]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Clean 4-step progress strip */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {t.steps.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const done = step > num;
                  return (
                    <div key={label} className="space-y-1.5">
                      <div className="h-[2px] w-full bg-[#141210]/12">
                        <div
                          className={`h-full transition-all duration-300 ${
                            active || done ? 'w-full bg-[#141210]' : 'w-0'
                          }`}
                        />
                      </div>
                      <span
                        className={`block truncate text-[0.75rem] ${
                          active
                            ? 'font-semibold text-[#141210]'
                            : done
                            ? 'text-[#5D5852]'
                            : 'text-[#5D5852]/55'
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
                    className="space-y-7"
                  >
                    <div>
                      <h3 className="text-[1.15rem] font-[620]">{t.step1Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#5D5852]">{t.step1Sub}</p>
                    </div>

                    <div className="divide-y divide-[#141210]/12 border-y border-[#141210]/12">
                      {BARBER_CONFIG.services.map((svc) => {
                        const selected = svc.id === serviceId;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => {
                              setServiceId(svc.id);
                              if (svc.isVipOnly) setMode('vip');
                            }}
                            className={`flex w-full items-start justify-between gap-4 py-4 px-2 text-left transition-colors ${
                              selected ? 'bg-[#F0EDE6]' : 'hover:bg-[#F4F2EE]/70'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-[1rem] font-[600] text-[#141210]">
                                {svc.name[lang]}
                              </p>
                              <p className="mt-1 text-[0.875rem] leading-snug text-[#5D5852]">
                                {svc.description[lang]}
                              </p>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1.5">
                              <span className="tabular-nums text-[1rem] font-[620]">
                                {svc.priceEur} €
                              </span>
                              <span className="tabular-nums text-[0.75rem] text-[#5D5852]">
                                {svc.durationMin} min
                              </span>
                              {selected && (
                                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#141210] text-[#FAF9F6]">
                                  <Check className="h-3 w-3" />
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Optional Add-ons */}
                    <div>
                      <p className="text-[0.9rem] font-[600] text-[#141210]">{t.addonsOptional}</p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {BARBER_CONFIG.addons.map((addon) => {
                          const checked = addonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              className={`flex items-center justify-between gap-2 rounded-[6px] border px-3.5 py-3 text-left transition-colors ${
                                checked
                                  ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                                  : 'border-[#141210]/16 hover:border-[#141210]/50'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-[0.875rem] font-medium">
                                  {addon.name[lang]}
                                </p>
                                <p
                                  className={`tabular-nums text-[0.75rem] ${
                                    checked ? 'text-[#FAF9F6]/75' : 'text-[#5D5852]'
                                  }`}
                                >
                                  +{addon.durationMin} min · +{addon.priceEur} €
                                </p>
                              </div>
                              {checked && <Check className="h-4 w-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Location Mode */}
                    <div>
                      <p className="text-[0.9rem] font-[600] text-[#141210]">{t.modeTitle}</p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <button
                          type="button"
                          disabled={Boolean(activeService.isVipOnly)}
                          onClick={() => setMode('studio')}
                          className={`rounded-[6px] border p-3.5 text-left transition-colors ${
                            activeService.isVipOnly
                              ? 'cursor-not-allowed border-[#141210]/10 opacity-45'
                              : mode === 'studio'
                              ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                              : 'border-[#141210]/18 hover:border-[#141210]/55'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[0.9375rem] font-[600]">{t.modeStudioTitle}</span>
                            <span className="text-[0.75rem] opacity-75">{t.modeStudioPrice}</span>
                          </div>
                          <p
                            className={`mt-1 text-[0.8rem] ${
                              mode === 'studio' && !activeService.isVipOnly
                                ? 'text-[#FAF9F6]/75'
                                : 'text-[#5D5852]'
                            }`}
                          >
                            {t.modeStudioSub}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setMode('vip')}
                          className={`rounded-[6px] border p-3.5 text-left transition-colors ${
                            mode === 'vip'
                              ? 'border-[#8B1E24] bg-[#141210] text-[#FAF9F6]'
                              : 'border-[#141210]/18 hover:border-[#141210]/55'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[0.9375rem] font-[600]">{t.modeVipTitle}</span>
                            <span
                              className={`tabular-nums text-[0.75rem] ${
                                mode === 'vip' ? 'text-[#E39A9E]' : 'text-[#8B1E24]'
                              }`}
                            >
                              {activeService.isVipOnly
                                ? t.modeVipIncluded
                                : `+${BARBER_CONFIG.vipUpgradeFee} €`}
                            </span>
                          </div>
                          <p
                            className={`mt-1 text-[0.8rem] ${
                              mode === 'vip' ? 'text-[#FAF9F6]/75' : 'text-[#5D5852]'
                            }`}
                          >
                            {t.modeVipSub}
                          </p>
                        </button>
                      </div>

                      {mode === 'vip' && (
                        <div className="mt-3">
                          <label
                            htmlFor="drawer-venue"
                            className="block text-[0.85rem] font-medium text-[#141210] mb-1.5"
                          >
                            {t.venueLabel}
                          </label>
                          <input
                            id="drawer-venue"
                            type="text"
                            value={venueAddress}
                            onChange={(e) => setVenueAddress(e.target.value)}
                            placeholder={t.venuePlaceholder}
                            className="w-full rounded-[6px] border border-[#141210]/22 bg-white px-3.5 py-2.5 text-[0.9375rem] outline-none focus:border-[#141210]"
                          />
                        </div>
                      )}
                    </div>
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
                      <h3 className="text-[1.15rem] font-[620]">{t.step2Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#5D5852]">{t.step2Sub}</p>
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
                            onClick={() => {
                              setDateISO(iso);
                              setSelectedSlot('');
                              setError('');
                            }}
                            className={`shrink-0 min-w-[66px] rounded-[6px] border px-2.5 py-3 text-center transition-colors ${
                              active
                                ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                                : 'border-[#141210]/16 text-[#141210] hover:border-[#141210]/55'
                            }`}
                          >
                            <span className="block text-[0.72rem] capitalize opacity-75">
                              {weekday}
                            </span>
                            <span className="mt-0.5 block tabular-nums text-[1.25rem] font-[620] leading-none">
                              {day.getDate()}
                            </span>
                            <span className="mt-1 block text-[0.7rem] capitalize opacity-65">
                              {month}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-6 border-b border-[#141210]/12">
                      {(['morning', 'afternoon', 'night'] as SlotPeriod[]).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPeriod(p)}
                          className={`border-b-2 pb-2.5 text-[0.9rem] font-medium transition-colors ${
                            period === p
                              ? 'border-[#141210] text-[#141210]'
                              : 'border-transparent text-[#5D5852] hover:text-[#141210]'
                          }`}
                        >
                          {t.periods[p]}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {BARBER_CONFIG.timeSlots[period].map((slot) => {
                        const taken = occupiedSlots.has(slot);
                        const active = selectedSlot === slot && !taken;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={taken}
                            onClick={() => {
                              setSelectedSlot(slot);
                              setError('');
                            }}
                            className={`rounded-[6px] border px-3 py-3.5 text-center transition-colors ${
                              taken
                                ? 'cursor-not-allowed border-[#141210]/10 bg-[#ECE9E3]/70 text-[#5D5852]/55 line-through'
                                : active
                                ? 'border-[#8B1E24] bg-[#8B1E24] text-[#FAF9F6]'
                                : 'border-[#141210]/20 bg-white text-[#141210] hover:border-[#141210]'
                            }`}
                          >
                            <span className="block tabular-nums text-[1rem] font-[600]">{slot}</span>
                            <span className="mt-0.5 block text-[0.75rem] opacity-75">
                              {taken ? t.booked : active ? t.selected : `${totalDurationMin} min`}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedSlot && !occupiedSlots.has(selectedSlot) && (
                      <p className="text-[0.9rem] text-[#35312D]">
                        {formatReadableDate(dateISO, lang)} ·{' '}
                        <span className="tabular-nums font-semibold">{selectedSlot}</span>
                      </p>
                    )}

                    {error && <p className="text-[0.875rem] font-medium text-[#8B1E24]">{error}</p>}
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
                      <h3 className="text-[1.15rem] font-[620]">{t.step3Title}</h3>
                      <p className="mt-1 text-[0.9rem] text-[#5D5852]">{t.step3Sub}</p>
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
                          className="w-full rounded-[6px] border border-[#141210]/22 bg-white px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#141210]"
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
                            className="w-full rounded-[6px] border border-[#141210]/22 bg-white px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#141210]"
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
                            className="w-full rounded-[6px] border border-[#141210]/22 bg-white px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#141210]"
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
                          className="w-full resize-none rounded-[6px] border border-[#141210]/22 bg-white px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-[#141210]"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-[0.875rem] font-medium">{t.channelLabel}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setChannel('whatsapp')}
                          className={`rounded-[6px] border p-3.5 text-left transition-colors ${
                            channel === 'whatsapp'
                              ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                              : 'border-[#141210]/18 hover:border-[#141210]/55'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-[0.95rem] font-[600]">
                            <MessageCircle className="h-4 w-4" />
                            WhatsApp
                          </div>
                          <p
                            className={`mt-1 text-[0.78rem] ${
                              channel === 'whatsapp' ? 'text-[#FAF9F6]/75' : 'text-[#5D5852]'
                            }`}
                          >
                            {t.channelWhatsappSub}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setChannel('telegram')}
                          className={`rounded-[6px] border p-3.5 text-left transition-colors ${
                            channel === 'telegram'
                              ? 'border-[#141210] bg-[#141210] text-[#FAF9F6]'
                              : 'border-[#141210]/18 hover:border-[#141210]/55'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-[0.95rem] font-[600]">
                            <Send className="h-4 w-4" />
                            Telegram
                          </div>
                          <p
                            className={`mt-1 text-[0.78rem] ${
                              channel === 'telegram' ? 'text-[#FAF9F6]/75' : 'text-[#5D5852]'
                            }`}
                          >
                            {t.channelTelegramSub}
                          </p>
                        </button>
                      </div>
                    </div>

                    {error && <p className="text-[0.875rem] font-medium text-[#8B1E24]">{error}</p>}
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
                      <h3 className="text-[1.45rem] font-[640] tracking-[-0.02em]">
                        {t.step4Title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-[#5D5852]">
                        {t.step4Sub}
                      </p>
                    </div>

                    {/* Clean ticket summary with subtle ink watermark */}
                    <div className="relative overflow-hidden border-y border-[#141210]/16 bg-[#F4F2EE] p-5">
                      <svg
                        width="110"
                        height="110"
                        viewBox="0 0 110 110"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 -bottom-4 text-[#141210]/[0.05]"
                      >
                        <path d="M55 8v94M8 55h94" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="55" cy="55" r="24" stroke="currentColor" strokeWidth="1" />
                      </svg>

                      <dl className="relative space-y-2.5 text-[0.9rem]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.pass}</dt>
                          <dd className="tabular-nums font-[600]">{createdBooking.id}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.service}</dt>
                          <dd className="font-medium text-right">{activeService.name[lang]}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.addons}</dt>
                          <dd className="text-right">
                            {selectedAddons.length > 0
                              ? selectedAddons.map((a) => a.name[lang]).join(', ')
                              : t.ticketFields.none}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.mode}</dt>
                          <dd className="text-right">
                            {createdBooking.mode === 'vip'
                              ? t.ticketFields.modeVip
                              : t.ticketFields.modeStudio}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.when}</dt>
                          <dd className="tabular-nums font-medium text-right">
                            {formatReadableDate(createdBooking.dateISO, lang)} ·{' '}
                            {createdBooking.slot}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5D5852]">{t.ticketFields.client}</dt>
                          <dd className="text-right">{createdBooking.clientName}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-t border-[#141210]/14 pt-3 text-[1.05rem]">
                          <dt className="font-[600]">{t.ticketFields.total}</dt>
                          <dd className="tabular-nums font-[650]">
                            {createdBooking.totalPriceEur} €
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Dispatch buttons */}
                    <div className="space-y-3">
                      <a
                        href={buildWhatsAppUrl(previewMessage)}
                        target="_blank"
                        rel="noreferrer"
                        className="ts-button ts-button-dark w-full gap-2"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t.sendWhatsapp}
                      </a>
                      <a
                        href={buildTelegramUrl(previewMessage)}
                        target="_blank"
                        rel="noreferrer"
                        className="ts-button ts-button-outline-dark w-full gap-2"
                      >
                        <Send className="h-4 w-4" />
                        {t.sendTelegram}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-1 text-[0.875rem]">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-[#141210] underline underline-offset-4 hover:text-[#8B1E24]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? t.copied : t.copyMessage}
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadIcsInvite(createdBooking, activeService.name[lang])}
                        className="inline-flex items-center gap-1.5 text-[#141210] underline underline-offset-4 hover:text-[#8B1E24]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {t.downloadIcs}
                      </button>
                    </div>

                    <p className="text-[0.8rem] leading-relaxed text-[#5D5852]">
                      {t.demoNotice}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer bar */}
            <div className="shrink-0 border-t border-[#141210]/12 bg-[#FAF9F6] px-5 py-4 sm:px-7">
              {step < 4 ? (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.75rem] text-[#5D5852]">{t.totalLabel}</p>
                    <p className="tabular-nums text-[1.15rem] font-[640]">
                      {totalPriceEur} €{' '}
                      <span className="text-[0.85rem] font-normal text-[#5D5852]">
                        · {totalDurationMin} min
                      </span>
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
                        className="px-3 py-2 text-[0.9rem] font-medium text-[#5D5852] hover:text-[#141210]"
                      >
                        {t.back}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleNext}
                      className="ts-button ts-button-dark"
                    >
                      {step === 3 ? t.confirm : t.continue}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[0.9rem] font-medium text-[#5D5852] hover:text-[#141210]"
                  >
                    {t.newBooking}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="ts-button ts-button-outline-dark"
                  >
                    {TRANSLATIONS[lang].myBookings.close}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
