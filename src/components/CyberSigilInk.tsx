import React from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface SigilDividerFiligreeProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Gem-free organic cybersigilism thorn branch drawing in on scroll.
 * Zero 4-point stars / sparkles.
 */
export const SigilDividerFiligree: React.FC<SigilDividerFiligreeProps> = ({
  tone = 'dark',
  className = '',
}) => {
  const reduced = useReducedMotion();
  const baseColor = tone === 'dark' ? '#C9CBD1' : '#070708';
  const accentColor = tone === 'dark' ? '#D42A35' : '#A61720';

  if (reduced) {
    return (
      <svg
        viewBox="0 0 1200 72"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className={`pointer-events-none w-full ${className}`}
      >
        <path
          d="M12 38 C185 32, 390 18, 595 36 C785 52, 995 40, 1188 34 C995 44, 785 56, 595 40 C390 22, 185 36, 12 38 Z"
          fill={accentColor}
          fillOpacity="0.86"
        />
        <path
          d="M210 30 C285 10, 365 8, 438 26 C366 16, 286 18, 210 30 Z"
          fill={baseColor}
          fillOpacity="0.58"
        />
        <path
          d="M990 42 C915 62, 835 64, 762 46 C834 56, 914 54, 990 42 Z"
          fill={baseColor}
          fillOpacity="0.58"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 1200 72"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.72 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '50% 50%' }}
      className={`pointer-events-none w-full ${className}`}
    >
      {/* Intertwined sweeping curved blades — organic S-curve, zero diamond/gem */}
      <path
        d="M12 38 C185 32, 390 18, 595 36 C785 52, 995 40, 1188 34 C995 44, 785 56, 595 40 C390 22, 185 36, 12 38 Z"
        fill={accentColor}
        fillOpacity="0.88"
      />
      <path
        d="M210 30 C285 10, 365 8, 438 26 C366 16, 286 18, 210 30 Z"
        fill={baseColor}
        fillOpacity="0.62"
      />
      <path
        d="M990 42 C915 62, 835 64, 762 46 C834 56, 914 54, 990 42 Z"
        fill={baseColor}
        fillOpacity="0.62"
      />
      <path
        d="M525 36 C568 12, 622 60, 675 36"
        stroke={baseColor}
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </motion.svg>
  );
};

interface AsymmetricSigilSpineProps {
  progress: MotionValue<number>;
  className?: string;
}

/**
 * Tall calligraphic organic cybersigil spine with forked variable-width thorns.
 * Zero 4-point star/diamond shapes.
 */
export const AsymmetricSigilSpine: React.FC<AsymmetricSigilSpineProps> = ({
  progress,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const pathLength = useTransform(progress, [0.05, 0.85], [0, 1]);
  const scaleY = useTransform(progress, [0.02, 0.78], [0.25, 1]);

  return (
    <motion.svg
      viewBox="0 0 160 680"
      fill="none"
      aria-hidden="true"
      style={reduced ? undefined : { scaleY, transformOrigin: '50% 0%' }}
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M82 6 C76 140, 88 225, 76 325 C64 425, 92 520, 78 674 C82 522, 72 426, 80 325 C92 225, 86 140, 82 6 Z"
        fill="#A61720"
        fillOpacity="0.78"
      />
      <path
        d="M80 120 C36 150, 28 198, 76 244 C46 196, 52 158, 80 120 Z"
        fill="#070708"
        fillOpacity="0.62"
      />
      <path
        d="M80 176 C126 142, 140 108, 134 62 C126 112, 110 144, 80 176 Z"
        fill="#070708"
        fillOpacity="0.48"
      />
      <path
        d="M78 446 C34 480, 32 528, 82 574 C52 526, 52 486, 78 446 Z"
        fill="#A61720"
        fillOpacity="0.62"
      />
      <path
        d="M80 388 C128 362, 146 332, 148 288 C134 334, 114 360, 80 388 Z"
        fill="#070708"
        fillOpacity="0.48"
      />
      <motion.path
        d="M76 325 C34 360, 124 410, 78 468"
        stroke="#070708"
        strokeWidth="0.85"
        strokeOpacity="0.52"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <path
        d="M60 325 C76 304, 82 346, 98 320"
        stroke="#A61720"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
};

interface FooterSigilMarkProps {
  className?: string;
  size?: number;
}

/**
 * Intertwined asymmetric needle-knot cybersigil seal (NO 4-point Gemini star!).
 */
export const FooterSigilMark: React.FC<FooterSigilMarkProps> = ({
  className = '',
  size = 56,
}) => {
  const reduced = useReducedMotion();

  const inner = (
    <>
      {/* Sweeping asymmetric crossed whip blades */}
      <path
        d="M8 54 C24 38, 36 20, 64 10 C42 26, 28 42, 8 54 Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      <path
        d="M14 14 C30 28, 42 40, 62 58 C40 46, 26 32, 14 14 Z"
        fill="#D42A35"
        fillOpacity="0.9"
      />
      <path
        d="M20 42 C18 22, 42 14, 52 28 C58 38, 44 54, 28 50"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M36 4 C33 24, 39 48, 34 68"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </>
  );

  if (reduced) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {inner}
      </svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, rotate: -14, scale: 0.85 }}
      whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {inner}
    </motion.svg>
  );
};
