import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';

interface KineticInkBandProps {
  lang: Lang;
}

/**
 * Opposing scroll-scrubbed typography band (strictly scroll-linked, never auto-marquee).
 */
export const KineticInkBand: React.FC<KineticInkBandProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].kineticBand;
  const reduced = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const lineOneX = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);
  const lineTwoX = useTransform(scrollYProgress, [0, 1], ['-14%', '4%']);
  const needleScaleX = useTransform(scrollYProgress, [0.1, 0.9], [0.15, 1]);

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

      <div className="my-5 px-5 sm:my-7 sm:px-8 lg:px-12">
        <motion.div
          style={reduced ? undefined : { scaleX: needleScaleX, transformOrigin: '50% 50%' }}
          className="h-px w-full bg-[#A61720]"
        />
      </div>

      <motion.p
        style={reduced ? undefined : { x: lineTwoX }}
        className="whitespace-nowrap font-serif text-[clamp(2rem,5.8vw,5.15rem)] italic leading-none tracking-[0.01em] text-[#B8B9BE]"
      >
        {t.lineTwo.repeat(3)}
      </motion.p>
    </div>
  );
};
