import React, { useEffect, useState } from 'react';
import {
  loadStoredBookings,
  saveStoredBookings,
  type BookingMode,
  type Lang,
  type StoredBooking,
} from './config/barber';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CraftSection } from './components/CraftSection';
import { LookbookSection } from './components/LookbookSection';
import { KineticInkBand } from './components/KineticInkBand';
import { ServicesSection } from './components/ServicesSection';
import { BackstageSection } from './components/BackstageSection';
import { SceneSection } from './components/SceneSection';
import { QuickAvailabilitySection } from './components/QuickAvailabilitySection';
import { StudioInfoSection } from './components/StudioInfoSection';
import { Footer } from './components/Footer';
import { BookingDrawer } from './components/BookingDrawer';
import { MyBookingsModal } from './components/MyBookingsModal';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [presetServiceId, setPresetServiceId] = useState<string | undefined>(undefined);
  const [presetMode, setPresetMode] = useState<BookingMode | undefined>(undefined);
  const [presetDateISO, setPresetDateISO] = useState<string | undefined>(undefined);
  const [presetSlot, setPresetSlot] = useState<string | undefined>(undefined);
  const [bookings, setBookings] = useState<StoredBooking[]>(() => loadStoredBookings());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const openBooking = (opts?: {
    serviceId?: string;
    mode?: BookingMode;
    dateISO?: string;
    slot?: string;
  }) => {
    setPresetServiceId(opts?.serviceId);
    setPresetMode(opts?.mode);
    setPresetDateISO(opts?.dateISO);
    setPresetSlot(opts?.slot);
    setDrawerOpen(true);
  };

  const handleBookingCreated = (booking: StoredBooking) => {
    setBookings((prev) => {
      const next = [booking, ...prev];
      saveStoredBookings(next);
      return next;
    });
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveStoredBookings(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F2F0EB]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        onOpenBooking={() => openBooking()}
        onOpenMyBookings={() => setMyBookingsOpen(true)}
        bookingCount={bookings.length}
      />

      <main>
        <HeroSection lang={lang} onOpenBooking={() => openBooking()} />
        <CraftSection lang={lang} />
        <LookbookSection
          lang={lang}
          onSelectLook={(serviceId, isVip) =>
            openBooking({ serviceId, mode: isVip ? 'vip' : 'studio' })
          }
        />
        <KineticInkBand lang={lang} />
        <ServicesSection
          lang={lang}
          onSelectService={(serviceId, isVip) =>
            openBooking({ serviceId, mode: isVip ? 'vip' : 'studio' })
          }
        />
        <BackstageSection
          lang={lang}
          onOpenBooking={(mode) =>
            openBooking({
              mode,
              serviceId: mode === 'vip' ? 'vip-backstage' : undefined,
            })
          }
        />
        <SceneSection lang={lang} />
        <QuickAvailabilitySection
          lang={lang}
          existingBookings={bookings}
          onPickSlot={(dateISO, slot) => openBooking({ dateISO, slot })}
        />
        <StudioInfoSection lang={lang} onOpenBooking={() => openBooking()} />
      </main>

      <Footer lang={lang} onToggleLang={setLang} onOpenBooking={() => openBooking()} />

      <BookingDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        initialServiceId={presetServiceId}
        initialMode={presetMode}
        initialDateISO={presetDateISO}
        initialSlot={presetSlot}
        existingBookings={bookings}
        onBookingCreated={handleBookingCreated}
      />

      <MyBookingsModal
        open={myBookingsOpen}
        onClose={() => setMyBookingsOpen(false)}
        lang={lang}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
};

export default App;
