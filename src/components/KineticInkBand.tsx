import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { SigilDividerFiligree } from './CyberSigilInk';

interface KineticInkBandProps {
  lang: Lang;
}

export const KineticInkBand: React.FC<KineticInkBandProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].kineticBand;
  const reduced = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const lineOneX = useTransform(scrollYProgress, [0, 1], ['4%', '-15%']);
  const lineTwoX = useTransform(scrollYProgress, [0, 1], ['-15%', '4%']);

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className="overflow-hidden border-y border-[#F2F0EB]/14 bg-[#070708] py-12 text-[#F2F0EB] sm:py-16 lg:py-20"
    >
      <motion.p
        style={reduced ? undefined : { x: lineOneX }}
        className="whitespace-nowrap font-display text-[clamp(1.6rem,5.2vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#F2F0EB]"
      >
        {t.lineOne.repeat(3)}
      </motion.p>

      <div className="my-4 px-5 sm:my-6 sm:px-8 lg:px-12">
        <SigilDividerFiligree tone="dark" className="h-12 sm:h-16" />
      </div>

      <motion.p
        style={reduced ? undefined : { x: lineTwoX }}
        className="whitespace-nowrap font-serif text-[clamp(2.2rem,6vw,5.4rem)] italic leading-none tracking-[0.01em] text-[#B8B9BE]"
      >
        {t.lineTwo.repeat(3)}
      </motion.p>
    </div>
  );
};
