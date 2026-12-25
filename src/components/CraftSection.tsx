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
import { AsymmetricSigilSpine, SigilDividerFiligree } from './CyberSigilInk';
import { RollButton } from './RollButton';

interface CraftSectionProps {
  lang: Lang;
}

export const CraftSection: React.FC<CraftSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].craft;
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll straightening + ink plate registration
  const plateRotate = useTransform(scrollYProgress, [0.08, 0.52], [1.8, 0]);
  const scrollOffsetA = useTransform(scrollYProgress, [0.08, 0.52], [-14, 0]);
  const scrollOffsetB = useTransform(scrollYProgress, [0.08, 0.52], [14, 0]);

  // Pointer-reactive portrait offset
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPX = useSpring(pointerX, { stiffness: 180, damping: 20 });
  const smoothPY = useSpring(pointerY, { stiffness: 180, damping: 20 });

  const inkAX = useTransform(() => scrollOffsetA.get() - smoothPX.get() * 12);
  const inkAY = useTransform(() => -smoothPY.get() * 6);
  const inkBX = useTransform(() => scrollOffsetB.get() + smoothPX.get() * 12);
  const inkBY = useTransform(() => smoothPY.get() * 6);

  const handlePlatePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePlateLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="flash-grain relative overflow-hidden bg-[#F2F0EB] py-20 text-[#070708] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative border border-[#070708]/16 p-6 sm:p-10 lg:p-16">
          <span aria-hidden="true" className="absolute -left-px -top-px h-3.5 w-3.5 border-l border-t border-[#A61720]" />
          <span aria-hidden="true" className="absolute -right-px -top-px h-3.5 w-3.5 border-r border-t border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l border-[#070708]" />
          <span aria-hidden="true" className="absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r border-[#A61720]" />

          {/* Precision vertical twisted ribbed & dotted micro-spine centered in gutter */}
          <AsymmetricSigilSpine
            progress={scrollYProgress}
            className="absolute left-1/2 top-10 z-20 hidden h-[calc(100%-5rem)] w-20 -translate-x-1/2 lg:block xl:w-24"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Portrait frame */}
            <figure className="lg:col-span-5">
              <motion.div
                onPointerMove={handlePlatePointer}
                onPointerDown={handlePlatePointer}
                onPointerLeave={handlePlateLeave}
                onPointerCancel={handlePlateLeave}
                style={reduced ? undefined : { rotate: plateRotate }}
                className="mx-auto max-w-[430px] cursor-crosshair border border-[#070708]/22 bg-[#F2F0EB] p-2 lg:mx-0"
              >
                <span
                  className="ts-ink"
                  role="img"
                  aria-label={t.imageAlt}
                  style={
                    {
                      '--ts-print-a': '#070708',
                      '--ts-print-b': '#a61720',
                      '--ts-print-paper': '#f2f0eb',
                      aspectRatio: '3 / 4',
                    } as React.CSSProperties
                  }
                >
                  <motion.span style={reduced ? undefined : { x: inkAX, y: inkAY }}>
                    <img src="/images/ink-a.webp" alt="" width={720} height={960} />
                  </motion.span>
                  <motion.span style={reduced ? undefined : { x: inkBX, y: inkBY }}>
                    <img src="/images/ink-b.webp" alt="" width={720} height={960} />
                  </motion.span>
                </span>
              </motion.div>
            </figure>

            {/* Interactive horizontal ribbed blades on mobile (mirrors desktop vertical spine) */}
            <div className="lg:hidden">
              <SigilDividerFiligree tone="light" className="h-11" />
            </div>

            {/* Minimal statement */}
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-display text-[clamp(2rem,4.4vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#070708] [overflow-wrap:anywhere]">
                {t.headingLead}
                <br />
                <span className="font-serif text-[1.24em] font-normal italic tracking-normal text-[#A61720]">
                  {t.headingAccent}
                </span>
              </h2>

              <p className="mt-6 max-w-[36ch] text-[1.08rem] leading-[1.55] text-[#262523]">
                {t.body}
              </p>

              <div className="mt-9">
                <RollButton variant="dark" href="#services">
                  {t.cta}
                </RollButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
