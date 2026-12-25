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
  onSelectLook: (serviceId: string) => void;
}

const STAGGER_CLASSES = [
  'mt-0 lg:-rotate-[1.1deg]',
  'mt-0 lg:mt-8 lg:rotate-[1.2deg]',
  'mt-0 lg:-mt-4 lg:-rotate-[0.9deg]',
];

export const LookbookSection: React.FC<LookbookSectionProps> = ({ lang, onSelectLook }) => {
  const t = TRANSLATIONS[lang].lookbook;
  const reduced = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [mobileIndex, setMobileIndex] = useState(1);
  const [mobileProgress, setMobileProgress] = useState(1 / 3);

  const items = BARBER_CONFIG.lookbook;

  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.max(0, Math.min(1, el.scrollLeft / max));
    const idx = Math.min(items.length, Math.max(1, Math.round(ratio * (items.length - 1)) + 1));
    setMobileIndex(idx);
    setMobileProgress(Math.max(1 / items.length, ratio));
  };

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);
  const imgParallaxX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.16, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(items.length, Math.max(1, Math.floor(latest * items.length) + 1));
    setActiveIndex(idx);
  });

  return (
    <section
      id="cuts"
      className="flash-grain relative border-t border-[#070708]/14 bg-[#F2F0EB] text-[#070708]"
    >
      {/* Desktop: pinned horizontal asymmetric runway (3 cuts, all 15 €, no studio photo) */}
      {!reduced && (
        <div ref={runwayRef} className="hidden lg:block lg:h-[220vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-12 pt-[96px] pb-10">
            <div className="flex items-end justify-between gap-8 border-b border-[#070708]/14 pb-4">
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.4rem)] font-semibold leading-none tracking-[-0.03em]">
                {t.heading}
              </h2>
              <p className="tabular-nums font-display text-[1.15rem] font-medium text-[#070708]">
                {activeIndex} <span className="text-[#A61720]">/</span> {items.length}
              </p>
            </div>

            <div className="my-auto overflow-visible py-8">
              <motion.div style={{ x }} className="flex w-max items-start gap-12 pr-20">
                {items.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`group flex w-[clamp(350px,32vw,450px)] shrink-0 flex-col justify-between border border-[#070708]/20 bg-[#FAF9F6] p-3 text-[#070708] transition-transform duration-500 ease-out hover:rotate-0 ${
                      STAGGER_CLASSES[idx % STAGGER_CLASSES.length]
                    }`}
                  >
                    <div className="overflow-hidden bg-[#141416]">
                      <motion.img
                        src={item.image}
                        alt={item.title[lang]}
                        width={864}
                        height={1152}
                        style={{ x: imgParallaxX, scale: 1.08 }}
                        className="aspect-[4/5] max-h-[50vh] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.12]"
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 pb-1">
                      <div>
                        <h3 className="font-display text-[1.04rem] font-semibold tracking-[-0.02em]">
                          {item.title[lang]}
                        </h3>
                        <p className="mt-1 tabular-nums text-[0.9rem] font-medium text-[#A61720]">
                          {item.priceEur} €
                        </p>
                      </div>

                      <RollButton
                        variant="outline-dark"
                        size="sm"
                        onClick={() => onSelectLook(item.serviceId)}
                      >
                        {t.bookCut}
                      </RollButton>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>

            <div className="h-[2px] w-full bg-[#070708]/14">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#A61720]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile / reduced-motion horizontal snap swipe gallery with desktop-matched counter & progress bar */}
      <div className={`px-5 py-16 sm:px-8 sm:py-24 ${reduced ? '' : 'lg:hidden'}`}>
        <div className="flex items-end justify-between gap-6 border-b border-[#070708]/14 pb-3">
          <h2 className="font-display text-[clamp(1.8rem,4.5vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            {t.heading}
          </h2>
          <p className="tabular-nums font-display text-[1rem] font-medium text-[#070708]">
            {mobileIndex} <span className="text-[#A61720]">/</span> {items.length}
          </p>
        </div>

        <div
          onScroll={handleMobileScroll}
          className="mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto no-scrollbar pb-5"
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              className={`flex w-[78vw] max-w-[330px] shrink-0 snap-center flex-col justify-between border border-[#070708]/20 bg-[#FAF9F6] p-3 text-[#070708] ${
                idx % 2 === 0 ? '-rotate-[0.7deg]' : 'rotate-[0.7deg] mt-3'
              }`}
            >
              <div className="overflow-hidden bg-[#141416]">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  width={864}
                  height={1152}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 pb-1">
                <div>
                  <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.02em]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-0.5 tabular-nums text-[0.875rem] font-medium text-[#A61720]">
                    {item.priceEur} €
                  </p>
                </div>
                <RollButton
                  variant="outline-dark"
                  size="sm"
                  onClick={() => onSelectLook(item.serviceId)}
                >
                  {t.bookCut}
                </RollButton>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 h-[2px] w-full bg-[#070708]/14">
          <div
            className="h-full bg-[#A61720] transition-all duration-200"
            style={{ width: `${Math.round(mobileProgress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
};
