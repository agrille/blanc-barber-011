import type { BookingWindow, Lang } from '../config/barber';

export const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      cuts: string;
      services: string;
      vip: string;
      contact: string;
      myBookings: string;
      book: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      firstName: string;
      lastName: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      imageAltPortrait: string;
    };
    craft: {
      headingLead: string;
      headingAccent: string;
      body: string;
      caption: string;
      cta: string;
    };
    lookbook: {
      heading: string;
      bookCut: string;
    };
    services: {
      heading: string;
      choose: string;
    };
    backstage: {
      heading: string;
      privateTitle: string;
      privateFacts: string[];
      vipTitle: string;
      vipFacts: string[];
      bookPrivate: string;
      bookVip: string;
    };
    scene: {
      heading: string;
    };
    availability: {
      heading: string;
      subtitle: string;
      today: string;
      windows: Record<BookingWindow, string>;
      windowHints: Record<BookingWindow, string>;
    };
    contact: {
      heading: string;
      body: string;
      demoNote: string;
      bookCta: string;
    };
    booking: {
      title: string;
      steps: [string, string, string, string];
      continue: string;
      back: string;
      confirm: string;
      totalLabel: string;
      step1Title: string;
      step1Sub: string;
      venueLabel: string;
      venuePlaceholder: string;
      step2Title: string;
      step2Sub: string;
      step3Title: string;
      step3Sub: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      igLabel: string;
      igPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      channelLabel: string;
      channelWhatsappSub: string;
      channelTelegramSub: string;
      requiredErr: string;
      step4Title: string;
      step4Sub: string;
      sendWhatsapp: string;
      sendTelegram: string;
      copyMessage: string;
      copied: string;
      downloadIcs: string;
      newBooking: string;
      demoNotice: string;
      ticketFields: {
        pass: string;
        service: string;
        mode: string;
        when: string;
        client: string;
        total: string;
        modePrivate: string;
        modeVip: string;
      };
    };
    myBookings: {
      title: string;
      empty: string;
      cancel: string;
      close: string;
      reopenWa: string;
      reopenTg: string;
    };
    footer: {
      book: string;
      rights: string;
    };
    msgTemplate: {
      header: string;
      ticket: string;
      service: string;
      mode: string;
      modePrivate: string;
      modeVip: string;
      location: string;
      date: string;
      window: string;
      total: string;
      client: string;
      phone: string;
      ig: string;
      notes: string;
      closing: string;
    };
  }
