/**
 * =========================================================================
 * BLANC 011 — SINGLE EDITABLE CONFIGURATION FILE
 * =========================================================================
 * Update WhatsApp number, Telegram handle, prices, hours, or Instagram
 * URLs right here. Every component, booking link, and message ticket reads
 * from this file automatically.
 */

export type Lang = 'es' | 'en';
export type ServiceCategory = 'fade' | 'mullet' | 'crop' | 'vip';
export type BookingMode = 'studio' | 'vip';
export type ContactChannel = 'whatsapp' | 'telegram';
export type SlotPeriod = 'morning' | 'afternoon' | 'night';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface BarberService {
  id: string;
  code: string;
  category: ServiceCategory;
  name: LocalizedText;
  description: LocalizedText;
  durationMin: number;
  priceEur: number;
  featured?: boolean;
  isVipOnly?: boolean;
}

export interface BarberAddon {
  id: string;
  code: string;
  name: LocalizedText;
  durationMin: number;
  priceEur: number;
}

export interface LookbookItem {
  id: string;
  code: string;
  category: ServiceCategory;
  serviceId: string;
  image: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  tag: string;
  aspect: 'portrait' | 'wide';
}

export interface SceneCredit {
  handle: string;
  label: string;
  role: LocalizedText;
  note?: string;
}

export interface StoredBooking {
  id: string;
  serviceId: string;
  addonIds: string[];
  mode: BookingMode;
  venueAddress?: string;
  dateISO: string; // YYYY-MM-DD
  slot: string; // HH:mm
  totalPriceEur: number;
  totalDurationMin: number;
  clientName: string;
  clientInstagram?: string;
  clientPhone: string;
  notes?: string;
  channel: ContactChannel;
  createdAt: string;
}

