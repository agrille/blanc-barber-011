import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

interface ServicesSectionProps {
  lang: Lang;
  onSelectService: (serviceId: string, isVip?: boolean) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService }) => {
  const t = TRANSLATIONS[lang].services;
  const reduced = useReducedMotion();

  const services = BARBER_CONFIG.services;
  const [hoveredId, setHoveredId] = useState<string>(services[0].id);

  const activeIdx = Math.max(
    0,
    services.findIndex((s) => s.id === hoveredId)
  );
  const previewService = services[activeIdx] || services[0];
  const previewOffsetY = reduced ? 0 : (activeIdx - 1) * 16;

  return (
    <section
      id="services"
      className="bg-[#070708] py-20 text-[#F2F0EB] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="font-display text-[clamp(2rem,3.8vw,3.4rem)] font-semibold leading-none tracking-[-0.03em]">
          {t.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Mobile framed preview synchronized to tapped service (mirrors desktop) */}
          <div className="mx-auto w-full max-w-[290px] lg:hidden">
            <div className="relative border border-[#B8B9BE]/30 bg-[#121215] p-1.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181B]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`mob-${previewService.id}`}
                    src={previewService.image}
                    alt={previewService.name[lang]}
                    initial={
                      reduced
                        ? false
                        : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06, opacity: 0.6 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
              <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#D42A35]" />
              <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#D42A35]" />
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <p className="font-display text-[0.9rem] font-medium text-[#F2F0EB]">
                {previewService.name[lang]}
              </p>
              <p className="tabular-nums text-[0.9rem] font-medium text-[#D42A35]">
                {previewService.priceEur} €
              </p>
            </div>
          </div>

          {/* Ultra-clean 3-row pricing menu: 15 € / 20 € / 50 €, zero durations */}
          <div className="m-rows divide-y divide-[#F2F0EB]/14 border-y border-[#F2F0EB]/14 lg:col-span-7">
            {services.map((svc) => {
              const isActive = previewService.id === svc.id;
              return (
                <div
                  key={svc.id}
                  onMouseEnter={() => setHoveredId(svc.id)}
                  onFocus={() => setHoveredId(svc.id)}
                  onClick={() => setHoveredId(svc.id)}
                  className="m-row relative flex cursor-pointer flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9"
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-marker"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 36 }
                      }
                      aria-hidden="true"
                      className="absolute left-0 top-5 bottom-5 w-[2px] bg-[#D42A35]"
                    />
                  )}

                  <div
                    className={`min-w-0 pr-4 transition-all duration-300 ${
                      isActive ? 'pl-4 lg:pl-5' : 'pl-1'
                    }`}
                  >
                    <h3 className="font-display text-[clamp(1.2rem,2.1vw,1.55rem)] font-medium tracking-[-0.02em] text-[#F2F0EB]">
                      {svc.name[lang]}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          key="desc"
                          initial={reduced ? false : { opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                          exit={reduced ? undefined : { opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden max-w-[46ch] text-[0.92rem] leading-[1.45] text-[#C8C9CE]"
                        >
                          {svc.description[lang]}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
                    <span className="tabular-nums font-display text-[1.45rem] font-semibold text-[#F2F0EB]">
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

          {/* Sticky spring-tracked preview with razor clipPath reveal (NO studio photo) */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9">
            <motion.div
              animate={{ y: previewOffsetY }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            >
              <div className="relative border border-[#B8B9BE]/30 bg-[#121215] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181B]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={previewService.id}
                      src={previewService.image}
                      alt={previewService.name[lang]}
                      initial={
                        reduced
                          ? false
                          : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08, opacity: 0.6 }
                      }
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-top"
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
                <p className="tabular-nums text-[0.95rem] font-medium text-[#D42A35]">
                  {previewService.priceEur} €
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
