import React, { useId, useMemo } from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface SigilDividerFiligreeProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Blender-inspired ribbed micro-spine divider in moody dark gunmetal gray & oxblood red.
 * Zero 4-point stars / sparkles.
 */
export const SigilDividerFiligree: React.FC<SigilDividerFiligreeProps> = ({
  tone = 'dark',
  className = '',
}) => {
  const reduced = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const grayGradId = `rib-gray-${uid}`;
  const redGradId = `rib-red-${uid}`;

  const ribs = useMemo(() => {
    const count = 92;
    return Array.from({ length: count }, (_, i) => {
      const u = i / (count - 1);
      const x = 18 + u * 1164;
      const twist = Math.sin(u * Math.PI * 2.25 + 0.35);
      const env = Math.pow(Math.sin(u * Math.PI), 0.52);
      const h = (4.5 + 19 * Math.abs(twist)) * env;
      const cy = 28 + Math.sin(u * Math.PI * 2.0 - 0.45) * 6;
      const tilt = twist * 6.4;
      const d = `M ${(x - tilt).toFixed(1)} ${(cy - h).toFixed(1)} C ${(x + tilt * 1.4).toFixed(1)} ${(cy - h * 0.3).toFixed(1)}, ${(x - tilt * 1.4).toFixed(1)} ${(cy + h * 0.3).toFixed(1)}, ${(x + tilt).toFixed(1)} ${(cy + h).toFixed(1)}`;

      // Main oxblood red accent woven through the right-of-center twist swell (54..68)
      // plus a subtle 4-rib crimson echo at the left swell (21..24)
      const isMainRed = i >= 54 && i <= 68;
      const isEchoRed = i >= 21 && i <= 24;
      const isRed = isMainRed || isEchoRed;

      const peakBoost = isMainRed
        ? 1 - Math.abs(i - 61) / 9
        : isEchoRed
          ? 0.72
          : 0;
      const strokeWidth = 1.65 + 1.6 * Math.abs(twist) * env + (isRed ? 0.35 * peakBoost : 0);
      const opacity = isRed
        ? Math.min(1, 0.72 + 0.28 * Math.max(env, peakBoost))
        : 0.48 + 0.5 * env;

      return { key: i, d, isRed, strokeWidth, opacity };
    });
  }, []);

  const defs =
    tone === 'dark' ? (
      <defs>
        <linearGradient id={grayGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26282e" />
          <stop offset="26%" stopColor="#8a8f9c" />
          <stop offset="52%" stopColor="#32353d" />
          <stop offset="78%" stopColor="#b0b5c2" />
          <stop offset="100%" stopColor="#23252a" />
        </linearGradient>
        <linearGradient id={redGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a1017" />
          <stop offset="28%" stopColor="#e2313d" />
          <stop offset="52%" stopColor="#99141d" />
          <stop offset="78%" stopColor="#f24b56" />
          <stop offset="100%" stopColor="#690c13" />
        </linearGradient>
      </defs>
    ) : (
      <defs>
        <linearGradient id={grayGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d0d10" />
          <stop offset="30%" stopColor="#484b54" />
          <stop offset="55%" stopColor="#18191d" />
          <stop offset="80%" stopColor="#5a5e68" />
          <stop offset="100%" stopColor="#0a0a0c" />
        </linearGradient>
        <linearGradient id={redGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b0a10" />
          <stop offset="30%" stopColor="#A61720" />
          <stop offset="55%" stopColor="#6f0f16" />
          <stop offset="80%" stopColor="#D42A35" />
          <stop offset="100%" stopColor="#4b080d" />
        </linearGradient>
      </defs>
    );

  const paths = ribs.map((rib) => (
    <path
      key={rib.key}
      d={rib.d}
      stroke={`url(#${rib.isRed ? redGradId : grayGradId})`}
      strokeWidth={rib.strokeWidth.toFixed(2)}
      strokeOpacity={rib.opacity.toFixed(2)}
      strokeLinecap="round"
    />
  ));

  if (reduced) {
    return (
      <svg
        viewBox="0 0 1200 56"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className={`pointer-events-none w-full ${className}`}
      >
        {defs}
        {paths}
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 1200 56"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.72 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '50% 50%' }}
      className={`pointer-events-none w-full ${className}`}
    >
      {defs}
      {paths}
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
