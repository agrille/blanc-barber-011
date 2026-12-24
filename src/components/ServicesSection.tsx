import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BARBER_CONFIG, type Lang, type ServiceCategory } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface ServicesSectionProps {
  lang: Lang;
  onSelectService: (serviceId: string, isVip?: boolean) => void;
}

const SERVICE_IMAGE_MAP: Record<string, string> = {
  'skin-fade': '/images/look-fade.jpg',
  'modern-mullet': '/images/look-mullet.jpg',
  'textured-crop': '/images/look-crop.jpg',
  'cut-beard': '/images/hero-portrait.jpg',
  'express-lineup': '/images/look-fade.jpg',
  'vip-backstage': '/images/studio-backstage.jpg',
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService }) => {
  const t = TRANSLATIONS[lang].services;
  const reduced = useReducedMotion();

  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [hoveredId, setHoveredId] = useState<string>(BARBER_CONFIG.services[0].id);

  const filteredServices = useMemo(
    () =>
      category === 'all'
        ? BARBER_CONFIG.services
        : BARBER_CONFIG.services.filter((s) => s.category === category),
    [category]
  );

  const previewService = useMemo(() => {
    return (
      filteredServices.find((s) => s.id === hoveredId) ||
      filteredServices[0] ||
      BARBER_CONFIG.services[0]
    );
  }, [filteredServices, hoveredId]);

  const previewImage = SERVICE_IMAGE_MAP[previewService.id] || '/images/look-fade.jpg';
  const tabs: Array<'all' | ServiceCategory> = ['all', 'fade', 'mullet', 'crop', 'vip'];

  return (
    <section
      id="services"
      className="bg-[#FAF9F6] text-[#141210] py-20 sm:py-28 lg:py-32 border-t border-[#141210]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="ts-title text-[clamp(1.7rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.025em] [overflow-wrap:anywhere]">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-[44ch] text-[1rem] leading-[1.5] text-[#5D5852]">
              {t.subtitle}
            </p>
          </div>

          {/* Filter tabs with smooth underline */}
          <div
            role="tablist"
            aria-label={t.heading}
            className="flex flex-wrap gap-5 border-b border-[#141210]/12 lg:border-0"
          >
            {tabs.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(tab);
                    const nextFirst =
                      tab === 'all'
                        ? BARBER_CONFIG.services[0]
                        : BARBER_CONFIG.services.find((s) => s.category === tab);
                    if (nextFirst) setHoveredId(nextFirst.id);
                  }}
                  className={`relative pb-2.5 text-[0.95rem] font-medium transition-colors ${
                    active ? 'text-[#141210]' : 'text-[#5D5852] hover:text-[#141210]'
                  }`}
                >
                  {t.filters[tab]}
                  {active && (
                    <motion.span
                      layoutId="service-filter-underline"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141210]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline service list + sticky desktop preview photo */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 divide-y divide-[#141210]/14 border-y border-[#141210]/14">
            {filteredServices.map((svc) => {
              const isActive = previewService.id === svc.id;
              return (
                <div
                  key={svc.id}
                  onMouseEnter={() => setHoveredId(svc.id)}
                  onFocus={() => setHoveredId(svc.id)}
                  className="group flex flex-col gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:justify-between sm:py-7"
                >
                  <div className="min-w-0 pr-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3
                        className={`text-[1.25rem] font-[620] tracking-[-0.015em] transition-colors ${
                          isActive ? 'text-[#141210]' : 'text-[#141210]/90'
                        }`}
                      >
                        {svc.name[lang]}
                      </h3>
                      <span className="tabular-nums text-[0.875rem] text-[#5D5852]">
                        {svc.durationMin} {t.minLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[50ch] text-[0.95rem] leading-[1.5] text-[#5D5852]">
                      {svc.description[lang]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
                    <span className="tabular-nums text-[1.25rem] font-[620] tracking-[-0.015em]">
                      {svc.priceEur} €
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(svc.id, svc.isVipOnly)}
                      className="rounded-[6px] border border-[#141210]/30 px-4 py-2 text-[0.875rem] font-medium text-[#141210] transition-colors hover:border-[#141210] hover:bg-[#141210] hover:text-[#FAF9F6]"
                    >
                      {t.choose}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky preview column on desktop */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9">
            <div className="sticky top-[104px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E7E3DC]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewService.id}
                    src={previewImage}
                    alt={previewService.name[lang]}
                    initial={reduced ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full w-full object-cover ${
                      previewService.id === 'vip-backstage' ? 'object-center' : 'object-top'
                    }`}
                  />
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="text-[0.95rem] font-medium text-[#141210]">
                  {previewService.name[lang]}
                </p>
                <p className="tabular-nums text-[0.9rem] text-[#5D5852]">
                  {previewService.priceEur} € · {previewService.durationMin} {t.minLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Optional add-ons list */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#141210]/12 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-[1.15rem] font-[620] tracking-[-0.015em]">{t.addonsHeading}</h3>
            <p className="mt-1.5 max-w-[34ch] text-[0.9375rem] text-[#5D5852]">{t.addonsNote}</p>
            <p className="mt-3 max-w-[36ch] text-[0.875rem] text-[#8B1E24]">{t.vipUpgradeNote}</p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {BARBER_CONFIG.addons.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#141210]/12 pb-3.5"
              >
                <span className="text-[0.95rem] font-medium">{addon.name[lang]}</span>
                <span className="tabular-nums text-[0.9rem] text-[#5D5852] whitespace-nowrap">
                  +{addon.durationMin} {t.minLabel} · +{addon.priceEur} €
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
