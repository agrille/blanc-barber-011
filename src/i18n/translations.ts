import type { Lang } from '../config/barber';

export const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      cuts: string;
      services: string;
      vip: string;
      hours: string;
      myBookings: string;
      book: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      imageAltMain: string;
      imageAltPortrait: string;
    };
    craft: {
      headingLead: string;
      headingAccent: string;
      body: string;
      caption: string;
      cta: string;
    };
    kineticBand: {
      lineOne: string;
      lineTwo: string;
    };
    lookbook: {
      heading: string;
      bookCut: string;
      minLabel: string;
    };
    services: {
      heading: string;
      filters: {
        all: string;
        fade: string;
        mullet: string;
        crop: string;
        vip: string;
      };
      choose: string;
      addonsHeading: string;
      vipUpgradeNote: string;
      minLabel: string;
    };
    backstage: {
      heading: string;
      studioTitle: string;
      studioFacts: string[];
      vipTitle: string;
      vipFacts: string[];
      bookStudio: string;
      bookVip: string;
    };
    scene: {
      heading: string;
    };
    availability: {
      heading: string;
      subtitle: string;
      today: string;
      taken: string;
      open: string;
      periods: {
        morning: string;
        afternoon: string;
        night: string;
      };
    };
    studioInfo: {
      heading: string;
      locationBody: string;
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
      addonsOptional: string;
      modeTitle: string;
      modeStudioTitle: string;
      modeStudioSub: string;
      modeStudioPrice: string;
      modeVipTitle: string;
      modeVipSub: string;
      modeVipIncluded: string;
      venueLabel: string;
      venuePlaceholder: string;
      step2Title: string;
      step2Sub: string;
      periods: {
        morning: string;
        afternoon: string;
        night: string;
      };
      booked: string;
      selected: string;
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
      slotRequiredErr: string;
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
        addons: string;
        mode: string;
        when: string;
        client: string;
        total: string;
        none: string;
        modeStudio: string;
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
      addons: string;
      mode: string;
      modeStudio: string;
      modeVip: string;
      location: string;
      date: string;
      time: string;
      duration: string;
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
      hours: 'Horario',
      myBookings: 'Citas',
      book: 'Reservar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      title: 'Blanc 011',
      subtitle: 'A Coruña · Estudio privado & VIP.',
      primaryCta: 'Reservar cita',
      secondaryCta: 'Ver cortes',
      imageAltMain: 'Herramientas de barbería negro mate en estudio privado',
      imageAltPortrait: 'Retrato editorial de corte skin fade limpio con tatuaje fino en el cuello',
    },
    craft: {
      headingLead: 'Una silla.',
      headingAccent: 'Cero prisa.',
      body: 'Estudio privado y backstage en A Coruña. Cita 1 a 1 por chat.',
      caption: 'Plancha en dos tintas — mueve el cursor.',
      cta: 'Servicios',
    },
    kineticBand: {
      lineOne: 'FADE · MULLET · CROP · VIP · ',
      lineTwo: 'A Coruña · Estudio privado · Backstage · ',
    },
    lookbook: {
      heading: 'Cortes',
      bookCut: 'Reservar',
      minLabel: 'min',
    },
    services: {
      heading: 'Servicios',
      filters: {
        all: 'Todos',
        fade: 'Fade',
        mullet: 'Mullet',
        crop: 'Crop',
        vip: 'VIP',
      },
      choose: 'Elegir',
      addonsHeading: 'Extras',
      vipUpgradeNote: 'VIP / backstage en cualquier corte (+20 €).',
      minLabel: 'min',
    },
    backstage: {
      heading: 'Estudio / VIP',
      studioTitle: 'Estudio',
      studioFacts: ['1 a 1 sin espera', 'A Coruña · privado', 'Dirección por chat'],
      vipTitle: 'VIP / Backstage',
      vipFacts: ['Sala, hotel o casa', '+20 € estándar · 50 € VIP', 'Noches bajo cita'],
      bookStudio: 'Reservar estudio',
      bookVip: 'Reservar VIP',
    },
    scene: {
      heading: 'Escena',
    },
    availability: {
      heading: 'Huecos',
      subtitle: 'Elige una hora para reservar.',
      today: 'Hoy',
      taken: 'Ocupado',
      open: 'Libre',
      periods: {
        morning: 'Mañana',
        afternoon: 'Tarde',
        night: 'Noche',
      },
    },
    studioInfo: {
      heading: 'Horario',
      locationBody: 'Dirección privada en A Coruña enviada al confirmar.',
      demoNote: 'Demo: edita WhatsApp y Telegram en src/config/barber.ts.',
      bookCta: 'Reservar cita',
    },
    booking: {
      title: 'Reservar cita',
      steps: ['Servicio', 'Fecha y hora', 'Datos', 'Enviar'],
      continue: 'Continuar',
      back: 'Atrás',
      confirm: 'Crear solicitud',
      totalLabel: 'Total estimado',
      step1Title: 'Elige tu corte',
      step1Sub: 'Servicio, extras y estudio o VIP.',
      addonsOptional: 'Extras',
      modeTitle: 'Modalidad',
      modeStudioTitle: 'Estudio privado',
      modeStudioSub: 'A Coruña · Dirección al confirmar',
      modeStudioPrice: 'Incluido',
      modeVipTitle: 'VIP / backstage',
      modeVipSub: 'Sala, hotel, shoot o casa',
      modeVipIncluded: 'Incluido',
      venueLabel: 'Lugar o zona',
      venuePlaceholder: 'Ej: Playa Club, centro, Riazor...',
      step2Title: 'Fecha y hora',
      step2Sub: 'Horas tachadas ya ocupadas.',
      periods: {
        morning: 'Mañana',
        afternoon: 'Tarde',
        night: 'Noche VIP',
      },
      booked: 'Ocupado',
      selected: 'Elegido',
      step3Title: 'Tus datos',
      step3Sub: 'Sin registro. Se abre el chat listo para enviar.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej: Martín López',
      phoneLabel: 'Teléfono / WhatsApp',
      phonePlaceholder: '+34 612 345 678',
      igLabel: 'Instagram (opcional)',
      igPlaceholder: '@tuusuario',
      notesLabel: 'Notas (opcional)',
      notesPlaceholder: 'Fade bajo, volumen arriba, hora del bolo...',
      channelLabel: 'Enviar por',
      channelWhatsappSub: 'Abre WhatsApp con el mensaje',
      channelTelegramSub: 'Abre Telegram con el resumen',
      requiredErr: 'Escribe tu nombre y teléfono.',
      slotRequiredErr: 'Elige una hora libre.',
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
        addons: 'Extras',
        mode: 'Lugar',
        when: 'Fecha',
        client: 'Cliente',
        total: 'Total',
        none: 'Ninguno',
        modeStudio: 'Estudio privado',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'Mis citas',
      empty: 'Sin citas guardadas.',
      cancel: 'Liberar',
      close: 'Cerrar',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      book: 'Reservar',
      rights: '© 2026 Blanc 011 · A Coruña',
    },
    msgTemplate: {
      header: 'Nueva reserva — Blanc 011',
      ticket: 'Referencia',
      service: 'Servicio',
      addons: 'Extras',
      mode: 'Modalidad',
      modeStudio: 'Estudio privado (A Coruña)',
      modeVip: 'VIP / Backstage / Domicilio',
      location: 'Lugar',
      date: 'Fecha',
      time: 'Hora',
      duration: 'Duración',
      total: 'Total estimado',
      client: 'Cliente',
      phone: 'Teléfono',
      ig: 'Instagram',
      notes: 'Notas',
      closing: 'Hola Andrew, te envío esta reserva desde la web para confirmar.',
    },
  },
  en: {
    nav: {
      cuts: 'Cuts',
      services: 'Services',
      vip: 'VIP',
      hours: 'Hours',
      myBookings: 'Bookings',
      book: 'Book',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      title: 'Blanc 011',
      subtitle: 'A Coruña · Private studio & VIP.',
      primaryCta: 'Book cut',
      secondaryCta: 'View cuts',
      imageAltMain: 'Matte black barber tools in a private studio',
      imageAltPortrait: 'Editorial portrait showing a clean skin fade and fine-line neck tattoo',
    },
    craft: {
      headingLead: 'One chair.',
      headingAccent: 'Zero rush.',
      body: 'Private studio and backstage cuts in A Coruña. 1-on-1 by chat.',
      caption: 'Two-ink print plate — move cursor.',
      cta: 'Services',
    },
    kineticBand: {
      lineOne: 'FADE · MULLET · CROP · VIP · ',
      lineTwo: 'A Coruña · Private studio · Backstage · ',
    },
    lookbook: {
      heading: 'Cuts',
      bookCut: 'Book',
      minLabel: 'min',
    },
    services: {
      heading: 'Services',
      filters: {
        all: 'All',
        fade: 'Fade',
        mullet: 'Mullet',
        crop: 'Crop',
        vip: 'VIP',
      },
      choose: 'Choose',
      addonsHeading: 'Add-ons',
      vipUpgradeNote: 'VIP / backstage on any cut (+20 €).',
      minLabel: 'min',
    },
    backstage: {
      heading: 'Studio / VIP',
      studioTitle: 'Studio',
      studioFacts: ['1-on-1, zero queue', 'A Coruña · private', 'Address sent by chat'],
      vipTitle: 'VIP / Backstage',
      vipFacts: ['Venue, hotel or home', '+20 € std · 50 € VIP', 'Late hours on request'],
      bookStudio: 'Book studio',
      bookVip: 'Book VIP',
    },
    scene: {
      heading: 'Scene',
    },
    availability: {
      heading: 'Open times',
      subtitle: 'Pick an open hour to book.',
      today: 'Today',
      taken: 'Taken',
      open: 'Open',
      periods: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        night: 'Late',
      },
    },
    studioInfo: {
      heading: 'Hours',
      locationBody: 'Private A Coruña address sent once confirmed.',
      demoNote: 'Demo: edit WhatsApp & Telegram in src/config/barber.ts.',
      bookCta: 'Book cut',
    },
    booking: {
      title: 'Book a cut',
      steps: ['Service', 'Date & time', 'Details', 'Send'],
      continue: 'Continue',
      back: 'Back',
      confirm: 'Create request',
      totalLabel: 'Estimated total',
      step1Title: 'Pick your cut',
      step1Sub: 'Service, add-ons, and studio or VIP.',
      addonsOptional: 'Add-ons',
      modeTitle: 'Location',
      modeStudioTitle: 'Private studio',
      modeStudioSub: 'A Coruña · Address on confirm',
      modeStudioPrice: 'Included',
      modeVipTitle: 'VIP / backstage',
      modeVipSub: 'Venue, hotel, shoot or home',
      modeVipIncluded: 'Included',
      venueLabel: 'Venue or area',
      venuePlaceholder: 'e.g. Playa Club, center, Riazor...',
      step2Title: 'Date and time',
      step2Sub: 'Crossed-out hours are taken.',
      periods: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        night: 'Late VIP',
      },
      booked: 'Taken',
      selected: 'Selected',
      step3Title: 'Your details',
      step3Sub: 'No sign-up. Opens chat ready to send.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Martin',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+34 612 345 678',
      igLabel: 'Instagram (optional)',
      igPlaceholder: '@yourhandle',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'Low fade, top texture, show time...',
      channelLabel: 'Send via',
      channelWhatsappSub: 'Opens WhatsApp pre-filled',
      channelTelegramSub: 'Opens Telegram summary',
      requiredErr: 'Enter your name and phone.',
      slotRequiredErr: 'Choose an open time slot.',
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
        addons: 'Add-ons',
        mode: 'Location',
        when: 'Date',
        client: 'Client',
        total: 'Total',
        none: 'None',
        modeStudio: 'Private studio',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'My bookings',
      empty: 'No bookings saved.',
      cancel: 'Release',
      close: 'Close',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      book: 'Book',
      rights: '© 2026 Blanc 011 · A Coruña',
    },
    msgTemplate: {
      header: 'New booking — Blanc 011',
      ticket: 'Reference',
      service: 'Service',
      addons: 'Add-ons',
      mode: 'Location',
      modeStudio: 'Private studio (A Coruña)',
      modeVip: 'VIP / Backstage / On-call',
      location: 'Venue',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      total: 'Estimated total',
      client: 'Client',
      phone: 'Phone',
      ig: 'Instagram',
      notes: 'Notes',
      closing: 'Hi Andrew, sending this booking from the site to confirm.',
    },
  },
};