> = {
  es: {
    nav: {
      cuts: 'Cortes',
      services: 'Servicios',
      vip: 'VIP',
      contact: 'Contacto',
      myBookings: 'Citas',
      book: 'Reservar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      firstName: 'Andrew',
      lastName: 'Blanc',
      subtitle: 'A Coruña · Privado & VIP.',
      primaryCta: 'Reservar cita',
      secondaryCta: 'Ver cortes',
      imageAltPortrait: 'Andrew Blanc — retrato en A Coruña',
    },
    craft: {
      headingLead: 'Una silla.',
      headingAccent: 'Cero prisa.',
      body: 'Andrew Blanc · A Coruña. Corte privado y backstage por chat.',
      caption: 'Plancha en dos tintas — mueve el cursor.',
      cta: 'Servicios',
    },
    lookbook: {
      heading: 'Cortes',
      bookCut: 'Reservar',
    },
    services: {
      heading: 'Servicios',
      choose: 'Elegir',
    },
    backstage: {
      heading: 'Privado / VIP',
      privateTitle: 'Privado',
      privateFacts: ['15 € todos los cortes', '20 € corte + barba', 'A Coruña · cita por chat'],
      vipTitle: 'VIP / Backstage',
      vipFacts: ['50 € sesión completa', 'Sala, hotel o domicilio', 'Pre-show y rodajes'],
      bookPrivate: 'Reservar corte',
      bookVip: 'Reservar VIP',
    },
    scene: {
      heading: 'Escena',
    },
    availability: {
      heading: 'Reserva rápida',
      subtitle: 'Elige día y franja.',
      today: 'Hoy',
      windows: {
        morning: 'Mañana',
        afternoon: 'Tarde',
        night: 'Noche VIP',
      },
      windowHints: {
        morning: 'Consultar disponibilidad',
        afternoon: 'Consultar disponibilidad',
        night: 'Pre-show / late night',
      },
    },
    contact: {
      heading: 'Contacto',
      body: 'A Coruña. La ubicación exacta se confirma al escribir por WhatsApp o Telegram.',
      demoNote: 'Demo: edita WhatsApp y Telegram en src/config/barber.ts.',
      bookCta: 'Reservar cita',
    },
    booking: {
      title: 'Reservar',
      steps: ['Servicio', 'Día', 'Datos', 'Enviar'],
      continue: 'Continuar',
      back: 'Atrás',
      confirm: 'Crear solicitud',
      totalLabel: 'Total',
      step1Title: 'Elige tu servicio',
      step1Sub: '15 € cortes · 20 € con barba · 50 € VIP / backstage.',
      venueLabel: 'Lugar o zona',
      venuePlaceholder: 'Ej: Playa Club, centro, hotel...',
      step2Title: 'Día y franja',
      step2Sub: 'Indica cuándo te viene bien y concretamos la hora por chat.',
      step3Title: 'Tus datos',
      step3Sub: 'Sin registro. Se abre el chat listo para enviar.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej: Martín López',
      phoneLabel: 'Teléfono / WhatsApp',
      phonePlaceholder: '+34 612 345 678',
      igLabel: 'Instagram (opcional)',
      igPlaceholder: '@tuusuario',
      notesLabel: 'Hora preferida / notas (opcional)',
      notesPlaceholder: 'Ej: me viene bien hacia las 18:00, fade bajo...',
      channelLabel: 'Enviar por',
      channelWhatsappSub: 'Abre WhatsApp con el mensaje',
      channelTelegramSub: 'Abre Telegram con el resumen',
      requiredErr: 'Escribe tu nombre y teléfono.',
      step4Title: 'Listo para enviar',
      step4Sub: 'Pulsa WhatsApp o Telegram para confirmar con Andrew.',
      sendWhatsapp: 'Enviar por WhatsApp',
      sendTelegram: 'Enviar por Telegram',
      copyMessage: 'Copiar mensaje',
      copied: 'Copiado',
      downloadIcs: 'Guardar (.ics)',
      newBooking: 'Nueva reserva',
      demoNotice: 'Demo local. Edita teléfono y usuario en src/config/barber.ts.',
      ticketFields: {
        pass: 'Ref.',
        service: 'Servicio',
        mode: 'Modalidad',
        when: 'Día y franja',
        client: 'Cliente',
        total: 'Total',
        modePrivate: 'Privado (A Coruña)',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'Mis citas',
      empty: 'Sin citas guardadas.',
      cancel: 'Eliminar',
      close: 'Cerrar',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      book: 'Reservar',
      rights: '© 2026 Andrew Blanc · A Coruña',
    },
    msgTemplate: {
      header: 'Nueva reserva — Andrew Blanc',
      ticket: 'Referencia',
      service: 'Servicio',
      mode: 'Modalidad',
      modePrivate: 'Privado (A Coruña)',
      modeVip: 'VIP / Backstage / Domicilio',
      location: 'Lugar',
      date: 'Día',
      window: 'Franja',
      total: 'Total',
      client: 'Cliente',
      phone: 'Teléfono',
      ig: 'Instagram',
      notes: 'Notas',
      closing: 'Hola Andrew, te envío esta reserva desde la web para concretar hora.',
    },
  },
  en: {
    nav: {
      cuts: 'Cuts',
      services: 'Services',
      vip: 'VIP',
      contact: 'Contact',
      myBookings: 'Bookings',
      book: 'Book',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      firstName: 'Andrew',
      lastName: 'Blanc',
      subtitle: 'A Coruña · Private & VIP.',
      primaryCta: 'Book cut',
      secondaryCta: 'View cuts',
      imageAltPortrait: 'Andrew Blanc — portrait in A Coruña',
    },
    craft: {
      headingLead: 'One chair.',
      headingAccent: 'Zero rush.',
      body: 'Andrew Blanc · A Coruña. Private and backstage cuts by chat.',
      caption: 'Two-ink print plate — move cursor.',
      cta: 'Services',
    },
    lookbook: {
      heading: 'Cuts',
      bookCut: 'Book',
    },
    services: {
      heading: 'Services',
      choose: 'Choose',
    },
    backstage: {
      heading: 'Private / VIP',
      privateTitle: 'Private',
      privateFacts: ['15 € all cuts', '20 € cut + beard', 'A Coruña · by chat'],
      vipTitle: 'VIP / Backstage',
      vipFacts: ['50 € full session', 'Venue, hotel or home', 'Pre-show & shoots'],
      bookPrivate: 'Book cut',
      bookVip: 'Book VIP',
    },
    scene: {
      heading: 'Scene',
    },
    availability: {
      heading: 'Quick book',
      subtitle: 'Pick a day and window.',
      today: 'Today',
      windows: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        night: 'Late VIP',
      },
      windowHints: {
        morning: 'Confirm time by chat',
        afternoon: 'Confirm time by chat',
        night: 'Pre-show / late night',
      },
    },
    contact: {
      heading: 'Contact',
      body: 'A Coruña. Exact location is shared once you message on WhatsApp or Telegram.',
      demoNote: 'Demo: edit WhatsApp & Telegram in src/config/barber.ts.',
      bookCta: 'Book cut',
    },
    booking: {
      title: 'Book',
      steps: ['Service', 'Day', 'Details', 'Send'],
      continue: 'Continue',
      back: 'Back',
      confirm: 'Create request',
      totalLabel: 'Total',
      step1Title: 'Pick your service',
      step1Sub: '15 € cuts · 20 € with beard · 50 € VIP / backstage.',
      venueLabel: 'Venue or area',
      venuePlaceholder: 'e.g. Playa Club, center, hotel...',
      step2Title: 'Day and window',
      step2Sub: 'Pick your preferred window and confirm exact time over chat.',
      step3Title: 'Your details',
      step3Sub: 'No sign-up. Opens chat ready to send.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Martin',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+34 612 345 678',
      igLabel: 'Instagram (optional)',
      igPlaceholder: '@yourhandle',
      notesLabel: 'Preferred hour / notes (optional)',
      notesPlaceholder: 'e.g. around 6pm, low skin fade...',
      channelLabel: 'Send via',
      channelWhatsappSub: 'Opens WhatsApp pre-filled',
      channelTelegramSub: 'Opens Telegram summary',
      requiredErr: 'Enter your name and phone.',
      step4Title: 'Ready to send',
      step4Sub: 'Tap WhatsApp or Telegram to confirm with Andrew.',
      sendWhatsapp: 'Send on WhatsApp',
      sendTelegram: 'Send on Telegram',
      copyMessage: 'Copy message',
      copied: 'Copied',
      downloadIcs: 'Save (.ics)',
      newBooking: 'Book another',
      demoNotice: 'Local demo. Edit phone & handle in src/config/barber.ts.',
      ticketFields: {
        pass: 'Ref.',
        service: 'Service',
        mode: 'Mode',
        when: 'Day & window',
        client: 'Client',
        total: 'Total',
        modePrivate: 'Private (A Coruña)',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'My bookings',
      empty: 'No bookings saved.',
      cancel: 'Remove',
      close: 'Close',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      book: 'Book',
      rights: '© 2026 Andrew Blanc · A Coruña',
    },
    msgTemplate: {
      header: 'New booking — Andrew Blanc',
      ticket: 'Reference',
      service: 'Service',
      mode: 'Mode',
      modePrivate: 'Private (A Coruña)',
      modeVip: 'VIP / Backstage / On-call',
      location: 'Venue',
      date: 'Day',
      window: 'Window',
      total: 'Total',
      client: 'Client',
      phone: 'Phone',
      ig: 'Instagram',
      notes: 'Notes',
      closing: 'Hi Andrew, sending this booking from the site to lock in a time.',
    },
  },
};
