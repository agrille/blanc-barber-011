import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);

  const springX = useSpring(-100, { stiffness: 460, damping: 32, mass: 0.4 });
  const springY = useSpring(-100, { stiffness: 460, damping: 32, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
      } else if (target?.closest('a, button')) {
        setLabel('•');
      } else {
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [springX, springY, visible]);

  if (!enabled) return null;

  const isPill = label.length > 1;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: label === '•' ? 1.55 : isPill ? 1 : 0.72,
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className={`fixed top-0 left-0 z-[90] pointer-events-none hidden md:flex items-center justify-center rounded-full mix-blend-difference ${
        isPill
          ? 'px-3.5 py-1.5 bg-[#F3F1EC] text-[#0A0A0A] mix-blend-normal shadow-lg border border-[#0A0A0A]'
          : 'w-5 h-5 bg-[#F3F1EC]'
      }`}
      aria-hidden="true"
    >
      {isPill && (
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap">
          {label}
        </span>
      )}
    </motion.div>
  );
};
