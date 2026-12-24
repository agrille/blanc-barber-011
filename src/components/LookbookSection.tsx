import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface LookbookSectionProps {
  lang: Lang;
  onSelectLook: (serviceId: string, isVip?: boolean) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({ lang, onSelectLook }) => {
  const t = TRANSLATIONS[lang].lookbook;
  const reduced = useReducedMotion();

  const items = BARBER_CONFIG.lookbook.slice(0, 3);
  const [lead, second, third] = items;

  const getServiceMeta = (serviceId: string) =>
    BARBER_CONFIG.services.find((s) => s.id === serviceId);

  return (
    <section
      id="cuts"
      className="bg-[#F4F2EE] text-[#141210] py-16 sm:py-24 lg:py-28 border-t border-[#141210]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="ts-title text-[clamp(1.7rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.025em] [overflow-wrap:anywhere]">
            {t.heading}
          </h2>
          <p className="max-w-[38ch] text-[0.975rem] leading-[1.5] text-[#5D5852]">
            {t.subtitle}
          </p>
        </div>

        {/* Asymmetric fashion-house editorial layout (avoiding uniform 3-card row) */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Dominant lead portrait */}
          {lead && (() => {
            const svc = getServiceMeta(lead.serviceId);
            return (
              <motion.article
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group lg:col-span-6"
              >
                <div className="overflow-hidden bg-[#E7E3DC]">
                  <img
                    src={lead.image}
                    alt={lead.title[lang]}
                    width={864}
                    height={1152}
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[1.45rem] font-[620] tracking-[-0.02em]">
                    {lead.title[lang]}
                  </h3>
                  {svc && (
                    <span className="tabular-nums text-[0.95rem] font-medium text-[#5D5852] whitespace-nowrap">
                      {svc.priceEur} € · {svc.durationMin} {t.minLabel}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[0.95rem] text-[#5D5852]">{lead.subtitle[lang]}</p>
                <button
                  type="button"
                  onClick={() => onSelectLook(lead.serviceId)}
                  className="mt-4 border-b border-[#141210]/45 pb-0.5 text-[0.9375rem] font-medium text-[#141210] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24]"
                >
                  {t.bookCut}
                </button>
              </motion.article>
            );
          })()}

          {/* Offset right editorial column */}
          <div className="flex flex-col gap-12 lg:col-span-5 lg:col-start-8 lg:pt-24 lg:gap-16">
            {[second, third].filter(Boolean).map((item, idx) => {
              const svc = getServiceMeta(item.serviceId);
              return (
                <motion.article
                  key={item.id}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`group ${idx === 1 ? 'lg:pl-10' : ''}`}
                >
                  <div className="overflow-hidden bg-[#E7E3DC]">
                    <img
                      src={item.image}
                      alt={item.title[lang]}
                      width={864}
                      height={1152}
                      className={`w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                        idx === 0 ? 'aspect-[4/5]' : 'aspect-[3/4]'
                      }`}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[1.25rem] font-[620] tracking-[-0.015em]">
                      {item.title[lang]}
                    </h3>
                    {svc && (
                      <span className="tabular-nums text-[0.9rem] font-medium text-[#5D5852] whitespace-nowrap">
                        {svc.priceEur} € · {svc.durationMin} {t.minLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.9375rem] text-[#5D5852]">{item.subtitle[lang]}</p>
                  <button
                    type="button"
                    onClick={() => onSelectLook(item.serviceId)}
                    className="mt-3.5 border-b border-[#141210]/45 pb-0.5 text-[0.9375rem] font-medium text-[#141210] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24]"
                  >
                    {t.bookCut}
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
