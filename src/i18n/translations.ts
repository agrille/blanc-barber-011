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
      headingTail: string;
      body: string;
      caption: string;
      noteOne: string;
      noteTwo: string;
      cta: string;
    };
    kineticBand: {
      lineOne: string;
      lineTwo: string;
    };
    lookbook: {
      heading: string;
      subtitle: string;
      bookCut: string;
      minLabel: string;
    };
    services: {
      heading: string;
      subtitle: string;
      filters: {
        all: string;
        fade: string;
        mullet: string;
        crop: string;
        vip: string;
      };
      choose: string;
      addonsHeading: string;
      addonsNote: string;
      vipUpgradeNote: string;
      minLabel: string;
    };
    backstage: {
      heading: string;
      subtitle: string;
      studioTitle: string;
      studioBody: string;
      studioFacts: string[];
      vipTitle: string;
      vipBody: string;
      vipFacts: string[];
      bookStudio: string;
      bookVip: string;
    };
    scene: {
      heading: string;
      subtitle: string;
      colVenue: string;
      colRole: string;
      colHandle: string;
    };
    availability: {
      heading: string;
      subtitle: string;
      today: string;
      taken: string;
      open: string;
      bookSlot: string;
      periods: {
        morning: string;
        afternoon: string;
        night: string;
      };
    };
    studioInfo: {
      heading: string;
      hoursHeading: string;
      locationHeading: string;
      locationBody: string;
      socialHeading: string;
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
      description: string;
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
      hours: 'Horarios',
      myBookings: 'Mis citas',
      book: 'Reservar cita',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      title: 'Blanc 011',
      subtitle:
        'Estudio privado de barbería y sesiones backstage en A Coruña. Reserva tu hora por WhatsApp o Telegram.',
      primaryCta: 'Reservar cita',
      secondaryCta: 'Ver cortes',
      imageAltMain: 'Herramientas de barbería negro mate sobre pizarra en estudio privado con luz tenue',
      imageAltPortrait: 'Retrato editorial de corte skin fade limpio con tatuaje de línea fina en el cuello',
    },
    craft: {
      headingLead: 'Una sola silla,',
      headingAccent: 'sin ruido',
      headingTail: 'ni esperas.',
      body:
        'Andrew Blanco trabaja con cita previa en A Coruña: degradados limpios, mullets actuales y crops texturizados, pensados para durar bien fuera de la silla. La misma precisión se traslada a camerinos y rodajes cuando toca cortar antes de un bolo.',
      caption: 'Estudio en dos tintas sobre skin fade lateral — haz hover para separar las planchas.',
      noteOne: 'Dirección exacta del estudio enviada tras confirmar tu reserva.',
      noteTwo: 'Pago en mano el día del corte. Sin registro previo.',
      cta: 'Ver servicios',
    },
    kineticBand: {
      lineOne: 'CORTE PRIVADO · A CORUÑA · VIP BACKSTAGE · ',
      lineTwo: 'Línea fina, sala privada, reserva directa por chat. ',
    },
    lookbook: {
      heading: 'Cortes de referencia',
      subtitle: 'Elige una silueta para abrir la reserva con ese servicio seleccionado.',
      bookCut: 'Reservar este corte',
      minLabel: 'min',
    },
    services: {
      heading: 'Servicios y tarifas',
      subtitle: 'Cada cita se confirma directamente por chat con Andrew.',
      filters: {
        all: 'Todos',
        fade: 'Fade',
        mullet: 'Mullet',
        crop: 'Crop',
        vip: 'VIP',
      },
      choose: 'Elegir',
      addonsHeading: 'Extras opcionales',
      addonsNote: 'Puedes añadirlos en el primer paso de la reserva.',
      vipUpgradeNote: 'Desplazamiento VIP o backstage disponible en cualquier corte (+20 €).',
      minLabel: 'min',
    },
    backstage: {
      heading: 'Estudio privado o backstage',
      subtitle:
        'Dos formas de cortar según tu agenda: en el estudio de A Coruña o directamente en tu sala, hotel, set o domicilio.',
      studioTitle: 'Estudio privado',
      studioBody:
        'Sesión individual de martes a sábado en ambiente tranquilo y controlado. Sin colas ni gente esperando alrededor.',
      studioFacts: [
        'Atención 1 a 1 con hora cerrada',
        'Asesoramiento según forma y textura',
        'Dirección enviada al confirmar la cita',
      ],
      vipTitle: 'VIP y backstage',
      vipBody:
        'Andrew se desplaza a camerinos, clubs, hoteles, shootings o domicilio en A Coruña, incluidos horarios tardíos.',
      vipFacts: [
        'Suplemento de +20 € sobre cortes estándar',
        'Sesión dedicada VIP de 75 min por 50 €',
        'Franjas de noche y fines de semana bajo cita',
      ],
      bookStudio: 'Reservar en estudio',
      bookVip: 'Reservar sesión VIP',
    },
    scene: {
      heading: 'Escena en A Coruña',
      subtitle: 'Salas, ciclos y colectivos con los que Andrew ha trabajado en pre-show y sesiones privadas.',
      colVenue: 'Sala o proyecto',
      colRole: 'Trabajo',
      colHandle: 'Instagram',
    },
    availability: {
      heading: 'Huecos disponibles',
      subtitle: 'Pulsa una hora libre para abrir la reserva con la fecha y la hora cargadas.',
      today: 'Hoy',
      taken: 'Ocupado',
      open: 'Libre',
      bookSlot: 'Reservar',
      periods: {
        morning: 'Mañana',
        afternoon: 'Tarde',
        night: 'Noche VIP',
      },
    },
    studioInfo: {
      heading: 'Horarios y contacto',
      hoursHeading: 'Horario habitual',
      locationHeading: 'Ubicación privada',
      locationBody:
        'El estudio está en A Coruña. Para preservar la privacidad de las sesiones individuales, la dirección exacta se envía por WhatsApp o Telegram al confirmar tu cita.',
      socialHeading: 'Instagram',
      demoNote:
        'Demo para cliente: el número de WhatsApp y el usuario de Telegram son datos de ejemplo editables en src/config/barber.ts.',
      bookCta: 'Reservar cita',
    },
    booking: {
      title: 'Reservar cita',
      steps: ['Servicio', 'Fecha y hora', 'Tus datos', 'Confirmar'],
      continue: 'Continuar',
      back: 'Atrás',
      confirm: 'Crear solicitud',
      totalLabel: 'Total estimado',
      step1Title: 'Elige tu corte',
      step1Sub: 'Selecciona el servicio, extras y si prefieres estudio o desplazamiento VIP.',
      addonsOptional: 'Extras opcionales',
      modeTitle: 'Dónde prefieres el corte',
      modeStudioTitle: 'Estudio privado',
      modeStudioSub: 'A Coruña · Dirección enviada al confirmar',
      modeStudioPrice: 'Incluido',
      modeVipTitle: 'VIP o backstage',
      modeVipSub: 'Sala, hotel, rodaje o domicilio en A Coruña',
      modeVipIncluded: 'Incluido',
      venueLabel: 'Lugar, sala o zona aproximada',
      venuePlaceholder: 'Ej: Playa Club backstage, hotel centro, Riazor...',
      step2Title: 'Fecha y hora',
      step2Sub: 'Las horas tachadas ya están ocupadas.',
      periods: {
        morning: 'Mañana',
        afternoon: 'Tarde',
        night: 'Noche VIP',
      },
      booked: 'Ocupado',
      selected: 'Elegido',
      step3Title: 'Tus datos',
      step3Sub: 'Sin cuenta ni pago previo. Se abre el chat con el resumen listo para enviar.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej: Martín López',
      phoneLabel: 'Teléfono o WhatsApp',
      phonePlaceholder: 'Ej: +34 612 345 678',
      igLabel: 'Instagram (opcional)',
      igPlaceholder: '@tuusuario',
      notesLabel: 'Notas del corte (opcional)',
      notesPlaceholder: 'Fade bajo, volumen arriba, hora del concierto...',
      channelLabel: 'Canal para enviar la reserva',
      channelWhatsappSub: 'Abre WhatsApp con el mensaje escrito',
      channelTelegramSub: 'Abre Telegram con el resumen',
      requiredErr: 'Escribe tu nombre y teléfono para continuar.',
      slotRequiredErr: 'Elige una hora libre para continuar.',
      step4Title: 'Solicitud lista para enviar',
      step4Sub:
        'Pulsa WhatsApp o Telegram para enviar este resumen a Andrew y confirmar el hueco.',
      sendWhatsapp: 'Enviar por WhatsApp',
      sendTelegram: 'Enviar por Telegram',
      copyMessage: 'Copiar mensaje',
      copied: 'Mensaje copiado',
      downloadIcs: 'Guardar en calendario',
      newBooking: 'Nueva reserva',
      demoNotice:
        'Esta reserva se guarda en tu navegador para bloquear el hueco en la demo. El teléfono y usuario son editables en src/config/barber.ts.',
      ticketFields: {
        pass: 'Referencia',
        service: 'Servicio',
        addons: 'Extras',
        mode: 'Modalidad',
        when: 'Fecha y hora',
        client: 'Cliente',
        total: 'Total',
        none: 'Ninguno',
        modeStudio: 'Estudio privado',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'Mis citas',
      empty: 'Aún no tienes citas guardadas en este navegador.',
      cancel: 'Liberar hora',
      close: 'Cerrar',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      description: 'Barbería privada y backstage en A Coruña por Andrew Blanco.',
      book: 'Reservar cita',
      rights: '© 2026 Blanc 011 · A Coruña · Demo para cliente',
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
      closing: 'Hola Andrew, te envío esta reserva desde la web para confirmar disponibilidad.',
    },
  },
  en: {
    nav: {
      cuts: 'Cuts',
      services: 'Services',
      vip: 'VIP',
      hours: 'Hours',
      myBookings: 'My bookings',
      book: 'Book cut',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      title: 'Blanc 011',
      subtitle:
        'Private barber studio and backstage cuts in A Coruña. Book a slot directly via WhatsApp or Telegram.',
      primaryCta: 'Book cut',
      secondaryCta: 'View cuts',
      imageAltMain: 'Matte black barber tools resting on slate inside a dimly lit private studio',
      imageAltPortrait: 'Editorial portrait showing a clean skin fade and subtle fine-line neck tattoo',
    },
    craft: {
      headingLead: 'One chair,',
      headingAccent: 'zero noise',
      headingTail: 'or waiting.',
      body:
        'Andrew Blanco works strictly by appointment in A Coruña: clean skin fades, modern mullets, and textured crops built to grow out well. The same quiet focus travels to green rooms, clubs, and shoots when an artist needs a cut before going on stage.',
      caption: 'Two-ink study of a side-profile skin fade — hover to pull the plates apart.',
      noteOne: 'Exact studio address is shared after your appointment is confirmed.',
      noteTwo: 'Pay in person on the day of your cut. No account needed.',
      cta: 'View services',
    },
    kineticBand: {
      lineOne: 'PRIVATE CUT · A CORUÑA · VIP BACKSTAGE · ',
      lineTwo: 'Single-needle precision, quiet room, direct chat booking. ',
    },
    lookbook: {
      heading: 'Reference cuts',
      subtitle: 'Pick a silhouette to open the booking drawer with that cut selected.',
      bookCut: 'Book this cut',
      minLabel: 'min',
    },
    services: {
      heading: 'Services and rates',
      subtitle: 'Every booking is confirmed directly over chat with Andrew.',
      filters: {
        all: 'All',
        fade: 'Fade',
        mullet: 'Mullet',
        crop: 'Crop',
        vip: 'VIP',
      },
      choose: 'Choose',
      addonsHeading: 'Optional add-ons',
      addonsNote: 'Add any of these during the first step of booking.',
      vipUpgradeNote: 'VIP or backstage travel is available on any standard cut (+20 €).',
      minLabel: 'min',
    },
    backstage: {
      heading: 'Private studio or backstage',
      subtitle:
        'Two ways to book around your schedule: at the private A Coruña studio or on location at a venue, hotel, shoot, or home.',
      studioTitle: 'Private studio',
      studioBody:
        'Individual appointments Tuesday through Saturday in a calm space. No queues and no crowded waiting area.',
      studioFacts: [
        'One-on-one session at a set time',
        'Shape and texture consultation included',
        'Address sent once your slot is confirmed',
      ],
      vipTitle: 'VIP and backstage',
      vipBody:
        'Andrew travels to green rooms, clubs, hotels, video shoots, or homes across A Coruña, including late hours.',
      vipFacts: [
        '+20 € upgrade added to any standard cut',
        'Dedicated 75 min backstage session for 50 €',
        'Late evening and weekend requests by chat',
      ],
      bookStudio: 'Book at studio',
      bookVip: 'Book VIP session',
    },
    scene: {
      heading: 'A Coruña scene',
      subtitle: 'Venues, nights, and collectives where Andrew has handled pre-show and private cuts.',
      colVenue: 'Venue or project',
      colRole: 'Work',
      colHandle: 'Instagram',
    },
    availability: {
      heading: 'Open times',
      subtitle: 'Select an open time to jump straight into booking with that date and hour filled in.',
      today: 'Today',
      taken: 'Taken',
      open: 'Open',
      bookSlot: 'Book',
      periods: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        night: 'Late VIP',
      },
    },
    studioInfo: {
      heading: 'Hours and contact',
      hoursHeading: 'Regular hours',
      locationHeading: 'Private address',
      locationBody:
        'The studio is in A Coruña. To keep individual appointments private, the exact street address is sent on WhatsApp or Telegram once your slot is confirmed.',
      socialHeading: 'Instagram',
      demoNote:
        'Client demo: the WhatsApp number and Telegram handle are placeholders editable in src/config/barber.ts.',
      bookCta: 'Book cut',
    },
    booking: {
      title: 'Book a cut',
      steps: ['Service', 'Date & time', 'Details', 'Confirm'],
      continue: 'Continue',
      back: 'Back',
      confirm: 'Create request',
      totalLabel: 'Estimated total',
      step1Title: 'Pick your cut',
      step1Sub: 'Choose a service, optional add-ons, and studio or VIP travel.',
      addonsOptional: 'Optional add-ons',
      modeTitle: 'Where to cut',
      modeStudioTitle: 'Private studio',
      modeStudioSub: 'A Coruña · Address sent once confirmed',
      modeStudioPrice: 'Included',
      modeVipTitle: 'VIP or backstage',
      modeVipSub: 'Venue, hotel, shoot, or home in A Coruña',
      modeVipIncluded: 'Included',
      venueLabel: 'Venue, club, or neighborhood',
      venuePlaceholder: 'e.g. Playa Club backstage, center hotel, Riazor...',
      step2Title: 'Date and time',
      step2Sub: 'Crossed-out hours are already taken.',
      periods: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        night: 'Late VIP',
      },
      booked: 'Taken',
      selected: 'Selected',
      step3Title: 'Your details',
      step3Sub: 'No sign-up or upfront payment. Chat opens with your summary ready to send.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Martin',
      phoneLabel: 'Phone or WhatsApp',
      phonePlaceholder: 'e.g. +34 612 345 678',
      igLabel: 'Instagram (optional)',
      igPlaceholder: '@yourhandle',
      notesLabel: 'Cut notes (optional)',
      notesPlaceholder: 'Low skin fade, keep top texture, show time...',
      channelLabel: 'Send request using',
      channelWhatsappSub: 'Opens WhatsApp with the message filled in',
      channelTelegramSub: 'Opens Telegram with the summary',
      requiredErr: 'Enter your name and phone number to continue.',
      slotRequiredErr: 'Choose an open time slot to continue.',
      step4Title: 'Ready to send',
      step4Sub:
        'Tap WhatsApp or Telegram to send this summary to Andrew and confirm your slot.',
      sendWhatsapp: 'Send on WhatsApp',
      sendTelegram: 'Send on Telegram',
      copyMessage: 'Copy message',
      copied: 'Message copied',
      downloadIcs: 'Save to calendar',
      newBooking: 'Book another',
      demoNotice:
        'This demo saves bookings in your browser so the slot locks locally. Edit phone and username in src/config/barber.ts.',
      ticketFields: {
        pass: 'Reference',
        service: 'Service',
        addons: 'Add-ons',
        mode: 'Location',
        when: 'Date & time',
        client: 'Client',
        total: 'Total',
        none: 'None',
        modeStudio: 'Private studio',
        modeVip: 'VIP / Backstage',
      },
    },
    myBookings: {
      title: 'My bookings',
      empty: 'No bookings saved in this browser yet.',
      cancel: 'Release slot',
      close: 'Close',
      reopenWa: 'WhatsApp',
      reopenTg: 'Telegram',
    },
    footer: {
      description: 'Private barber studio and backstage cuts in A Coruña by Andrew Blanco.',
      book: 'Book cut',
      rights: '© 2026 Blanc 011 · A Coruña · Client demo',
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
      closing: 'Hi Andrew, sending this booking from the website to confirm availability.',
    },
  },
};