export const BARBER_CONFIG = {
  brand: {
    name: 'BLANC 011',
    shortName: '011',
    barberName: 'Andrew Blanco',
    handle: '@blanc.barber011',
    personalHandle: '@blanc.andrew',
    instagramUrl: 'https://www.instagram.com/blanc.barber011/',
    personalInstagramUrl: 'https://www.instagram.com/blanc.andrew/',
    city: 'A Coruña, Galicia',
    coordinates: '43.3623° N · 8.4115° W',
  },

  /**
   * DEMO CONTACT DETAILS — Replace these two lines with Andrew's real
   * WhatsApp number (international format, digits only) and Telegram user.
   */
  contact: {
    whatsappNumber: '34600000011', // e.g. 34612345678 (no +, no spaces)
    telegramUsername: 'blanc_barber011', // without @
    isDemoContact: true,
  },

  /** Extra fee when upgrading a standard cut to VIP / Backstage / Home call */
  vipUpgradeFee: 20,

  /** Currency symbol */
  currency: '€',

  /** Opening hours summary */
  hours: [
    { days: { es: 'Mar — Vie', en: 'Tue — Fri' }, time: '10:00 — 20:30' },
    { days: { es: 'Sábados', en: 'Saturdays' }, time: '10:00 — 19:00' },
    { days: { es: 'VIP / Backstage', en: 'VIP / Backstage' }, time: { es: 'Bajo cita · 21:15+', en: 'By request · 21:15+' } },
    { days: { es: 'Lun / Dom', en: 'Mon / Sun' }, time: { es: 'Cerrado · Solo VIP', en: 'Closed · VIP only' } },
  ],

  /** Core Booksy-style services */
  services: [
    {
      id: 'skin-fade',
      code: '#011-A',
      category: 'fade',
      name: {
        es: 'Skin / Mid / Low Fade',
        en: 'Skin / Mid / Low Fade',
      },
      description: {
        es: 'Degradado limpio al cero o navaja con línea precisa de sien y acabado mate natural.',
        en: 'Clean razor or zero skin fade with sharp temple linework and matte natural finish.',
      },
      durationMin: 40,
      priceEur: 20,
      featured: true,
    },
    {
      id: 'modern-mullet',
      code: '#011-B',
      category: 'mullet',
      name: {
        es: 'Modern Mullet / Burst Fade',
        en: 'Modern Mullet / Burst Fade',
      },
      description: {
        es: 'Laterales pulidos en curva alrededor de la oreja, nuca texturizada y silueta contemporánea.',
        en: 'Curved burst fade around the ear, textured back volume, sharp modern silhouette.',
      },
      durationMin: 45,
      priceEur: 22,
      featured: true,
    },
    {
      id: 'textured-crop',
      code: '#011-C',
      category: 'crop',
      name: {
        es: 'Textured Crop / Curly Trim',
        en: 'Textured Crop / Curly Trim',
      },
      description: {
        es: 'Trabajo de tijera y textura en parte superior con laterales taper o degradado sutil.',
        en: 'Scissor-worked texture and fringe on top paired with a crisp taper or subtle fade.',
      },
      durationMin: 40,
      priceEur: 20,
    },
    {
      id: 'cut-beard',
      code: '#011-D',
      category: 'fade',
      name: {
        es: 'Corte + Barba & Ritual Navaja',
        en: 'Cut + Beard & Razor Ritual',
      },
      description: {
        es: 'Sesión completa: fade o tijera + perfilado de barba con navaja, toalla tibia y bálsamo.',
        en: 'Full session: custom cut + razor beard sculpting, warm towel and soothing balm.',
      },
      durationMin: 60,
      priceEur: 28,
      featured: true,
    },
    {
      id: 'express-lineup',
      code: '#011-E',
      category: 'fade',
      name: {
        es: 'Perfilado Express / Line-Up',
        en: 'Express Line-Up / Shape',
      },
      description: {
        es: 'Retoque rápido de contornos, patillas, nuca y cejas para llegar impecable a la noche.',
        en: 'Quick edge-up on hairline, sideburns, neck and brows to stay sharp before going out.',
      },
      durationMin: 20,
      priceEur: 10,
    },
    {
      id: 'vip-backstage',
      code: '#011-VIP',
      category: 'vip',
      name: {
        es: 'VIP / Backstage Session',
        en: 'VIP / Backstage Session',
      },
      description: {
        es: 'Corte privado en backstage, hotel, set o domicilio en A Coruña. Ideal pre-show y shoots.',
        en: 'Private on-location cut for backstage, hotel, shoots or home calls across A Coruña.',
      },
      durationMin: 75,
      priceEur: 50,
      isVipOnly: true,
      featured: true,
    },
  ] as BarberService[],

  /** Optional add-ons selectable inside the booking flow */
  addons: [
    {
      id: 'freestyle-line',
      code: '+01',
      name: { es: 'Freestyle Line / Diseño', en: 'Freestyle Line / Design' },
      durationMin: 10,
      priceEur: 5,
    },
    {
      id: 'beard-trim',
      code: '+02',
      name: { es: 'Perfilado de Barba', en: 'Beard Sculpt & Line' },
      durationMin: 15,
      priceEur: 8,
    },
    {
      id: 'wash-style',
      code: '+03',
      name: { es: 'Lavado & Styling Mate', en: 'Wash & Matte Styling' },
      durationMin: 10,
      priceEur: 4,
    },
    {
      id: 'brows-razor',
      code: '+04',
      name: { es: 'Cejas a Navaja', en: 'Razor Brow Clean-Up' },
      durationMin: 5,
      priceEur: 4,
    },
  ] as BarberAddon[],

  /** Editorial lookbook grid referencing generated studio photos */
  lookbook: [
    {
      id: 'look-01',
      code: 'DROP 01 // FADE',
      category: 'fade',
      serviceId: 'skin-fade',
      image: '/images/look-fade.jpg',
      title: { es: 'Low Skin Precision', en: 'Low Skin Precision' },
      subtitle: { es: 'Sien limpia · Degradado limpio', en: 'Crisp temple · Clean blend' },
      tag: '20€ · 40 MIN',
      aspect: 'portrait',
    },
    {
      id: 'look-02',
      code: 'DROP 02 // MULLET',
      category: 'mullet',
      serviceId: 'modern-mullet',
      image: '/images/look-mullet.jpg',
      title: { es: 'Modern Burst Mullet', en: 'Modern Burst Mullet' },
      subtitle: { es: 'Curva de oreja · Textura viva', en: 'Curved fade · Raw texture' },
      tag: '22€ · 45 MIN',
      aspect: 'portrait',
    },
    {
      id: 'look-03',
      code: 'DROP 03 // CROP',
      category: 'crop',
      serviceId: 'textured-crop',
      image: '/images/look-crop.jpg',
      title: { es: 'Bleached Textured Crop', en: 'Bleached Textured Crop' },
      subtitle: { es: 'Flequillo editorial · Taper lateral', en: 'Editorial fringe · Side taper' },
      tag: '20€ · 40 MIN',
      aspect: 'portrait',
    },
    {
      id: 'look-04',
      code: 'DROP 04 // VIP',
      category: 'vip',
      serviceId: 'vip-backstage',
      image: '/images/studio-backstage.jpg',
      title: { es: 'After-Hours Backstage', en: 'After-Hours Backstage' },
      subtitle: { es: 'Privado · Pre-show · Domicilio', en: 'Private · Pre-show · On-call' },
      tag: '50€ · 75 MIN',
      aspect: 'wide',
    },
  ] as LookbookItem[],

  /** Authentic A Coruña / Galician scene credits from @blanc.barber011 & @blanc.andrew */
  sceneCredits: [
    {
      handle: '@playaclubcoruna',
      label: 'Playa Club Coruña',
      role: { es: 'Pre-show & Backstage', en: 'Pre-show & Backstage' },
      note: 'A Coruña',
    },
    {
      handle: '@bico.club',
      label: 'Bico Club',
      role: { es: 'Sesión Privada Club', en: 'Private Club Session' },
      note: 'Nightlife',
    },
    {
      handle: '@beatout.gal',
      label: 'Beatout.gal',
      role: { es: 'Artists & DJs Cut', en: 'Artists & DJs Cut' },
      note: 'Galicia',
    },
    {
      handle: '@lembranza_rock',
      label: 'Lembranza Rock',
      role: { es: 'Live Show Prep', en: 'Live Show Prep' },
      note: 'Festival',
    },
    {
      handle: '@ghosting_clvb',
      label: 'Ghosting Clvb',
      role: { es: 'Backstage Ready', en: 'Backstage Ready' },
      note: 'Club',
    },
    {
      handle: '@snakesessionss',
      label: 'Snake Sessions',
      role: { es: 'Set Styling', en: 'Set Styling' },
      note: 'Sessions',
    },
    {
      handle: '@traffichouseclub',
      label: 'Traffic House Club',
      role: { es: 'Streetwear Collab', en: 'Streetwear Collab' },
      note: 'Lookbook',
    },
  ] as SceneCredit[],

  /** Daily appointment slots grouped by period */
  timeSlots: {
    morning: ['10:00', '10:45', '11:30', '12:15', '13:00'],
    afternoon: ['16:00', '16:45', '17:30', '18:15', '19:00'],
    night: ['19:45', '20:30', '21:15'],
  } as Record<SlotPeriod, string[]>,
};

