/**
 * =========================================================================
 * ANDREW BLANC — SINGLE EDITABLE CONFIGURATION FILE
 * =========================================================================
 * Edit WhatsApp number, Telegram handle, prices, or Instagram URL here.
 */

export type Lang = 'es' | 'en';
export type BookingMode = 'private' | 'vip';
export type ContactChannel = 'whatsapp' | 'telegram';
export type BookingWindow = 'morning' | 'afternoon' | 'night';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface BarberService {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  priceEur: number;
  image: string;
  isVipOnly?: boolean;
}

export interface LookbookItem {
  id: string;
  serviceId: string;
  image: string;
  title: LocalizedText;
  priceEur: number;
}

export interface SceneCredit {
  label: string;
  role: LocalizedText;
}

export interface StoredBooking {
  id: string;
  serviceId: string;
  mode: BookingMode;
  venueAddress?: string;
  dateISO: string; // YYYY-MM-DD
  window: BookingWindow;
  totalPriceEur: number;
  clientName: string;
  clientInstagram?: string;
  clientPhone: string;
  notes?: string;
  channel: ContactChannel;
  createdAt: string;
}

export const BARBER_CONFIG = {
  brand: {
    name: 'Andrew Blanc',
    shortName: 'AB',
    handle: '@blanc.barber011',
    instagramUrl: 'https://www.instagram.com/blanc.barber011/',
    city: 'A Coruña',
  },

  /**
   * DEMO CONTACT DETAILS — Replace with Andrew's real WhatsApp number
   * (international digits only, no + or spaces) and Telegram username.
   */
  contact: {
    whatsappNumber: '34600000011',
    telegramUsername: 'blanc_barber011',
    isDemoContact: true,
  },

  currency: '€',

  /** Exact pricing: 15 € cuts, 20 € cut + beard, 50 € VIP / backstage */
  services: [
    {
      id: 'cut',
      name: {
        es: 'Corte (Fade / Mullet / Crop)',
        en: 'Cut (Fade / Mullet / Crop)',
      },
      description: {
        es: 'Degradado limpio, mullet o crop texturizado en sesión privada.',
        en: 'Clean fade, modern mullet or textured crop in a private session.',
      },
      priceEur: 15,
      image: '/images/look-fade.jpg',
    },
    {
      id: 'cut-beard',
      name: {
        es: 'Corte + Barba',
        en: 'Cut + Beard',
      },
      description: {
        es: 'Corte completo con perfilado y arreglo de barba a navaja.',
        en: 'Full haircut paired with razor beard shaping and finish.',
      },
      priceEur: 20,
      image: '/images/look-mullet.jpg',
    },
    {
      id: 'vip-backstage',
      name: {
        es: 'VIP / Backstage',
        en: 'VIP / Backstage',
      },
      description: {
        es: 'Desplazamiento privado a sala, hotel, rodaje o domicilio en A Coruña.',
        en: 'Private on-location cut at venue, hotel, shoot or home in A Coruña.',
      },
      priceEur: 50,
      image: '/images/andrew-hero.jpg',
      isVipOnly: true,
    },
  ] as BarberService[],

  /** Reference cuts (no studio photos, no durations) */
  lookbook: [
    {
      id: 'look-fade',
      serviceId: 'cut',
      image: '/images/look-fade.jpg',
      title: { es: 'Low Skin Fade', en: 'Low Skin Fade' },
      priceEur: 15,
    },
    {
      id: 'look-mullet',
      serviceId: 'cut',
      image: '/images/look-mullet.jpg',
      title: { es: 'Modern Burst Mullet', en: 'Modern Burst Mullet' },
      priceEur: 15,
    },
    {
      id: 'look-crop',
      serviceId: 'cut',
      image: '/images/look-crop.jpg',
      title: { es: 'Bleached Textured Crop', en: 'Bleached Textured Crop' },
      priceEur: 15,
    },
  ] as LookbookItem[],

  /** Real A Coruña scene credits — plain editorial text, NO external links */
  sceneCredits: [
    { label: 'Playa Club Coruña', role: { es: 'Pre-show & Backstage', en: 'Pre-show & Backstage' } },
    { label: 'Bico Club', role: { es: 'Sesión privada', en: 'Private session' } },
    { label: 'Beatout.gal', role: { es: 'Artists & DJs', en: 'Artists & DJs' } },
    { label: 'Lembranza Rock', role: { es: 'Live prep', en: 'Live prep' } },
    { label: 'Ghosting Clvb', role: { es: 'Backstage', en: 'Backstage' } },
    { label: 'Snake Sessions', role: { es: 'Set styling', en: 'Set styling' } },
    { label: 'Traffic House Club', role: { es: 'Streetwear collab', en: 'Streetwear collab' } },
  ] as SceneCredit[],

  /** Booking day windows (zero hardcoded clock hours) */
  windows: ['morning', 'afternoon', 'night'] as BookingWindow[],
};

export const STORAGE_KEY = 'andrew_blanc_bookings';

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getUpcomingDays(count = 14): Date[] {
  const days: Date[] = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const next = new Date(base);
    next.setDate(base.getDate() + i);
    days.push(next);
  }
  return days;
}

export function loadStoredBookings(): StoredBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredBookings(bookings: StoredBooking[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // ignore storage quota errors
  }
}

export function generateTicketId(): string {
  const digits = Math.floor(100 + Math.random() * 900);
  return `AB-${digits}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BARBER_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTelegramUrl(message: string): string {
  return `https://t.me/${BARBER_CONFIG.contact.telegramUsername}?text=${encodeURIComponent(message)}`;
}

export function downloadIcsInvite(
  booking: StoredBooking,
  serviceName: string,
  windowLabel: string
): void {
  const [y, m, d] = booking.dateISO.split('-').map(Number);
  const startDate = `${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`;
  const nextDay = new Date(y, m - 1, d + 1);
  const endDate = `${nextDay.getFullYear()}${String(nextDay.getMonth() + 1).padStart(2, '0')}${String(nextDay.getDate()).padStart(2, '0')}`;
  const location =
    booking.mode === 'vip'
      ? booking.venueAddress || 'VIP / Backstage — A Coruña'
      : 'Andrew Blanc — A Coruña (ubicación confirmada por chat)';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Andrew Blanc//Booking//ES',
    'BEGIN:VEVENT',
    `UID:${booking.id}@blanc-barber-011.vercel.app`,
    `DTSTART;VALUE=DATE:${startDate}`,
    `DTEND;VALUE=DATE:${endDate}`,
    `SUMMARY:Andrew Blanc — ${serviceName} (${windowLabel})`,
    `DESCRIPTION:Ref. ${booking.id} · ${booking.totalPriceEur}€ · @blanc.barber011`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${booking.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
