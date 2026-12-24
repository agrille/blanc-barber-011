import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BARBER_CONFIG, type Lang, type ServiceCategory } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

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
      className="bg-[#070708] py-20 text-[#F2F0EB] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.03em] [overflow-wrap:anywhere]">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-[44ch] text-[0.98rem] leading-[1.5] text-[#B8B9BE]">
              {t.subtitle}
            </p>
          </div>

          {/* Filter tabs with animated oxblood underline */}
          <div
            role="tablist"
            aria-label={t.heading}
            className="flex flex-wrap gap-6 border-b border-[#F2F0EB]/14 lg:border-0"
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
                  className={`relative pb-2.5 text-[0.92rem] font-medium transition-colors ${
                    active ? 'text-[#F2F0EB]' : 'text-[#8D8E94] hover:text-[#F2F0EB]'
                  }`}
                >
                  {t.filters[tab]}
                  {active && (
                    <motion.span
                      layoutId="service-filter-underline"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A61720]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline .m-rows list with spotlight dimming + sticky chrome-framed preview */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="m-rows divide-y divide-[#F2F0EB]/14 border-y border-[#F2F0EB]/14 lg:col-span-7">
            {filteredServices.map((svc) => (
              <div
                key={svc.id}
                onMouseEnter={() => setHoveredId(svc.id)}
                onFocus={() => setHoveredId(svc.id)}
                className="m-row flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7"
              >
                <div className="min-w-0 pr-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-[1.08rem] font-medium tracking-[-0.02em] text-[#F2F0EB]">
                      {svc.name[lang]}
                    </h3>
                    <span className="tabular-nums text-[0.85rem] text-[#9A9BA2]">
                      {svc.durationMin} {t.minLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[48ch] text-[0.93rem] leading-[1.52] text-[#B8B9BE]">
                    {svc.description[lang]}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
                  <span className="tabular-nums font-display text-[1.15rem] font-semibold text-[#F2F0EB]">
                    {svc.priceEur} €
                  </span>
                  <RollButton
                    variant={svc.isVipOnly ? 'oxblood' : 'outline-light'}
                    size="sm"
                    onClick={() => onSelectService(svc.id, svc.isVipOnly)}
                  >
                    {t.choose}
                  </RollButton>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky preview column on desktop */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9">
            <div className="sticky top-[108px]">
              <div className="relative border border-[#B8B9BE]/30 bg-[#121215] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181B]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={previewService.id}
                      src={previewImage}
                      alt={previewService.name[lang]}
                      initial={reduced ? false : { opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full w-full object-cover ${
                        previewService.id === 'vip-backstage' ? 'object-center' : 'object-top'
                      }`}
                    />
                  </AnimatePresence>
                </div>
                <span aria-hidden="true" className="absolute -left-1 -top-1 h-2.5 w-2.5 border-l border-t border-[#A61720]" />
                <span aria-hidden="true" className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b border-r border-[#A61720]" />
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-[0.95rem] font-medium text-[#F2F0EB]">
                  {previewService.name[lang]}
                </p>
                <p className="tabular-nums text-[0.875rem] text-[#A61720] font-medium">
                  {previewService.priceEur} € · {previewService.durationMin} {t.minLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Optional add-ons */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F2F0EB]/12 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[1.05rem] font-medium">{t.addonsHeading}</h3>
            <p className="mt-1.5 max-w-[34ch] text-[0.9rem] text-[#B8B9BE]">{t.addonsNote}</p>
            <p className="mt-3 max-w-[36ch] text-[0.86rem] text-[#E06C73]">{t.vipUpgradeNote}</p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {BARBER_CONFIG.addons.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#F2F0EB]/14 pb-3.5"
              >
                <span className="text-[0.95rem] font-medium text-[#F2F0EB]">
                  {addon.name[lang]}
                </span>
                <span className="tabular-nums text-[0.88rem] text-[#B8B9BE] whitespace-nowrap">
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