export const STORAGE_KEY = 'blanc011_bookings';

/** Returns YYYY-MM-DD in local time */
export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Generate next N bookable days starting from today */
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

/** Deterministic pseudo-booked slots so the demo feels alive like Booksy */
export function getDemoOccupiedSlots(dateISO: string): string[] {
  const all = [
    ...BARBER_CONFIG.timeSlots.morning,
    ...BARBER_CONFIG.timeSlots.afternoon,
    ...BARBER_CONFIG.timeSlots.night,
  ];
  let hash = 0;
  for (let i = 0; i < dateISO.length; i++) {
    hash = (hash * 31 + dateISO.charCodeAt(i)) % 997;
  }
  const occupied = new Set<string>();
  occupied.add(all[hash % 5]);
  occupied.add(all[5 + (hash % 5)]);
  if (hash % 2 === 0) {
    occupied.add(all[1 + ((hash * 3) % 4)]);
  }
  if (hash % 3 === 0) {
    occupied.add(all[10 + (hash % 2)]);
  }
  return Array.from(occupied);
}

/** Load user-created demo bookings from localStorage */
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

/** Generate clean ticket ID like BLC-011-482 */
export function generateTicketId(): string {
  const digits = Math.floor(100 + Math.random() * 900);
  return `BLC-011-${digits}`;
}

/** Find next realistic open slot for the hero live badge */
export function getNextAvailableSlot(): { isToday: boolean; slot: string; dateISO: string } {
  const today = new Date();
  const todayISO = formatDateISO(today);
  const taken = new Set([
    ...getDemoOccupiedSlots(todayISO),
    ...loadStoredBookings()
      .filter((b) => b.dateISO === todayISO)
      .map((b) => b.slot),
  ]);
  const all = [
    ...BARBER_CONFIG.timeSlots.afternoon,
    ...BARBER_CONFIG.timeSlots.night,
    ...BARBER_CONFIG.timeSlots.morning,
  ];
  const free = all.find((s) => !taken.has(s)) || '17:30';
  return { isToday: true, slot: free, dateISO: todayISO };
}

/** Build WhatsApp deep link with pre-filled booking text */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BARBER_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Build Telegram deep link (note: Telegram supports ?text= on t.me/<user> in modern clients) */
export function buildTelegramUrl(message: string): string {
  return `https://t.me/${BARBER_CONFIG.contact.telegramUsername}?text=${encodeURIComponent(message)}`;
}

/** Generate downloadable .ics calendar file for the booking ticket */
export function downloadIcsInvite(booking: StoredBooking, serviceName: string): void {
  const [y, m, d] = booking.dateISO.split('-').map(Number);
  const [hh, mm] = booking.slot.split(':').map(Number);
  const start = new Date(y, m - 1, d, hh, mm);
  const end = new Date(start.getTime() + booking.totalDurationMin * 60000);

  const fmt = (dt: Date) =>
    `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}${String(dt.getMinutes()).padStart(2, '0')}00`;

  const location =
    booking.mode === 'vip'
      ? booking.venueAddress || 'VIP / Backstage — A Coruña'
      : 'BLANC 011 Private Studio — A Coruña (dirección exacta por WhatsApp/Telegram)';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BLANC 011//Booking//ES',
    'BEGIN:VEVENT',
    `UID:${booking.id}@blanc011.vercel.app`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:BLANC 011 — ${serviceName}`,
    `DESCRIPTION:Ticket ${booking.id} · ${booking.totalPriceEur}€ · Andrew Blanco (@blanc.barber011)`,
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
