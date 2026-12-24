import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BARBER_CONFIG, type Lang, type ServiceCategory } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { CornerMarks, RazorStar } from './TattooOrnaments';

interface LookbookSectionProps {
  lang: Lang;
  onSelectLook: (serviceId: string, isVip?: boolean) => void;
}

type FilterKey = 'all' | ServiceCategory;

export const LookbookSection: React.FC<LookbookSectionProps> = ({ lang, onSelectLook }) => {
  const t = TRANSLATIONS[lang].lookbook;
  const [filter, setFilter] = useState<FilterKey>('all');

  const filterKeys: FilterKey[] = ['all', 'fade', 'mullet', 'crop', 'vip'];
  const filtered =
    filter === 'all'
      ? BARBER_CONFIG.lookbook
      : BARBER_CONFIG.lookbook.filter((item) => item.category === filter);

  return (
    <section
      id="lookbook"
      className="bg-[#F3F1EC] bg-grain py-20 md:py-28 border-b border-[#0A0A0A]/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0A]/15">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#0A0A0A]/60 flex items-center gap-2">
              <RazorStar className="w-3 h-3 text-[#C81E1E]" filled />
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9] uppercase text-[#0A0A0A]">
              {t.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm md:text-base text-[#0A0A0A]/75">
              {t.subtitle}
            </p>
          </div>

          {/* Filter Tabs with Framer Motion layoutId */}
          <div
            className="flex flex-wrap items-center gap-1.5 border border-[#0A0A0A]/20 p-1 bg-[#E5E1D8]/50 self-start"
            role="tablist"
            aria-label="Lookbook filter"
          >
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  data-cursor="FILTER"
                  className={`relative px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                    active ? 'text-[#F3F1EC]' : 'text-[#0A0A0A]/70 hover:text-[#0A0A0A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lookbook-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0A0A0A] -z-0"
                    />
                  )}
                  <span className="relative z-10">{t.filters[key]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bershka Campaign Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const isWide = item.aspect === 'wide' || filtered.length === 1;
              const colSpan =
                filtered.length === 1
                  ? 'lg:col-span-8 lg:col-start-3'
                  : isWide
                  ? 'lg:col-span-8'
                  : idx === 0
                  ? 'lg:col-span-4'
                  : 'lg:col-span-4';

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onSelectLook(item.serviceId, item.category === 'vip')}
                  data-cursor="BOOK"
                  className={`${colSpan} group relative cursor-pointer border border-[#0A0A0A]/20 bg-[#E5E1D8] overflow-hidden flex flex-col justify-between`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      isWide && filtered.length > 1
                        ? 'aspect-[4/3] lg:aspect-[16/10]'
                        : 'aspect-[3/4]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover object-center grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <CornerMarks light />

                    {/* Top metadata chip */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 bg-[#F3F1EC] text-[#0A0A0A] font-mono text-[10px] font-semibold tracking-[0.18em]">
                        {item.code}
                      </span>
                      <span
                        className={`px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] ${
                          item.category === 'vip'
                            ? 'bg-[#C81E1E] text-[#F3F1EC]'
                            : 'bg-[#0A0A0A]/80 text-[#F3F1EC]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    {/* Bottom title + CTA */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl uppercase text-[#F3F1EC] leading-none tracking-tight">
                          {item.title[lang]}
                        </h3>
                        <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-[#F3F1EC]/75">
                          {item.subtitle[lang]}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#F3F1EC] text-[#0A0A0A] group-hover:bg-[#C81E1E] group-hover:text-[#F3F1EC] transition-colors font-mono text-[10px] font-semibold tracking-[0.16em] shrink-0">
                        <span className="hidden sm:inline">{t.bookLook}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
