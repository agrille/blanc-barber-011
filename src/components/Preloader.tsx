import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RazorStar } from './TattooOrnaments';

export const Preloader: React.FC = () => {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(progress * 11));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A0A0A] text-[#F3F1EC] flex flex-col justify-between p-6 md:p-10 pointer-events-none"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#F3F1EC]/70">
            <span>A CORUÑA · 43.3623° N</span>
            <span>PRIVATE STUDIO</span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-3 text-[#F3F1EC]"
            >
              <RazorStar className="w-5 h-5 text-[#C81E1E]" filled />
              <span className="font-display text-6xl md:text-8xl tracking-tight leading-none">
                BLANC {String(count).padStart(3, '0')}
              </span>
              <RazorStar className="w-5 h-5 text-[#C81E1E]" filled />
            </motion.div>
            <div className="w-56 h-[1px] bg-[#F3F1EC]/20 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.72, ease: 'easeOut' }}
                className="w-full h-full bg-[#F3F1EC]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#F3F1EC]/50">
            <span>@BLANC.BARBER011</span>
            <span>EST. 011 // VIP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
