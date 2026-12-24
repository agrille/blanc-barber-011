import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RollButton } from './RollButton';

interface LookbookSectionProps {
  lang: Lang;
  onSelectLook: (serviceId: string, isVip?: boolean) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({ lang, onSelectLook }) => {
  const t = TRANSLATIONS[lang].lookbook;
  const reduced = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const items = BARBER_CONFIG.lookbook;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Slide horizontally across 4 large plates on desktop so the end frame lands balanced inside viewport
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-44%']);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(items.length, Math.max(1, Math.floor(latest * items.length) + 1));
    setActiveIndex(idx);
  });

  const getServiceMeta = (serviceId: string) =>
    BARBER_CONFIG.services.find((s) => s.id === serviceId);

  return (
    <section
      id="cuts"
      className="flash-grain relative border-t border-[#070708]/14 bg-[#F2F0EB] text-[#070708]"
    >
      {/* Desktop: pinned horizontal Bershka runway */}
      {!reduced && (
        <div ref={runwayRef} className="hidden lg:block lg:h-[265vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-12 pt-[96px] pb-10">
            {/* Runway top bar */}
            <div className="flex items-end justify-between gap-8 border-b border-[#070708]/14 pb-5">
              <div>
                <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
                  {t.heading}
                </h2>
                <p className="mt-2.5 max-w-[44ch] text-[0.95rem] text-[#4E4C49]">
                  {t.subtitle}
                </p>
              </div>
              <p className="tabular-nums font-display text-[1.1rem] font-medium text-[#070708]">
                {activeIndex} <span className="text-[#A61720]">/</span> {items.length}
              </p>
            </div>

            {/* Horizontal motion track */}
            <div className="my-auto overflow-visible py-6">
              <motion.div style={{ x }} className="flex w-max items-stretch gap-10 pr-24">
                {items.map((item) => {
                  const svc = getServiceMeta(item.serviceId);
                  const isVip = Boolean(svc?.isVipOnly);
                  return (
                    <article
                      key={item.id}
                      className="group flex w-[clamp(360px,34vw,470px)] shrink-0 flex-col justify-between border border-[#070708]/18 bg-[#FAF9F6] p-3"
                    >
                      <div className="overflow-hidden bg-[#141416]">
                        <img
                          src={item.image}
                          alt={item.title[lang]}
                          width={864}
                          height={1152}
                          className={`aspect-[4/5] max-h-[50vh] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                            item.aspect === 'wide' ? 'object-center' : 'object-top'
                          }`}
                        />
                      </div>

                      <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <h3 className="font-display text-[1.12rem] font-semibold tracking-[-0.02em]">
                              {item.title[lang]}
                            </h3>
                            {svc && (
                              <span className="tabular-nums text-[0.9rem] font-medium text-[#A61720] whitespace-nowrap">
                                {svc.priceEur} € · {svc.durationMin} {t.minLabel}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-[0.9rem] text-[#4E4C49]">
                            {item.subtitle[lang]}
                          </p>
                        </div>

                        <div>
                          <RollButton
                            variant={isVip ? 'oxblood' : 'outline-dark'}
                            size="sm"
                            onClick={() => onSelectLook(item.serviceId, isVip)}
                          >
                            {t.bookCut}
                          </RollButton>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </div>

            {/* Runway progress hairline */}
            <div className="h-[2px] w-full bg-[#070708]/14">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#A61720]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile / reduced-motion horizontal snap swipe gallery */}
      <div className={`px-5 py-16 sm:px-8 sm:py-24 ${reduced ? '' : 'lg:hidden'}`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.65rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">
            {t.heading}
          </h2>
          <p className="max-w-[38ch] text-[0.95rem] text-[#4E4C49]">{t.subtitle}</p>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto no-scrollbar pb-4">
          {items.map((item) => {
            const svc = getServiceMeta(item.serviceId);
            const isVip = Boolean(svc?.isVipOnly);
            return (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[370px] shrink-0 snap-center flex-col justify-between border border-[#070708]/18 bg-[#FAF9F6] p-3"
              >
                <div className="overflow-hidden bg-[#141416]">
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    width={864}
                    height={1152}
                    className={`aspect-[3/4] w-full object-cover ${
                      item.aspect === 'wide' ? 'object-center' : 'object-top'
                    }`}
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
                        {item.title[lang]}
                      </h3>
                      {svc && (
                        <span className="tabular-nums text-[0.875rem] font-medium text-[#A61720] whitespace-nowrap">
                          {svc.priceEur} € · {svc.durationMin} {t.minLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[0.88rem] text-[#4E4C49]">{item.subtitle[lang]}</p>
                  </div>
                  <RollButton
                    variant={isVip ? 'oxblood' : 'outline-dark'}
                    size="sm"
                    onClick={() => onSelectLook(item.serviceId, isVip)}
                  >
                    {t.bookCut}
                  </RollButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
