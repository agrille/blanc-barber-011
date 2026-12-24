import { BARBER_CONFIG, type BookingWindow, type Lang, type StoredBooking } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

export function formatReadableDate(dateISO: string, lang: Lang): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function buildBookingMessage(
  booking: {
    id: string;
    serviceId: string;
    mode: 'private' | 'vip';
    venueAddress?: string;
    dateISO: string;
    window: BookingWindow;
    totalPriceEur: number;
    clientName: string;
    clientPhone: string;
    clientInstagram?: string;
    notes?: string;
  },
  lang: Lang
): string {
  const t = TRANSLATIONS[lang].msgTemplate;
  const wLabels = TRANSLATIONS[lang].availability.windows;
  const service = BARBER_CONFIG.services.find((s) => s.id === booking.serviceId);

  const lines: string[] = [
    t.header,
    '────────────────────────',
    `${t.ticket}: ${booking.id}`,
    `${t.service}: ${service ? service.name[lang] : booking.serviceId}`,
    `${t.mode}: ${booking.mode === 'vip' ? t.modeVip : t.modePrivate}`,
  ];

  if (booking.mode === 'vip' && booking.venueAddress?.trim()) {
    lines.push(`${t.location}: ${booking.venueAddress.trim()}`);
  }

  lines.push(`${t.date}: ${formatReadableDate(booking.dateISO, lang)} (${booking.dateISO})`);
  lines.push(`${t.window}: ${wLabels[booking.window]}`);
  lines.push(`${t.total}: ${booking.totalPriceEur}${BARBER_CONFIG.currency}`);
  lines.push('────────────────────────');
  lines.push(`${t.client}: ${booking.clientName}`);
  lines.push(`${t.phone}: ${booking.clientPhone}`);

  if (booking.clientInstagram?.trim()) {
    lines.push(`${t.ig}: ${booking.clientInstagram.trim()}`);
  }

  if (booking.notes?.trim()) {
    lines.push(`${t.notes}: ${booking.notes.trim()}`);
  }

  lines.push('');
  lines.push(t.closing);

  return lines.join('\n');
}

export function buildMessageFromStored(booking: StoredBooking, lang: Lang): string {
  return buildBookingMessage(booking, lang);
}
