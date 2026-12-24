import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Home,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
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
import { CornerMarks, RazorStar } from './TattooOrnaments';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialServiceId?: string;
  initialMode?: BookingMode;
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
  initialSlot,
  existingBookings,
  onBookingCreated,
}) => {
  const t = TRANSLATIONS[lang].booking;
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

  // Sync preset values whenever the drawer opens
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
    const todayISO = formatDateISO(upcomingDays[0]);
    setDateISO(todayISO);
    if (initialSlot) {
      setSelectedSlot(initialSlot);
      if (BARBER_CONFIG.timeSlots.morning.includes(initialSlot)) setPeriod('morning');
      else if (BARBER_CONFIG.timeSlots.night.includes(initialSlot)) setPeriod('night');
      else setPeriod('afternoon');
    } else {
      setSelectedSlot('');
    }
    setStep(1);
  }, [open, initialServiceId, initialMode, initialSlot, upcomingDays]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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

  const previewTicketId = useMemo(() => createdBooking?.id || 'BLC-011-NEW', [createdBooking]);

  const previewMessage = useMemo(
    () =>
      buildBookingMessage(
        {
          id: previewTicketId,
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
      previewTicketId,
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
      if (activeService.isVipOnly) {
        setMode('vip');
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!selectedSlot || occupiedSlots.has(selectedSlot)) {
        // Auto-select first open slot in current period or prompt gently
        const allPeriod = BARBER_CONFIG.timeSlots[period];
        const firstFree = allPeriod.find((s) => !occupiedSlots.has(s));
        if (!selectedSlot && firstFree) {
          setSelectedSlot(firstFree);
        }
        return;
      }
      setStep(4);
      return;
    }
    if (step === 4) {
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
      setStep(5);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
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

  const canProceed =
    step === 3 ? Boolean(selectedSlot && !occupiedSlots.has(selectedSlot)) : true;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
          />

          {/* Slide-over Panel (desktop right drawer, mobile full sheet) */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 36 }}
            className="relative z-10 w-full md:w-[560px] h-full bg-[#F3F1EC] text-[#0A0A0A] flex flex-col border-l border-[#0A0A0A]/25 shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 md:px-7 pt-5 pb-4 bg-[#0A0A0A] text-[#F3F1EC] shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] text-[#C81E1E] flex items-center gap-1.5">
                    <RazorStar className="w-2.5 h-2.5" filled />
                    {t.headerTag}
                  </p>
                  <h2 className="mt-1 font-display text-3xl tracking-wide uppercase leading-none">
                    {t.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close booking drawer"
                  className="w-10 h-10 border border-[#F3F1EC]/25 hover:bg-[#F3F1EC] hover:text-[#0A0A0A] transition-colors flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 5-step progress bar */}
              <div className="mt-5 grid grid-cols-5 gap-1.5">
                {t.steps.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const done = step > num;
                  return (
                    <div key={label} className="flex flex-col gap-1.5">
                      <div className="h-[2px] w-full bg-[#F3F1EC]/20 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            done || active ? 'w-full bg-[#C81E1E]' : 'w-0'
                          }`}
                        />
                      </div>
                      <span
                        className={`font-mono text-[9px] tracking-[0.12em] uppercase truncate ${
                          active
                            ? 'text-[#F3F1EC] font-semibold'
                            : done
                            ? 'text-[#F3F1EC]/75'
                            : 'text-[#F3F1EC]/35'
                        }`}
                      >
                        {num}. {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 md:px-7 py-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: Services & Add-ons */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-2xl uppercase">{t.step1Title}</h3>
                      <p className="text-xs text-[#0A0A0A]/65 mt-1">{t.step1Sub}</p>
                    </div>

                    <div className="space-y-2.5">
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
                            className={`w-full text-left p-4 border transition-all flex items-start justify-between gap-3 ${
                              selected
                                ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#0A0A0A]'
                                : 'bg-[#F3F1EC] text-[#0A0A0A] border-[#0A0A0A]/20 hover:border-[#0A0A0A]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`font-mono text-[10px] tracking-[0.16em] ${
                                    selected ? 'text-[#F3F1EC]/65' : 'text-[#0A0A0A]/50'
                                  }`}
                                >
                                  {svc.code} · {svc.durationMin} MIN
                                </span>
                                {svc.isVipOnly && (
                                  <span className="px-1.5 py-0.5 bg-[#C81E1E] text-[#F3F1EC] font-mono text-[9px] font-semibold">
                                    VIP
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 font-display text-xl uppercase leading-tight">
                                {svc.name[lang]}
                              </p>
                              <p
                                className={`mt-1 text-xs leading-relaxed ${
                                  selected ? 'text-[#F3F1EC]/70' : 'text-[#0A0A0A]/65'
                                }`}
                              >
                                {svc.description[lang]}
                              </p>
                            </div>
                            <div className="flex flex-col items-end justify-between shrink-0 gap-3">
                              <span className="font-display text-2xl leading-none">
                                {svc.priceEur}
                                {BARBER_CONFIG.currency}
                              </span>
                              <span
                                className={`w-5 h-5 border flex items-center justify-center ${
                                  selected
                                    ? 'bg-[#C81E1E] border-[#C81E1E] text-[#F3F1EC]'
                                    : 'border-[#0A0A0A]/30'
                                }`}
                              >
                                {selected && <Check className="w-3.5 h-3.5" />}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Add-ons */}
                    <div className="pt-4 border-t border-[#0A0A0A]/15">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#0A0A0A]/65 mb-3">
                        {t.addonsOptional}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {BARBER_CONFIG.addons.map((addon) => {
                          const checked = addonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              className={`p-3 border text-left transition-colors flex items-center justify-between gap-2 ${
                                checked
                                  ? 'border-[#0A0A0A] bg-[#E5E1D8]'
                                  : 'border-[#0A0A0A]/20 hover:border-[#0A0A0A]/60'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold truncate">
                                  {addon.name[lang]}
                                </p>
                                <p className="font-mono text-[10px] text-[#0A0A0A]/55">
                                  +{addon.durationMin} min · +{addon.priceEur}
                                  {BARBER_CONFIG.currency}
                                </p>
                              </div>
                              <span
                                className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                                  checked
                                    ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#F3F1EC]'
                                    : 'border-[#0A0A0A]/30'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Mode (Studio vs VIP / Backstage) */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-2xl uppercase">{t.step2Title}</h3>
                      <p className="text-xs text-[#0A0A0A]/65 mt-1">{t.step2Sub}</p>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(activeService.isVipOnly)}
                      onClick={() => setMode('studio')}
                      className={`w-full text-left p-5 border transition-all flex items-start justify-between gap-4 ${
                        activeService.isVipOnly
                          ? 'opacity-45 cursor-not-allowed border-[#0A0A0A]/15'
                          : mode === 'studio'
                          ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#0A0A0A]'
                          : 'border-[#0A0A0A]/25 hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <Home className="w-5 h-5 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-display text-xl uppercase">{t.modeStudioTitle}</p>
                          <p
                            className={`text-xs mt-1 ${
                              mode === 'studio' && !activeService.isVipOnly
                                ? 'text-[#F3F1EC]/75'
                                : 'text-[#0A0A0A]/65'
                            }`}
                          >
                            {t.modeStudioSub}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold shrink-0">
                        {t.modeStudioPrice}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMode('vip')}
                      className={`w-full text-left p-5 border transition-all flex items-start justify-between gap-4 ${
                        mode === 'vip'
                          ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#C81E1E]'
                          : 'border-[#0A0A0A]/25 hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <Sparkles className="w-5 h-5 mt-0.5 shrink-0 text-[#C81E1E]" />
                        <div>
                          <p className="font-display text-xl uppercase">{t.modeVipTitle}</p>
                          <p
                            className={`text-xs mt-1 ${
                              mode === 'vip' ? 'text-[#F3F1EC]/75' : 'text-[#0A0A0A]/65'
                            }`}
                          >
                            {t.modeVipSub}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#C81E1E] shrink-0">
                        {activeService.isVipOnly
                          ? t.modeVipIncluded
                          : `+${BARBER_CONFIG.vipUpgradeFee}${BARBER_CONFIG.currency}`}
                      </span>
                    </button>

                    {mode === 'vip' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 border border-[#0A0A0A]/20 bg-[#E5E1D8]/60"
                      >
                        <label
                          htmlFor="venue-input"
                          className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0A0A0A]/75 mb-2"
                        >
                          {t.venueLabel}
                        </label>
                        <input
                          id="venue-input"
                          type="text"
                          value={venueAddress}
                          onChange={(e) => setVenueAddress(e.target.value)}
                          placeholder={t.venuePlaceholder}
                          className="w-full px-3.5 py-3 bg-[#F3F1EC] border border-[#0A0A0A]/25 focus:border-[#0A0A0A] outline-none text-sm"
                        />
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: Date & Time Slots */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-2xl uppercase">{t.step3Title}</h3>
                      <p className="text-xs text-[#0A0A0A]/65 mt-1">{t.step3Sub}</p>
                    </div>

                    {/* 14-day horizontal date strip */}
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {upcomingDays.map((day) => {
                        const iso = formatDateISO(day);
                        const active = iso === dateISO;
                        const weekday = day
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
                            onClick={() => {
                              setDateISO(iso);
                              setSelectedSlot('');
                            }}
                            className={`shrink-0 w-[64px] py-3 border flex flex-col items-center gap-0.5 transition-colors ${
                              active
                                ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#0A0A0A]'
                                : 'bg-[#F3F1EC] text-[#0A0A0A] border-[#0A0A0A]/20 hover:border-[#0A0A0A]'
                            }`}
                          >
                            <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-70">
                              {weekday}
                            </span>
                            <span className="font-display text-2xl leading-none">{dayNum}</span>
                            <span className="font-mono text-[9px] uppercase opacity-60">
                              {month}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Period Filter */}
                    <div className="grid grid-cols-3 border border-[#0A0A0A]/20 p-0.5 bg-[#E5E1D8]/50">
                      {(['morning', 'afternoon', 'night'] as SlotPeriod[]).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPeriod(p)}
                          className={`py-2 font-mono text-[10px] font-semibold tracking-[0.16em] transition-colors ${
                            period === p
                              ? 'bg-[#0A0A0A] text-[#F3F1EC]'
                              : 'text-[#0A0A0A]/65 hover:text-[#0A0A0A]'
                          }`}
                        >
                          {t.periods[p]}
                        </button>
                      ))}
                    </div>

                    {/* Slot Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {BARBER_CONFIG.timeSlots[period].map((slot) => {
                        const taken = occupiedSlots.has(slot);
                        const active = selectedSlot === slot && !taken;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={taken}
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-4 px-3 border flex flex-col items-center justify-center gap-1 transition-all ${
                              taken
                                ? 'bg-[#E5E1D8]/60 border-[#0A0A0A]/10 text-[#0A0A0A]/35 line-through cursor-not-allowed'
                                : active
                                ? 'bg-[#C81E1E] text-[#F3F1EC] border-[#C81E1E] shadow-sm'
                                : 'bg-[#F3F1EC] border-[#0A0A0A]/25 hover:border-[#0A0A0A] text-[#0A0A0A]'
                            }`}
                          >
                            <span className="font-mono text-sm font-semibold">{slot}</span>
                            <span className="font-mono text-[9px] tracking-[0.14em] opacity-80">
                              {taken ? t.booked : active ? t.selected : `${totalDurationMin}m`}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected date/time badge */}
                    <div className="flex items-center gap-2.5 p-3.5 border border-[#0A0A0A]/15 bg-[#E5E1D8]/50 font-mono text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-[#C81E1E]" />
                      <span className="uppercase">{formatReadableDate(dateISO, lang)}</span>
                      <span className="text-[#0A0A0A]/35">·</span>
                      <Clock className="w-3.5 h-3.5 text-[#0A0A0A]/60" />
                      <span className="font-semibold">{selectedSlot || '—'}</span>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: Client Details & Channel */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-2xl uppercase">{t.step4Title}</h3>
                      <p className="text-xs text-[#0A0A0A]/65 mt-1">{t.step4Sub}</p>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A0A0A]/75 mb-1.5"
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
                          className="w-full px-3.5 py-3 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] outline-none text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="client-phone"
                            className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A0A0A]/75 mb-1.5"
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
                            className="w-full px-3.5 py-3 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="client-ig"
                            className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A0A0A]/75 mb-1.5"
                          >
                            {t.igLabel}
                          </label>
                          <input
                            id="client-ig"
                            type="text"
                            value={clientInstagram}
                            onChange={(e) => setClientInstagram(e.target.value)}
                            placeholder={t.igPlaceholder}
                            className="w-full px-3.5 py-3 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="client-notes"
                          className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A0A0A]/75 mb-1.5"
                        >
                          {t.notesLabel}
                        </label>
                        <textarea
                          id="client-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="w-full px-3.5 py-2.5 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] outline-none text-sm resize-none"
                        />
                      </div>
                    </div>

                    {/* Preferred Channel Selector */}
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A0A0A]/75 mb-2">
                        {t.channelLabel}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setChannel('whatsapp')}
                          className={`p-3.5 border text-left transition-colors ${
                            channel === 'whatsapp'
                              ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#0A0A0A]'
                              : 'border-[#0A0A0A]/25 hover:border-[#0A0A0A]'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                            <MessageCircle
                              className={`w-4 h-4 ${
                                channel === 'whatsapp' ? 'text-[#22C55E]' : 'text-[#0A0A0A]'
                              }`}
                            />
                            WhatsApp
                          </div>
                          <p
                            className={`text-[10px] mt-1 ${
                              channel === 'whatsapp' ? 'text-[#F3F1EC]/70' : 'text-[#0A0A0A]/60'
                            }`}
                          >
                            {t.channelWhatsappSub}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setChannel('telegram')}
                          className={`p-3.5 border text-left transition-colors ${
                            channel === 'telegram'
                              ? 'bg-[#0A0A0A] text-[#F3F1EC] border-[#0A0A0A]'
                              : 'border-[#0A0A0A]/25 hover:border-[#0A0A0A]'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                            <Send
                              className={`w-4 h-4 ${
                                channel === 'telegram' ? 'text-[#38BDF8]' : 'text-[#0A0A0A]'
                              }`}
                            />
                            Telegram
                          </div>
                          <p
                            className={`text-[10px] mt-1 ${
                              channel === 'telegram' ? 'text-[#F3F1EC]/70' : 'text-[#0A0A0A]/60'
                            }`}
                          >
                            {t.channelTelegramSub}
                          </p>
                        </button>
                      </div>
                    </div>

                    {error && (
                      <p className="font-mono text-xs text-[#C81E1E] border border-[#C81E1E]/40 bg-[#C81E1E]/5 px-3 py-2">
                        {error}
                      </p>
                    )}

                    {/* Mini message preview */}
                    <div className="border border-[#0A0A0A]/15 bg-[#E5E1D8]/50 p-3.5">
                      <p className="font-mono text-[9px] tracking-[0.2em] text-[#0A0A0A]/55 mb-2">
                        {t.previewLabel}
                      </p>
                      <pre className="font-mono text-[10px] leading-relaxed text-[#0A0A0A]/80 whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
                        {previewMessage}
                      </pre>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: Instant Confirmation Ticket */}
                {step === 5 && createdBooking && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <div className="text-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#15803D] font-mono text-[10px] font-semibold tracking-[0.18em]">
                        <Check className="w-3 h-3" />
                        {t.step5Badge}
                      </span>
                      <h3 className="mt-3 font-display text-4xl uppercase leading-none">
                        {t.step5Title}
                      </h3>
                      <p className="mt-2 text-xs text-[#0A0A0A]/70 max-w-sm mx-auto">
                        {t.step5Sub}
                      </p>
                    </div>

                    {/* Concert-pass / Hang-tag Ticket */}
                    <div className="relative bg-[#0A0A0A] text-[#F3F1EC] p-6 border border-[#0A0A0A] overflow-hidden">
                      <CornerMarks light size="w-3 h-3" />
                      <div className="flex items-center justify-between pb-4 border-b border-dashed border-[#F3F1EC]/25">
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.22em] text-[#F3F1EC]/55">
                            {t.ticketFields.pass}
                          </p>
                          <p className="font-mono text-sm font-semibold text-[#C81E1E]">
                            {createdBooking.id}
                          </p>
                        </div>
                        <span className="font-display text-2xl leading-none">BLANC 011</span>
                      </div>

                      <dl className="py-4 space-y-2.5 text-xs font-mono border-b border-dashed border-[#F3F1EC]/25">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#F3F1EC]/55">{t.ticketFields.service}</dt>
                          <dd className="text-right font-semibold">{activeService.name[lang]}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#F3F1EC]/55">{t.ticketFields.addons}</dt>
                          <dd className="text-right">
                            {selectedAddons.length > 0
                              ? selectedAddons.map((a) => a.name[lang]).join(', ')
                              : t.ticketFields.none}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#F3F1EC]/55">{t.ticketFields.mode}</dt>
                          <dd className="text-right">
                            {createdBooking.mode === 'vip'
                              ? t.ticketFields.modeVip
                              : t.ticketFields.modeStudio}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#F3F1EC]/55">{t.ticketFields.when}</dt>
                          <dd className="text-right uppercase">
                            {formatReadableDate(createdBooking.dateISO, lang)} ·{' '}
                            {createdBooking.slot}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#F3F1EC]/55">{t.ticketFields.client}</dt>
                          <dd className="text-right">{createdBooking.clientName}</dd>
                        </div>
                      </dl>

                      <div className="pt-4 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3F1EC]/55">
                          {t.ticketFields.total} ({createdBooking.totalDurationMin} MIN)
                        </span>
                        <span className="font-display text-3xl leading-none">
                          {createdBooking.totalPriceEur}
                          {BARBER_CONFIG.currency}
                        </span>
                      </div>
                    </div>

                    {/* Primary dispatch CTAs: WhatsApp & Telegram */}
                    <div className="space-y-2.5">
                      <a
                        href={buildWhatsAppUrl(previewMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 font-mono text-xs font-semibold tracking-[0.18em] transition-colors ${
                          channel === 'whatsapp'
                            ? 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                            : 'bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#16A34A]'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.sendWhatsapp}</span>
                      </a>

                      <a
                        href={buildTelegramUrl(previewMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 font-mono text-xs font-semibold tracking-[0.18em] transition-colors ${
                          channel === 'telegram'
                            ? 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
                            : 'border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]'
                        }`}
                      >
                        <Send className="w-4 h-4" />
                        <span>{t.sendTelegram}</span>
                      </a>
                    </div>

                    {/* Utility actions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="py-3 px-4 border border-[#0A0A0A]/25 hover:border-[#0A0A0A] font-mono text-[10px] font-semibold tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? t.copied : t.copyMessage}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadIcsInvite(createdBooking, activeService.name[lang])}
                        className="py-3 px-4 border border-[#0A0A0A]/25 hover:border-[#0A0A0A] font-mono text-[10px] font-semibold tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.downloadIcs}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full py-2.5 font-mono text-[10px] tracking-[0.2em] text-[#0A0A0A]/60 hover:text-[#0A0A0A] underline underline-offset-4"
                    >
                      {t.newBooking}
                    </button>

                    {BARBER_CONFIG.contact.isDemoContact && (
                      <p className="font-mono text-[10px] text-center text-[#0A0A0A]/50 border-t border-[#0A0A0A]/15 pt-3">
                        {t.demoNotice}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Navigation Bar (Steps 1-4) */}
            {step < 5 && (
              <div className="px-5 md:px-7 py-4 bg-[#E5E1D8] border-t border-[#0A0A0A]/20 flex items-center justify-between gap-4 shrink-0">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[#0A0A0A]/60">
                    {t.totalLabel} · {totalDurationMin} MIN
                  </p>
                  <p className="font-display text-3xl leading-none text-[#0A0A0A]">
                    {totalPriceEur}
                    {BARBER_CONFIG.currency}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setStep((prev) => prev - 1);
                      }}
                      className="px-4 py-3.5 border border-[#0A0A0A]/30 hover:border-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] inline-flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.back}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!canProceed}
                    onClick={handleNext}
                    className={`px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.18em] inline-flex items-center gap-2 transition-colors ${
                      !canProceed
                        ? 'bg-[#0A0A0A]/30 text-[#F3F1EC] cursor-not-allowed'
                        : step === 4
                        ? 'bg-[#C81E1E] text-[#F3F1EC] hover:bg-[#a81818]'
                        : 'bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#C81E1E]'
                    }`}
                  >
                    <span>{step === 4 ? t.confirm : t.continue}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
