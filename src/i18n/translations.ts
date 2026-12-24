import type { Lang } from '../config/barber';

export const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      lookbook: string;
      services: string;
      backstage: string;
      studio: string;
      book: string;
      myBookings: string;
    };
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      titleLine3: string;
      manifesto: string;
      primaryCta: string;
      secondaryCta: string;
      nextSlotLabel: string;
      today: string;
      stampText: string;
      specLine: string;
      scrollHint: string;
    };
    marquee: string[];
    lookbook: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: {
        all: string;
        fade: string;
        mullet: string;
        crop: string;
        vip: string;
      };
      bookLook: string;
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      select: string;
      addonsTitle: string;
      addonsSubtitle: string;
      vipNote: string;
      minLabel: string;
    };
    backstage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      followBarber: string;
      followPersonal: string;
      tag: string;
    };
    studio: {
      eyebrow: string;
      title: string;
      subtitle: string;
      privacyNote: string;
      modes: {
        studioTag: string;
        studioTitle: string;
        studioDesc: string;
        studioPerks: string[];
        vipTag: string;
        vipTitle: string;
        vipDesc: string;
        vipPerks: string[];
      };
      hoursTitle: string;
      bookNow: string;
    };
    booking: {
      headerTag: string;
      title: string;
      steps: [string, string, string, string, string];
      continue: string;
      back: string;
      confirm: string;
      totalLabel: string;
      step1Title: string;
      step1Sub: string;
      addonsOptional: string;
      step2Title: string;
      step2Sub: string;
      modeStudioTitle: string;
      modeStudioSub: string;
      modeStudioPrice: string;
      modeVipTitle: string;
      modeVipSub: string;
      modeVipIncluded: string;
      venueLabel: string;
      venuePlaceholder: string;
      step3Title: string;
      step3Sub: string;
      periods: {
        morning: string;
        afternoon: string;
        night: string;
      };
      booked: string;
      selected: string;
      step4Title: string;
      step4Sub: string;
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
      previewLabel: string;
      requiredErr: string;
      step5Badge: string;
      step5Title: string;
      step5Sub: string;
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
      tagline: string;
      directLine: string;
      rights: string;
      configNote: string;
      stickyBook: string;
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
      lookbook: 'LOOKBOOK',
      services: 'SERVICIOS',
      backstage: 'BACKSTAGE',
      studio: 'STUDIO',
      book: 'RESERVAR',
      myBookings: 'CITAS',
    },
    hero: {
      eyebrow: '011 // A CORUÑA // STUDIO & VIP',
      titleLine1: 'BLANC 011',
      titleLine2: 'CORTE PRIVADO',
      titleLine3: '& BACKSTAGE',
      manifesto:
        'Sesiones 1 a 1 en estudio privado y cortes VIP / backstage para artistas y escena en A Coruña. Reserva tipo Booksy conectada directo a WhatsApp y Telegram.',
      primaryCta: 'RESERVAR CITA',
      secondaryCta: 'VER SERVICIOS',
      nextSlotLabel: 'PRÓXIMO HUECO LIBRE',
      today: 'HOY',
      stampText: 'BLANC 011 • A CORUÑA • STUDIO & VIP • ',
      specLine: 'ANDREW BLANCO · @BLANC.BARBER011 · 🏠 / VIP',
      scrollHint: 'SCROLL',
    },
    marquee: [
      'BLANC 011',
      'A CORUÑA',
      'PRIVATE STUDIO',
      'SKIN FADES',
      'MODERN MULLETS',
      'VIP & BACKSTAGE',
      'WHATSAPP / TELEGRAM',
    ],
    lookbook: {
      eyebrow: 'ARCHIVE 011 // LOOKBOOK',
      title: 'CORTES & SILUETAS',
      subtitle: 'Selección visual de la casa. Elige un corte y abre la reserva con el servicio ya cargado.',
      filters: {
        all: 'ALL',
        fade: 'FADE',
        mullet: 'MULLET',
        crop: 'CROP',
        vip: 'VIP',
      },
      bookLook: 'RESERVAR ESTE CORTE',
    },
    services: {
      eyebrow: 'CARTA DE SERVICIOS // BOOKSY FLOW',
      title: 'PRECIOS & SESIONES',
      subtitle: 'Sin colas ni esperas. Cada hueco es privado y se confirma al instante por WhatsApp o Telegram.',
      select: 'SELECCIONAR',
      addonsTitle: 'EXTRAS / ADD-ONS',
      addonsSubtitle: 'Disponibles en el paso 1 de tu reserva',
      vipNote: 'Upgrade a ✦ VIP / Backstage / Domicilio disponible en cualquier servicio (+20€).',
      minLabel: 'MIN',
    },
    backstage: {
      eyebrow: 'ON STAGE // GALICIA SCENE',
      title: 'BACKSTAGE & CULTURA',
      subtitle:
        'Cortes pre-show para artistas, DJs y directos por A Coruña y Galicia. De la cabina al escenario.',
      followBarber: 'SEGUIR @BLANC.BARBER011',
      followPersonal: 'PERSONAL @BLANC.ANDREW',
      tag: 'ARCHIVE · A CORUÑA',
    },
    studio: {
      eyebrow: 'ESPACIO & MODALIDADES',
      title: 'ESTUDIO / VIP',
      subtitle:
        'Atención 100% privada, sin ruido de barbería tradicional. Música, detalle y puntualidad en cada corte.',
      privacyNote:
        'Dirección exacta del estudio privado enviada por WhatsApp o Telegram una vez confirmada tu cita.',
      modes: {
        studioTag: '🏠 OPCIÓN 01',
        studioTitle: 'ESTUDIO PRIVADO',
        studioDesc: 'Sesión individual en A Coruña en ambiente tranquilo, controlado y sin esperas.',
        studioPerks: ['1 a 1 sin colas', 'Asesoramiento facial & textura', 'Confirmación directa en chat'],
        vipTag: '✦ OPCIÓN 02',
        vipTitle: 'VIP / BACKSTAGE',
        vipDesc: 'Me desplazo a tu camerino, club, hotel, shooting o domicilio en A Coruña y alrededores.',
        vipPerks: ['Horario flexible / late-night', 'Ideal pre-show & videoclips', '+20€ en cortes estándar'],
      },
      hoursTitle: 'HORARIO HABITUAL',
      bookNow: 'RESERVAR HUECO',
    },
    booking: {
      headerTag: 'BLANC 011 // BOOKING PASS',
      title: 'RESERVAR CITA',
      steps: ['Servicio', 'Modalidad', 'Fecha', 'Datos', 'Ticket'],
      continue: 'CONTINUAR',
      back: 'ATRÁS',
      confirm: 'GENERAR TICKET',
      totalLabel: 'TOTAL EST.',
      step1Title: 'Elige tu corte',
      step1Sub: 'Selecciona el servicio principal y extras opcionales.',
      addonsOptional: 'EXTRAS OPCIONALES',
      step2Title: '¿Dónde te cortas?',
      step2Sub: 'Estudio privado en A Coruña o servicio VIP / Backstage.',
      modeStudioTitle: 'Estudio Privado (A Coruña)',
      modeStudioSub: 'Dirección exacta enviada al confirmar tu cita.',
      modeStudioPrice: 'Sin coste extra',
      modeVipTitle: 'VIP / Backstage / Domicilio',
      modeVipSub: 'Club, camerino, hotel, rodaje o casa en A Coruña.',
      modeVipIncluded: 'Incluido en sesión VIP',
      venueLabel: 'Lugar, club o dirección aproximada',
      venuePlaceholder: 'Ej: Playa Club backstage, hotel centro, zona Riazor...',
      step3Title: 'Fecha y hora',
      step3Sub: 'Disponibilidad en tiempo real (los huecos tachados ya están reservados).',
      periods: {
        morning: 'MAÑANA',
        afternoon: 'TARDE',
        night: 'NOCHE VIP',
      },
      booked: 'OCUPADO',
      selected: 'TU HUECO',
      step4Title: 'Tus datos & canal',
      step4Sub: 'Sin registro ni pagos previos. Tu cita se envía lista en un clic.',
      nameLabel: 'Nombre completo *',
      namePlaceholder: 'Ej: Martín López',
      phoneLabel: 'Teléfono / WhatsApp *',
      phonePlaceholder: 'Ej: +34 612 345 678',
      igLabel: 'Instagram (opcional)',
      igPlaceholder: '@tuusuario',
      notesLabel: 'Notas / referencia de corte (opcional)',
      notesPlaceholder: 'Ej: skin fade bajo, dejar volumen arriba, pre-show a las 23h...',
      channelLabel: 'Canal preferido para confirmar',
      channelWhatsappSub: 'Abre el chat con el ticket listo',
      channelTelegramSub: 'Envía el ticket vía t.me',
      previewLabel: 'VISTA PREVIA DEL MENSAJE',
      requiredErr: 'Introduce tu nombre y teléfono para generar el ticket.',
      step5Badge: 'PASS GENERADO · PENDIENTE DE ENVÍO',
      step5Title: '¡HUECO BLOQUEADO!',
      step5Sub: 'Pulsa WhatsApp o Telegram para enviar el ticket a Andrew y confirmar al instante.',
      sendWhatsapp: 'ENVIAR POR WHATSAPP',
      sendTelegram: 'ENVIAR POR TELEGRAM',
      copyMessage: 'COPIAR RESUMEN',
      copied: 'COPIADO AL PORTAPAPELES',
      downloadIcs: 'AÑADIR AL CALENDARIO (.ICS)',
      newBooking: 'HACER OTRA RESERVA',
      demoNotice:
        'Demo interactiva: el número de WhatsApp y usuario de Telegram son editables en src/config/barber.ts.',
      ticketFields: {
        pass: 'TICKET',
        service: 'SERVICIO',
        addons: 'EXTRAS',
        mode: 'MODALIDAD',
        when: 'FECHA & HORA',
        client: 'CLIENTE',
        total: 'TOTAL',
        none: 'Ninguno',
        modeStudio: '🏠 Estudio Privado',
        modeVip: '✦ VIP / Backstage',
      },
    },
    myBookings: {
      title: 'TUS CITAS (DEMO)',
      empty: 'Todavía no has reservado ningún hueco en esta sesión.',
      cancel: 'Liberar hueco',
      close: 'CERRAR',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      tagline: 'Barbería privada, cultura urbana & backstage desde A Coruña.',
      directLine: 'LÍNEA DIRECTA',
      rights: '© 2026 BLANC 011 · Andrew Blanco · Demo conceptual.',
      configNote: 'Configura WhatsApp, Telegram y precios en src/config/barber.ts',
      stickyBook: 'RESERVAR CITA',
    },
    msgTemplate: {
      header: '💈 NUEVA RESERVA — BLANC 011',
      ticket: 'Ticket',
      service: 'Servicio',
      addons: 'Extras',
      mode: 'Modalidad',
      modeStudio: '🏠 Estudio Privado (A Coruña)',
      modeVip: '✦ VIP / Backstage / Domicilio',
      location: 'Lugar',
      date: 'Fecha',
      time: 'Hora',
      duration: 'Duración',
      total: 'Total est.',
      client: 'Cliente',
      phone: 'Teléfono',
      ig: 'Instagram',
      notes: 'Notas',
      closing: '¡Hola Andrew! Te envío este ticket desde la web para confirmar disponibilidad.',
    },
  },
  en: {
    nav: {
      lookbook: 'LOOKBOOK',
      services: 'SERVICES',
      backstage: 'BACKSTAGE',
      studio: 'STUDIO',
      book: 'BOOK NOW',
      myBookings: 'BOOKINGS',
    },
    hero: {
      eyebrow: '011 // A CORUÑA // STUDIO & VIP',
      titleLine1: 'BLANC 011',
      titleLine2: 'PRIVATE CUT',
      titleLine3: '& BACKSTAGE',
      manifesto:
        '1-on-1 private studio cuts and VIP / backstage sessions for artists and A Coruña nightlife. Booksy-style flow connected straight to WhatsApp & Telegram.',
      primaryCta: 'BOOK SESSION',
      secondaryCta: 'VIEW SERVICES',
      nextSlotLabel: 'NEXT OPEN SLOT',
      today: 'TODAY',
      stampText: 'BLANC 011 • A CORUÑA • STUDIO & VIP • ',
      specLine: 'ANDREW BLANCO · @BLANC.BARBER011 · 🏠 / VIP',
      scrollHint: 'SCROLL',
    },
    marquee: [
      'BLANC 011',
      'A CORUÑA',
      'PRIVATE STUDIO',
      'SKIN FADES',
      'MODERN MULLETS',
      'VIP & BACKSTAGE',
      'WHATSAPP / TELEGRAM',
    ],
    lookbook: {
      eyebrow: 'ARCHIVE 011 // LOOKBOOK',
      title: 'CUTS & SILHOUETTES',
      subtitle: 'Curated house archive. Pick a look to open the booking drawer pre-loaded with that cut.',
      filters: {
        all: 'ALL',
        fade: 'FADE',
        mullet: 'MULLET',
        crop: 'CROP',
        vip: 'VIP',
      },
      bookLook: 'BOOK THIS CUT',
    },
    services: {
      eyebrow: 'SERVICE INDEX // BOOKSY FLOW',
      title: 'PRICES & SESSIONS',
      subtitle: 'Zero queues, zero rush. Every slot is private and confirmed directly via WhatsApp or Telegram.',
      select: 'SELECT',
      addonsTitle: 'OPTIONAL ADD-ONS',
      addonsSubtitle: 'Available in step 1 of your booking',
      vipNote: 'Upgrade any standard cut to ✦ VIP / Backstage / Home call (+20€).',
      minLabel: 'MIN',
    },
    backstage: {
      eyebrow: 'ON STAGE // GALICIA SCENE',
      title: 'BACKSTAGE & CULTURE',
      subtitle:
        'Pre-show grooming for artists, DJs and live gigs around A Coruña and Galicia. From booth to stage.',
      followBarber: 'FOLLOW @BLANC.BARBER011',
      followPersonal: 'PERSONAL @BLANC.ANDREW',
      tag: 'ARCHIVE · A CORUÑA',
    },
    studio: {
      eyebrow: 'SPACE & MODES',
      title: 'STUDIO / VIP',
      subtitle:
        '100% private attention without the traditional barbershop noise. Music, precision and punctuality.',
      privacyNote:
        'Exact private studio address is shared via WhatsApp or Telegram once your slot is confirmed.',
      modes: {
        studioTag: '🏠 OPTION 01',
        studioTitle: 'PRIVATE STUDIO',
        studioDesc: '1-on-1 appointment in A Coruña in a calm, controlled private space.',
        studioPerks: ['1-on-1 zero waiting', 'Face & texture consultation', 'Direct chat confirmation'],
        vipTag: '✦ OPTION 02',
        vipTitle: 'VIP / BACKSTAGE',
        vipDesc: 'On-call cut at your backstage, club, hotel, shoot or home across A Coruña.',
        vipPerks: ['Flexible / late-night hours', 'Built for shows & shoots', '+20€ on standard cuts'],
      },
      hoursTitle: 'TYPICAL HOURS',
      bookNow: 'LOCK A SLOT',
    },
    booking: {
      headerTag: 'BLANC 011 // BOOKING PASS',
      title: 'BOOK A CUT',
      steps: ['Service', 'Mode', 'Date', 'Details', 'Ticket'],
      continue: 'CONTINUE',
      back: 'BACK',
      confirm: 'GENERATE TICKET',
      totalLabel: 'EST. TOTAL',
      step1Title: 'Pick your cut',
      step1Sub: 'Select the main service and optional add-ons.',
      addonsOptional: 'OPTIONAL ADD-ONS',
      step2Title: 'Choose location mode',
      step2Sub: 'Private studio in A Coruña or VIP / Backstage call-out.',
      modeStudioTitle: 'Private Studio (A Coruña)',
      modeStudioSub: 'Exact address sent once confirmed.',
      modeStudioPrice: 'Included',
      modeVipTitle: 'VIP / Backstage / Home Call',
      modeVipSub: 'Club, green room, hotel, shoot or home in A Coruña.',
      modeVipIncluded: 'Included in VIP session',
      venueLabel: 'Venue, club or neighborhood',
      venuePlaceholder: 'e.g. Playa Club backstage, city center hotel...',
      step3Title: 'Date & time',
      step3Sub: 'Live slot availability (crossed-out slots are already taken).',
      periods: {
        morning: 'MORNING',
        afternoon: 'AFTERNOON',
        night: 'LATE VIP',
      },
      booked: 'BOOKED',
      selected: 'SELECTED',
      step4Title: 'Details & channel',
      step4Sub: 'No sign-up or upfront payment. Your ticket opens ready to send.',
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g. Alex Martin',
      phoneLabel: 'Phone / WhatsApp *',
      phonePlaceholder: 'e.g. +34 612 345 678',
      igLabel: 'Instagram (optional)',
      igPlaceholder: '@yourhandle',
      notesLabel: 'Notes / cut reference (optional)',
      notesPlaceholder: 'e.g. low skin fade, textured top, show at 11pm...',
      channelLabel: 'Preferred confirmation channel',
      channelWhatsappSub: 'Opens chat with pre-filled ticket',
      channelTelegramSub: 'Send ticket via t.me',
      previewLabel: 'MESSAGE PREVIEW',
      requiredErr: 'Please enter your name and phone to generate the ticket.',
      step5Badge: 'PASS READY · SEND TO CONFIRM',
      step5Title: 'SLOT LOCKED!',
      step5Sub: 'Tap WhatsApp or Telegram to send this ticket to Andrew and confirm instantly.',
      sendWhatsapp: 'SEND VIA WHATSAPP',
      sendTelegram: 'SEND VIA TELEGRAM',
      copyMessage: 'COPY SUMMARY',
      copied: 'COPIED TO CLIPBOARD',
      downloadIcs: 'ADD TO CALENDAR (.ICS)',
      newBooking: 'BOOK ANOTHER SLOT',
      demoNotice:
        'Interactive demo: WhatsApp number and Telegram username are editable in src/config/barber.ts.',
      ticketFields: {
        pass: 'TICKET',
        service: 'SERVICE',
        addons: 'ADD-ONS',
        mode: 'MODE',
        when: 'DATE & TIME',
        client: 'CLIENT',
        total: 'TOTAL',
        none: 'None',
        modeStudio: '🏠 Private Studio',
        modeVip: '✦ VIP / Backstage',
      },
    },
    myBookings: {
      title: 'YOUR BOOKINGS (DEMO)',
      empty: 'You have not booked any slots in this session yet.',
      cancel: 'Release slot',
      close: 'CLOSE',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      tagline: 'Private barbering, urban culture & backstage from A Coruña.',
      directLine: 'DIRECT LINE',
      rights: '© 2026 BLANC 011 · Andrew Blanco · Concept demo.',
      configNote: 'Edit WhatsApp, Telegram & prices in src/config/barber.ts',
      stickyBook: 'BOOK SESSION',
    },
    msgTemplate: {
      header: '💈 NEW BOOKING — BLANC 011',
      ticket: 'Ticket',
      service: 'Service',
      addons: 'Add-ons',
      mode: 'Mode',
      modeStudio: '🏠 Private Studio (A Coruña)',
      modeVip: '✦ VIP / Backstage / On-call',
      location: 'Location',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      total: 'Est. total',
      client: 'Client',
      phone: 'Phone',
      ig: 'Instagram',
      notes: 'Notes',
      closing: 'Hey Andrew! Sending this pass from the site to confirm availability.',
    },
  },
};
