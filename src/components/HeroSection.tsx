import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { Lang } from '../config/barber';
import { TRANSLATIONS } from '../i18n/translations';
import { CyberSigil3DCanvas } from './CyberSigil3DCanvas';
import { RollButton } from './RollButton';

interface HeroSectionProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].hero;
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Pointer-reactive subtle counter-drift + slow ambient oxblood halo
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 120, damping: 24 });
  const haloX = useSpring(rawMouseX, { stiffness: 55, damping: 24 });
  const haloY = useSpring(rawMouseY, { stiffness: 55, damping: 24 });

  const portraitMouseX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const portraitMouseY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const haloTranslateX = useTransform(haloX, [-1, 1], [-120, 120]);
  const haloTranslateY = useTransform(haloY, [-1, 1], [-80, 80]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawMouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawMouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  // Diagonal split headline resolving outward on scroll
  const leftX = useTransform(scrollYProgress, [0, 0.85], ['0vw', '-22vw']);
  const leftY = useTransform(scrollYProgress, [0, 0.85], ['-2.5vh', '-7vh']);
  const rightX = useTransform(scrollYProgress, [0, 0.85], ['0vw', '22vw']);
  const rightY = useTransform(scrollYProgress, [0, 0.85], ['3vh', '8vh']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.85, 0.14]);

  // Portrait starts subtly tilted (-1.6deg) and straightens as it scales up
  const portraitScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.38]);
  const portraitRotate = useTransform(scrollYProgress, [0, 0.65], [-1.6, 0]);
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.36], [1, 0]);
  const bottomY = useTransform(scrollYProgress, [0, 0.36], [0, 24]);

  return (
    <section
      id="top"
      ref={trackRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative bg-[#070708] text-[#F2F0EB] ${
        reduced ? '' : 'lg:h-[160vh]'
      }`}
    >
      <div
        className={`relative flex flex-col justify-between overflow-hidden px-5 pt-[90px] pb-10 sm:px-8 lg:px-12 ${
          reduced
            ? 'min-h-[92svh] pb-14'
            : 'min-h-[94svh] lg:sticky lg:top-0 lg:h-screen lg:min-h-[680px] lg:pt-[86px] lg:pb-9'
        }`}
      >
        {/* Subtle atmospheric oxblood halo following pointer */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{ x: haloTranslateX, y: haloTranslateY }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A61720]/16 blur-[120px]"
          />
        )}

        {/* Super-efficient pure-math 3D cybersigilism canvas (desktop + mobile!) */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <CyberSigil3DCanvas
            variant="hero"
            progress={scrollYProgress}
            mouseX={smoothX}
            mouseY={smoothY}
          />
        </div>

        <div
          aria-hidden="true"
          className="relative z-10 hidden h-px w-full bg-gradient-to-r from-transparent via-[#B8B9BE]/25 to-transparent lg:block"
        />

        {/* Desktop diagonal split headline flanking Andrew's real portrait */}
        <div className="relative z-10 my-auto hidden w-full items-center justify-center gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] xl:gap-10">
          <motion.div
            style={reduced ? undefined : { x: leftX, y: leftY, opacity: titleOpacity }}
            className="overflow-hidden text-right"
          >
            <motion.h1
              initial={reduced ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.85rem,5.2vw,5.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-[#F2F0EB] drop-shadow-[0_6px_26px_rgba(7,7,8,0.85)]"
            >
              {t.firstName}
            </motion.h1>
          </motion.div>

          <motion.div
            style={
              reduced
                ? { rotate: -1.4 }
                : { x: portraitMouseX, y: portraitMouseY, scale: portraitScale, rotate: portraitRotate }
            }
          >
            <motion.div
              initial={
                reduced ? false : { clipPath: 'inset(10% 10% 10% 10%)', opacity: 0 }
              }
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[clamp(240px,24vw,350px)] border border-[#B8B9BE]/38 bg-[#121215] p-1.5 shadow-[0_34px_95px_rgba(0,0,0,0.75)]"
            >
              <div className="overflow-hidden bg-[#161618]">
                <img
                  src="/images/andrew-hero.jpg"
                  alt={t.imageAltPortrait}
                  width={864}
                  height={1152}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <span aria-hidden="true" className="absolute -left-2 -top-2 h-3.5 w-3.5 border-l border-t border-[#D42A35]" />
              <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t border-[#B8B9BE]" />
              <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l border-[#B8B9BE]" />
              <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-3.5 w-3.5 border-b border-r border-[#D42A35]" />
            </motion.div>
          </motion.div>

          <motion.div
            style={reduced ? undefined : { x: rightX, y: rightY, opacity: titleOpacity }}
            className="overflow-hidden text-left"
          >
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block font-serif text-[clamp(4rem,7.8vw,7.8rem)] italic font-normal leading-[0.86] text-[#D42A35] drop-shadow-[0_6px_26px_rgba(7,7,8,0.85)]"
            >
              {t.lastName}
            </motion.span>
          </motion.div>
        </div>

        {/* Mobile / tablet parity layout — SAME 3D cybersigilism, diagonal name & tilted Andrew portrait */}
        <div className="relative z-10 my-auto flex flex-col gap-5 py-2 lg:hidden">
          <div>
            <h1 className="font-display text-[clamp(2.25rem,10.5vw,4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-[#F2F0EB]">
              {t.firstName}
            </h1>
            <span
              aria-hidden="true"
              className="block pl-8 font-serif text-[clamp(3.2rem,14vw,5.4rem)] italic font-normal leading-[0.84] text-[#D42A35]"
            >
              {t.lastName}
            </span>
          </div>

          <div className="relative mx-auto w-[84%] max-w-[340px] -rotate-[1.4deg] border border-[#B8B9BE]/38 bg-[#121215] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <img
              src="/images/andrew-hero.jpg"
              alt={t.imageAltPortrait}
              width={864}
              height={1152}
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#D42A35]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#D42A35]" />
          </div>

          <div className="flex flex-col items-start gap-3 pt-1">
            <p className="text-[0.96rem] text-[#C8C9CE]">{t.subtitle}</p>
            <div className="flex flex-wrap items-center gap-4">
              <RollButton variant="oxblood" onClick={onOpenBooking}>
                {t.primaryCta}
              </RollButton>
              <a
                href="#cuts"
                className="m-line inline-flex min-h-[44px] items-center text-[0.95rem] font-medium text-[#F2F0EB]/90"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Desktop minimal bottom strip */}
        <motion.div
          style={reduced ? undefined : { opacity: bottomOpacity, y: bottomY }}
          className="relative z-10 hidden items-center justify-between gap-8 border-t border-[#F2F0EB]/14 pt-5 lg:flex"
        >
          <div className="flex items-center gap-4">
            {!reduced && (
              <motion.span
                aria-hidden="true"
                className="inline-block h-6 w-px bg-[#D42A35]"
                animate={{ scaleY: [0.45, 1, 0.45], y: [0, 5, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <p className="text-[0.975rem] text-[#C8C9CE]">{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <a
              href="#cuts"
              className="m-line inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-[#F2F0EB]/88 hover:text-[#F2F0EB]"
            >
              {t.secondaryCta}
            </a>
            <RollButton variant="oxblood" onClick={onOpenBooking}>
              {t.primaryCta}
            </RollButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
