import React, { useEffect, useState } from 'react';
import {
  loadStoredBookings,
  saveStoredBookings,
  type BookingMode,
  type Lang,
  type StoredBooking,
} from './config/barber';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { LookbookSection } from './components/LookbookSection';
import { ServicesSection } from './components/ServicesSection';
import { BackstageSection } from './components/BackstageSection';
import { StudioSection } from './components/StudioSection';
import { Footer } from './components/Footer';
import { BookingDrawer } from './components/BookingDrawer';
import { MyBookingsModal } from './components/MyBookingsModal';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [presetServiceId, setPresetServiceId] = useState<string | undefined>(undefined);
  const [presetMode, setPresetMode] = useState<BookingMode | undefined>(undefined);
  const [presetSlot, setPresetSlot] = useState<string | undefined>(undefined);
  const [bookings, setBookings] = useState<StoredBooking[]>(() => loadStoredBookings());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const openBooking = (opts?: { serviceId?: string; mode?: BookingMode; slot?: string }) => {
    setPresetServiceId(opts?.serviceId);
    setPresetMode(opts?.mode);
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
    <div className="min-h-screen bg-[#F3F1EC] text-[#0A0A0A] relative">
      <Preloader />
      <CustomCursor />

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        onOpenBooking={() => openBooking()}
        onOpenMyBookings={() => setMyBookingsOpen(true)}
        bookingCount={bookings.length}
      />

      <main>
        <Hero
          lang={lang}
          onOpenBooking={(slot) => openBooking(slot ? { slot } : undefined)}
        />
        <MarqueeBand lang={lang} />
        <LookbookSection
          lang={lang}
          onSelectLook={(serviceId, isVip) =>
            openBooking({ serviceId, mode: isVip ? 'vip' : 'studio' })
          }
        />
        <ServicesSection
          lang={lang}
          onSelectService={(serviceId, isVip) =>
            openBooking({ serviceId, mode: isVip ? 'vip' : 'studio' })
          }
        />
        <BackstageSection lang={lang} />
        <StudioSection
          lang={lang}
          onOpenBooking={(mode) =>
            openBooking({
              mode,
              serviceId: mode === 'vip' ? 'vip-backstage' : undefined,
            })
          }
        />
      </main>

      <Footer lang={lang} onOpenBooking={() => openBooking()} />

      <BookingDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        initialServiceId={presetServiceId}
        initialMode={presetMode}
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
