import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BARBER_CONFIG, type Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { RazorStar, SigilDivider } from './TattooOrnaments';

export const BackstageSection: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].backstage;

  return (
    <section
      id="backstage"
      className="bg-[#F3F1EC] bg-grain py-20 md:py-28 border-b border-[#0A0A0A]/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky left editorial copy */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#0A0A0A]/60 flex items-center gap-2">
              <RazorStar className="w-3 h-3 text-[#C81E1E]" filled />
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[0.9] uppercase text-[#0A0A0A]">
              {t.title}
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#0A0A0A]/75 leading-relaxed max-w-md">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3 max-w-sm">
              <a
                href={BARBER_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="IG"
                className="inline-flex items-center justify-between px-5 py-3.5 bg-[#0A0A0A] text-[#F3F1EC] hover:bg-[#C81E1E] transition-colors font-mono text-[11px] font-semibold tracking-[0.18em]"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  {t.followBarber}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={BARBER_CONFIG.brand.personalInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="IG"
                className="inline-flex items-center justify-between px-5 py-3.5 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F3F1EC] transition-colors font-mono text-[11px] font-medium tracking-[0.18em]"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  {t.followPersonal}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Scene Credits Wall */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#0A0A0A]/25">
              {BARBER_CONFIG.sceneCredits.map((credit, idx) => (
                <motion.a
                  key={credit.handle}
                  href={`https://www.instagram.com/${credit.handle.replace('@', '')}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  data-cursor="VIEW"
                  className="group border-b border-[#0A0A0A]/20 py-5 px-2 flex items-center justify-between gap-4 hover:bg-[#E5E1D8]/65 transition-colors"
                >
                  <div className="flex items-center gap-4 md:gap-6 min-w-0">
                    <span className="font-mono text-[11px] text-[#0A0A0A]/45 shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide text-[#0A0A0A] truncate">
                        {credit.label}
                      </h3>
                      <p className="font-mono text-[11px] tracking-[0.14em] text-[#0A0A0A]/60 truncate">
                        {credit.handle} · {credit.role[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {credit.note && (
                      <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] px-2 py-0.5 border border-[#0A0A0A]/20 text-[#0A0A0A]/70">
                        {credit.note.toUpperCase()}
                      </span>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-[#0A0A0A]/60 group-hover:text-[#C81E1E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </motion.a>
              ))}
            </div>

            <SigilDivider className="mt-12" />
            <p className="mt-3 text-center font-mono text-[10px] tracking-[0.26em] text-[#0A0A0A]/50">
              {t.tag} · {BARBER_CONFIG.brand.coordinates}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
