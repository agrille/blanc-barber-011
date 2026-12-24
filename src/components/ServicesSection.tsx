import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Plus, Sparkles } from 'lucide-react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { SigilDivider } from './TattooOrnaments';

interface ServicesSectionProps {
  lang: Lang;
  onSelectService: (serviceId: string, isVip?: boolean) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService }) => {
  const t = TRANSLATIONS[lang].services;

  return (
    <section
      id="services"
      className="relative bg-[#0A0A0A] bg-grain-dark text-[#F3F1EC] py-20 md:py-28 border-b border-[#F3F1EC]/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#F3F1EC]/60">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.9] uppercase">
            {t.title}
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#F3F1EC]/70">
            {t.subtitle}
          </p>
        </div>

        {/* Fine-line ornamental tattoo divider */}
        <SigilDivider light className="my-10 md:my-12" />

        {/* Architectural 1px-bordered Service Index */}
        <div className="border-t border-[#F3F1EC]/20">
          {BARBER_CONFIG.services.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => onSelectService(service.id, Boolean(service.isVipOnly))}
              data-cursor={service.isVipOnly ? 'VIP' : 'BOOK'}
              className="group w-full text-left border-b border-[#F3F1EC]/20 py-6 md:py-7 px-2 md:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#141416] transition-colors relative overflow-hidden"
            >
              {/* Crimson hairline sweep on hover */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-[#C81E1E] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"
              />

              {/* Index & Code */}
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-xs text-[#F3F1EC]/40">
                  0{idx + 1}
                </span>
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] px-2 py-0.5 border ${
                    service.isVipOnly
                      ? 'border-[#C81E1E] text-[#C81E1E]'
                      : 'border-[#F3F1EC]/25 text-[#F3F1EC]/70'
                  }`}
                >
                  {service.code}
                </span>
              </div>

              {/* Name & Description */}
              <div className="md:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-2xl md:text-3xl tracking-wide uppercase text-[#F3F1EC] group-hover:translate-x-1 transition-transform duration-200">
                    {service.name[lang]}
                  </h3>
                  {service.isVipOnly && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#C81E1E] text-[#F3F1EC] font-mono text-[9px] font-semibold tracking-[0.18em]">
                      <Sparkles className="w-2.5 h-2.5" />
                      VIP
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs md:text-sm text-[#F3F1EC]/65 max-w-xl leading-relaxed">
                  {service.description[lang]}
                </p>
              </div>

              {/* Duration */}
              <div className="md:col-span-2 flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-[#F3F1EC]/65">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {service.durationMin} {t.minLabel}
                </span>
              </div>

              {/* Price + Action */}
              <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                <span className="font-display text-3xl md:text-4xl leading-none text-[#F3F1EC]">
                  {service.priceEur}
                  {BARBER_CONFIG.currency}
                </span>
                <span className="inline-flex items-center justify-center w-10 h-10 border border-[#F3F1EC]/30 group-hover:bg-[#F3F1EC] group-hover:text-[#0A0A0A] group-hover:border-[#F3F1EC] transition-colors shrink-0">
                  <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Add-ons Strip */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#C81E1E]">
              {t.addonsTitle}
            </p>
            <p className="mt-1 text-xs md:text-sm text-[#F3F1EC]/65">
              {t.addonsSubtitle}
            </p>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#F3F1EC]/55 border-l border-[#C81E1E] pl-3">
              {t.vipNote}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BARBER_CONFIG.addons.map((addon) => (
              <div
                key={addon.id}
                className="flex items-center justify-between gap-3 px-4 py-3.5 border border-[#F3F1EC]/15 bg-[#141416]/70"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#F3F1EC]/45 block">
                    {addon.code} · +{addon.durationMin} {t.minLabel}
                  </span>
                  <span className="text-sm font-medium text-[#F3F1EC]">
                    {addon.name[lang]}
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-[#F3F1EC] flex items-center gap-1">
                  +{addon.priceEur}
                  {BARBER_CONFIG.currency}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F3F1EC]/40" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
