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

  const activeIdx = Math.max(
    0,
    filteredServices.findIndex((s) => s.id === hoveredId)
  );
  const previewService =
    filteredServices[activeIdx] || filteredServices[0] || BARBER_CONFIG.services[0];
  const previewImage = SERVICE_IMAGE_MAP[previewService.id] || '/images/look-fade.jpg';
  const tabs: Array<'all' | ServiceCategory> = ['all', 'fade', 'mullet', 'crop', 'vip'];

  const previewOffsetY = reduced ? 0 : Math.min(48, Math.max(-20, (activeIdx - 1) * 14));

  return (
    <section
      id="services"
      className="bg-[#070708] py-20 text-[#F2F0EB] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.4rem)] font-semibold leading-none tracking-[-0.03em]">
            {t.heading}
          </h2>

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
                    active ? 'text-[#F2F0EB]' : 'text-[#9A9BA2] hover:text-[#F2F0EB]'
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
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D42A35]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Ultra-clean hairline rows — descriptions expand smoothly only on the active row */}
          <div className="m-rows divide-y divide-[#F2F0EB]/14 border-y border-[#F2F0EB]/14 lg:col-span-7">
            {filteredServices.map((svc) => {
              const isActive = previewService.id === svc.id;
              return (
                <div
                  key={svc.id}
                  onMouseEnter={() => setHoveredId(svc.id)}
                  onFocus={() => setHoveredId(svc.id)}
                  className="m-row relative flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7"
                >
                  {/* Oxblood needle marker on active row */}
                  {isActive && (
                    <motion.span
                      layoutId="service-active-marker"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 36 }
                      }
                      aria-hidden="true"
                      className="absolute left-0 top-5 bottom-5 hidden w-[2px] bg-[#D42A35] lg:block"
                    />
                  )}

                  <div className={`min-w-0 pr-4 transition-all duration-300 ${isActive ? 'lg:pl-5' : 'lg:pl-1'}`}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-[1.1rem] font-medium tracking-[-0.02em] text-[#F2F0EB]">
                        {svc.name[lang]}
                      </h3>
                      <span className="tabular-nums text-[0.84rem] text-[#9A9BA2]">
                        {svc.durationMin} {t.minLabel}
                      </span>
                    </div>

                    {/* Expanded only when active on desktop */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          key="desc"
                          initial={reduced ? false : { opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                          exit={reduced ? undefined : { opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden max-w-[46ch] text-[0.88rem] leading-[1.45] text-[#C8C9CE]"
                        >
                          {svc.description[lang]}
                        </motion.p>
                      )}
                    </AnimatePresence>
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
              );
            })}
          </div>

          {/* Sticky spring-tracked preview with razor clipPath reveal */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9">
            <motion.div
              animate={{ y: previewOffsetY }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
              className="sticky top-[112px]"
            >
              <div className="relative border border-[#B8B9BE]/30 bg-[#121215] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181B]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={previewService.id}
                      src={previewImage}
                      alt={previewService.name[lang]}
                      initial={
                        reduced
                          ? false
                          : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08, opacity: 0.6 }
                      }
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full w-full object-cover ${
                        previewService.id === 'vip-backstage' ? 'object-center' : 'object-top'
                      }`}
                    />
                  </AnimatePresence>
                </div>
                <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#D42A35]" />
                <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#D42A35]" />
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-[0.95rem] font-medium text-[#F2F0EB]">
                  {previewService.name[lang]}
                </p>
                <p className="tabular-nums text-[0.875rem] font-medium text-[#D42A35]">
                  {previewService.priceEur} € · {previewService.durationMin} {t.minLabel}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Minimal add-ons strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F2F0EB]/12 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[1rem] font-medium">{t.addonsHeading}</h3>
            <p className="mt-2 text-[0.86rem] text-[#E06C73]">{t.vipUpgradeNote}</p>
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
