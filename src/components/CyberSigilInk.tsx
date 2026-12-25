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
 * Precision vertical twisted ribbed & dotted micro-spine matching the approved
 * dark gunmetal & oxblood divider language and the Hero's dotted geometry.
 * Designed for #F2F0EB flash paper — zero choppy sticker crescents or 4-point stars.
 */
export const AsymmetricSigilSpine: React.FC<AsymmetricSigilSpineProps> = ({
  progress,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const grayGradId = `spine-gray-${uid}`;
  const redGradId = `spine-red-${uid}`;

  const pathLength = useTransform(progress, [0.05, 0.48], [0, 1]);
  const spineOpacity = useTransform(progress, [0.04, 0.36], [0.25, 1]);

  const { ribs, spineD, dots } = useMemo(() => {
    const count = 76;
    const pts: Array<{ cx: number; y: number }> = [];

    const computedRibs = Array.from({ length: count }, (_, i) => {
      const u = i / (count - 1);
      const y = 26 + u * 628;
      const cx = 48 + Math.sin(u * Math.PI * 2.1 - 0.35) * 9;
      pts.push({ cx, y });

      const twist = Math.sin(u * Math.PI * 2.3 + 0.4);
      const env = Math.pow(Math.sin(u * Math.PI), 0.58);
      const w = (4.5 + 23 * Math.abs(twist)) * env;
      const tilt = twist * 7.2;

      const d = `M ${(cx - w).toFixed(1)} ${(y - tilt).toFixed(1)} C ${(cx - w * 0.32).toFixed(1)} ${(y + tilt * 1.35).toFixed(1)}, ${(cx + w * 0.32).toFixed(1)} ${(y - tilt * 1.35).toFixed(1)}, ${(cx + w).toFixed(1)} ${(y + tilt).toFixed(1)}`;

      const isMainRed = i >= 46 && i <= 58;
      const isEchoRed = i >= 17 && i <= 20;
      const isRed = isMainRed || isEchoRed;
      const peakBoost = isMainRed
        ? 1 - Math.abs(i - 52) / 7
        : isEchoRed
          ? 0.65
          : 0;

      const strokeWidth = 1.1 + 1.15 * Math.abs(twist) * env + (isRed ? 0.28 * peakBoost : 0);
      const opacity = isRed
        ? Math.min(0.96, 0.62 + 0.34 * Math.max(env, peakBoost))
        : 0.38 + 0.54 * env;

      return {
        key: i,
        d,
        isRed,
        strokeWidth,
        opacity,
        dotX: twist >= 0 ? cx + w + 4.5 : cx - w - 4.5,
        dotY: twist >= 0 ? y + tilt : y - tilt,
        env,
      };
    });

    const hairlineD = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.cx.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');

    const dotList = computedRibs.filter((_, idx) => idx > 4 && idx < count - 4 && idx % 4 === 0);

    return { ribs: computedRibs, spineD: hairlineD, dots: dotList };
  }, []);

  return (
    <motion.svg
      viewBox="0 0 96 680"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={reduced ? undefined : { opacity: spineOpacity }}
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={grayGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d0d10" />
          <stop offset="28%" stopColor="#4b4e57" />
          <stop offset="52%" stopColor="#16171b" />
          <stop offset="78%" stopColor="#5b5f6a" />
          <stop offset="100%" stopColor="#0c0c0f" />
        </linearGradient>
        <linearGradient id={redGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#630b11" />
          <stop offset="28%" stopColor="#A61720" />
          <stop offset="52%" stopColor="#7a0e16" />
          <stop offset="78%" stopColor="#D42A35" />
          <stop offset="100%" stopColor="#52080d" />
        </linearGradient>
      </defs>

      {/* Whisper-thin continuous vertical hairline spine */}
      {reduced ? (
        <path
          d={spineD}
          stroke="#070708"
          strokeOpacity="0.18"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      ) : (
        <motion.path
          d={spineD}
          stroke="#070708"
          strokeOpacity="0.18"
          strokeWidth="0.75"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      )}

      {/* Mathematically smooth twisted horizontal S-ribs */}
      {ribs.map((rib) => (
        <path
          key={rib.key}
          d={rib.d}
          stroke={`url(#${rib.isRed ? redGradId : grayGradId})`}
          strokeWidth={rib.strokeWidth.toFixed(2)}
          strokeOpacity={rib.opacity.toFixed(2)}
          strokeLinecap="round"
        />
      ))}

      {/* Subtle dotted registration ticks echoing the Hero's dotted matrix */}
      {dots.map((dot) => (
        <circle
          key={`dot-${dot.key}`}
          cx={dot.dotX.toFixed(1)}
          cy={dot.dotY.toFixed(1)}
          r="1.15"
          fill={dot.isRed ? '#A61720' : '#070708'}
          fillOpacity={(0.26 + dot.env * 0.44).toFixed(2)}
        />
      ))}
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
