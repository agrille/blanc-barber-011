import React from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface HeroCyberSigilProps {
  progress: MotionValue<number>;
}

/**
 * Expansive 1px single-needle cybersigilism / winged fine-line filigree behind the hero.
 * Draws smoothly as the visitor scrolls through the hero track.
 */
export const HeroCyberSigil: React.FC<HeroCyberSigilProps> = ({ progress }) => {
  const reduced = useReducedMotion();
  const pathLength = useTransform(progress, [0, 0.78], [0.22, 1]);
  const oxPathLength = useTransform(progress, [0.08, 0.85], [0.1, 1]);
  const opacity = useTransform(progress, [0, 0.35, 0.9], [0.55, 0.85, 0.35]);

  return (
    <motion.svg
      viewBox="0 0 1440 720"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={reduced ? { opacity: 0.28 } : { opacity }}
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Left symmetrical winged needle curves */}
      <motion.path
        d="M720 360 C610 356, 510 310, 415 225 C340 158, 250 130, 120 146 C225 180, 310 232, 398 310 C470 374, 575 370, 720 360 Z"
        stroke="#B8B9BE"
        strokeWidth="1.15"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M720 360 C600 368, 495 415, 385 505 C315 562, 220 590, 95 574 C210 538, 300 486, 392 410 C468 348, 580 352, 720 360 Z"
        stroke="#7C7D82"
        strokeWidth="1.0"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      {/* Right symmetrical winged needle curves */}
      <motion.path
        d="M720 360 C830 356, 930 310, 1025 225 C1100 158, 1190 130, 1320 146 C1215 180, 1130 232, 1042 310 C970 374, 865 370, 720 360 Z"
        stroke="#B8B9BE"
        strokeWidth="1.15"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M720 360 C840 368, 945 415, 1055 505 C1125 562, 1220 590, 1345 574 C1230 538, 1140 486, 1048 410 C972 348, 860 352, 720 360 Z"
        stroke="#7C7D82"
        strokeWidth="1.0"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      {/* Delicate horizontal horizon needle in oxblood */}
      <motion.path
        d="M80 360 C260 360, 440 360, 720 360 C1000 360, 1180 360, 1360 360"
        stroke="#A61720"
        strokeWidth="1.25"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength: oxPathLength }}
      />
      {/* Vertical needle axis */}
      <motion.path
        d="M720 70 C720 180, 720 270, 720 360 C720 450, 720 540, 720 650"
        stroke="#A61720"
        strokeWidth="1.05"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength: oxPathLength }}
      />
    </motion.svg>
  );
};

interface SpineInkPathProps {
  progress: MotionValue<number>;
  className?: string;
}

/**
 * Delicate vertical single-needle fine-line cybersigil spine tracing downward on scroll.
 */
export const SpineInkPath: React.FC<SpineInkPathProps> = ({ progress, className = '' }) => {
  const reduced = useReducedMotion();
  const pathLength = useTransform(progress, [0.05, 0.85], [0, 1]);

  return (
    <svg
      viewBox="0 0 120 640"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M60 12 L60 628"
        stroke="#A61720"
        strokeWidth="0.9"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M60 100 C32 140, 32 190, 60 225 C88 190, 88 140, 60 100 Z"
        stroke="#070708"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M60 275 C18 320, 102 365, 60 410"
        stroke="#070708"
        strokeWidth="0.8"
        strokeOpacity="0.38"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M60 445 C36 476, 36 516, 60 550 C84 516, 84 476, 60 445 Z"
        stroke="#A61720"
        strokeWidth="0.85"
        strokeOpacity="0.6"
        style={reduced ? undefined : { pathLength }}
      />
      <circle cx="60" cy="320" r="2.5" fill="#A61720" />
    </svg>
  );
};

interface FooterSigilMarkProps {
  className?: string;
  size?: number;
}

/**
 * Compact symmetrical fine-line needle emblem for footer colophon & booking ticket watermark.
 */
export const FooterSigilMark: React.FC<FooterSigilMarkProps> = ({
  className = '',
  size = 40,
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M32 4 C34 22, 42 30, 60 32 C42 34, 34 42, 32 60 C30 42, 22 34, 4 32 C22 30, 30 22, 32 4 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M16 16 C26 24, 38 24, 48 16 C40 26, 40 38, 48 48 C38 40, 26 40, 16 48 C24 38, 24 26, 16 16 Z"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <circle cx="32" cy="32" r="2.2" fill="#A61720" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M32 4 C34 22, 42 30, 60 32 C42 34, 34 42, 32 60 C30 42, 22 34, 4 32 C22 30, 30 22, 32 4 Z"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 16 C26 24, 38 24, 48 16 C40 26, 40 38, 48 48 C38 40, 26 40, 16 48 C24 38, 24 26, 16 16 Z"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.45"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 0.45 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="32" cy="32" r="2.2" fill="#A61720" />
    </svg>
  );
};
