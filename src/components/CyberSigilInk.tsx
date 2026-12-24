import React from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface HeroSigilCrownProps {
  progress: MotionValue<number>;
  offsetX?: MotionValue<number>;
  offsetY?: MotionValue<number>;
}

/**
 * Wide, organically asymmetric-yet-balanced cybersigilism filigree spanning the hero.
 * Draws immediately on mount AND extends further as you scroll, with a subtle idle breath.
 */
export const HeroSigilCrown: React.FC<HeroSigilCrownProps> = ({
  progress,
  offsetX,
  offsetY,
}) => {
  const reduced = useReducedMotion();
  const scrollOpacity = useTransform(progress, [0, 0.4, 0.95], [0.78, 1, 0.32]);
  const scrollScale = useTransform(progress, [0, 0.9], [1, 1.12]);

  if (reduced) {
    return (
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <g stroke="#B8B9BE" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M720 380 C625 360, 535 288, 430 198 C350 130, 225 102, 72 138 C215 162, 326 216, 412 292 C486 358, 590 384, 720 380 Z" />
          <path d="M720 380 C820 364, 910 302, 1024 218 C1110 156, 1235 128, 1378 164 C1240 184, 1126 232, 1034 304 C956 364, 850 388, 720 380 Z" />
          <path d="M720 380 C618 404, 515 470, 398 566 C322 628, 212 652, 86 626 C216 588, 322 528, 418 450 C496 388, 600 378, 720 380 Z" />
          <path d="M720 380 C818 398, 922 456, 1046 544 C1126 600, 1228 632, 1356 602 C1222 566, 1114 510, 1018 438 C938 380, 838 372, 720 380 Z" />
          <path d="M430 198 C452 146, 444 96, 396 54" strokeWidth="0.8" />
          <path d="M1024 218 C992 162, 1010 108, 1068 72" strokeWidth="0.8" />
          <path d="M398 566 C366 608, 358 656, 392 700" strokeWidth="0.8" />
          <path d="M1046 544 C1092 586, 1094 644, 1054 692" strokeWidth="0.8" />
        </g>
        <g stroke="#D42A35" strokeWidth="1.15" strokeLinecap="round">
          <path d="M46 392 C230 372, 410 384, 720 380 C1030 376, 1215 362, 1396 346" />
          <path d="M712 48 C726 175, 718 278, 720 380 C722 482, 708 590, 730 712" />
          <path d="M510 374 C560 326, 636 318, 720 380 C804 442, 882 430, 934 374" />
        </g>
      </svg>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: offsetX, y: offsetY, scale: scrollScale, opacity: scrollOpacity }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        animate={{ scale: [1, 1.02, 1], rotate: [-0.45, 0.45, -0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="h-full w-full"
      >
        {/* Outer chrome whip tendrils — intentionally asymmetric heights for organic balance */}
        <g stroke="#B8B9BE" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M720 380 C625 360, 535 288, 430 198 C350 130, 225 102, 72 138 C215 162, 326 216, 412 292 C486 358, 590 384, 720 380 Z"
            strokeWidth="1.05"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M720 380 C820 364, 910 302, 1024 218 C1110 156, 1235 128, 1378 164 C1240 184, 1126 232, 1034 304 C956 364, 850 388, 720 380 Z"
            strokeWidth="1.05"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M720 380 C618 404, 515 470, 398 566 C322 628, 212 652, 86 626 C216 588, 322 528, 418 450 C496 388, 600 378, 720 380 Z"
            strokeWidth="0.95"
            strokeOpacity="0.82"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M720 380 C818 398, 922 456, 1046 544 C1126 600, 1228 632, 1356 602 C1222 566, 1114 510, 1018 438 C938 380, 838 372, 720 380 Z"
            strokeWidth="0.95"
            strokeOpacity="0.82"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Secondary sharp thorn forks breaking strict symmetry */}
          <motion.path
            d="M430 198 C452 146, 444 96, 396 54 M430 198 C392 178, 356 172, 312 184"
            strokeWidth="0.85"
            strokeOpacity="0.72"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M1024 218 C992 162, 1010 108, 1068 72 M1024 218 C1070 202, 1106 206, 1148 228"
            strokeWidth="0.85"
            strokeOpacity="0.72"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.15, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M398 566 C366 608, 358 656, 392 700 M398 566 C352 544, 304 548, 260 568"
            strokeWidth="0.8"
            strokeOpacity="0.65"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.15, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M1046 544 C1092 586, 1094 644, 1054 692 M1046 544 C1098 522, 1146 528, 1188 552"
            strokeWidth="0.8"
            strokeOpacity="0.65"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.15, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>

        {/* Oxblood single-needle core filaments & off-axis cross */}
        <g stroke="#D42A35" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M46 392 C230 372, 410 384, 720 380 C1030 376, 1215 362, 1396 346"
            strokeWidth="1.2"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M712 48 C726 175, 718 278, 720 380 C722 482, 708 590, 730 712"
            strokeWidth="1.05"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M510 374 C560 326, 636 318, 720 380 C804 442, 882 430, 934 374"
            strokeWidth="1.1"
            initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            pathLength={1}
            transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Small thorn star nodes flanking the hero portrait */}
          <path d="M294 252 L298 266 L312 270 L298 274 L294 288 L290 274 L276 270 L290 266 Z" fill="#D42A35" stroke="none" opacity="0.8" />
          <path d="M1152 462 L1155 473 L1166 476 L1155 479 L1152 490 L1149 479 L1138 476 L1149 473 Z" fill="#B8B9BE" stroke="none" opacity="0.72" />
        </g>
      </motion.svg>
    </motion.div>
  );
};

interface SigilDividerFiligreeProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Horizontal organic cybersigilism thorn-branch divider that draws itself on viewport entry.
 */
export const SigilDividerFiligree: React.FC<SigilDividerFiligreeProps> = ({
  tone = 'dark',
  className = '',
}) => {
  const reduced = useReducedMotion();
  const baseStroke = tone === 'dark' ? '#B8B9BE' : '#070708';
  const accentStroke = tone === 'dark' ? '#D42A35' : '#A61720';

  if (reduced) {
    return (
      <svg
        viewBox="0 0 1200 84"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className={`pointer-events-none w-full ${className}`}
      >
        <path
          d="M12 44 C190 42, 340 24, 520 42 C572 47, 590 20, 608 10 C622 24, 628 58, 650 72 C674 52, 704 34, 760 40 C910 54, 1045 38, 1188 42"
          stroke={accentStroke}
          strokeWidth="1.2"
        />
        <path
          d="M180 42 C250 18, 322 14, 396 34 M804 42 C874 68, 956 70, 1028 46"
          stroke={baseStroke}
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1200 84"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`pointer-events-none w-full ${className}`}
    >
      <motion.path
        d="M12 44 C190 42, 340 24, 520 42 C572 47, 590 20, 608 10 C622 24, 628 58, 650 72 C674 52, 704 34, 760 40 C910 54, 1045 38, 1188 42"
        stroke={accentStroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M180 42 C250 18, 322 14, 396 34 M276 26 C302 8, 338 6, 368 18"
        stroke={baseStroke}
        strokeOpacity="0.68"
        strokeWidth="0.95"
        strokeLinecap="round"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.0, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M804 42 C874 68, 956 70, 1028 46 M894 60 C922 76, 958 78, 992 64"
        stroke={baseStroke}
        strokeOpacity="0.68"
        strokeWidth="0.95"
        strokeLinecap="round"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.0, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="608" cy="42" r="2.8" fill={accentStroke} />
    </svg>
  );
};

interface AsymmetricSigilSpineProps {
  progress: MotionValue<number>;
  className?: string;
}

/**
 * Tall single-needle organic cybersigil spine with forked asymmetric thorns tracing on scroll.
 */
export const AsymmetricSigilSpine: React.FC<AsymmetricSigilSpineProps> = ({
  progress,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const pathLength = useTransform(progress, [0.05, 0.85], [0, 1]);

  return (
    <svg
      viewBox="0 0 160 680"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M82 8 C78 120, 92 210, 76 320 C62 420, 96 520, 78 672"
        stroke="#A61720"
        strokeWidth="1.15"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M82 96 C40 132, 30 184, 78 232 C126 196, 118 140, 82 96 Z"
        stroke="#070708"
        strokeWidth="0.9"
        strokeOpacity="0.58"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M80 182 C44 166, 22 152, 10 128 M84 268 C126 250, 146 236, 154 206"
        stroke="#070708"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M74 344 C26 388, 134 422, 74 476 C32 512, 46 560, 84 596"
        stroke="#070708"
        strokeWidth="0.9"
        strokeOpacity="0.48"
        strokeLinecap="round"
        style={reduced ? undefined : { pathLength }}
      />
      <motion.path
        d="M80 462 C44 494, 48 538, 82 574 C118 538, 118 494, 80 462 Z"
        stroke="#A61720"
        strokeWidth="0.9"
        strokeOpacity="0.68"
        style={reduced ? undefined : { pathLength }}
      />
      <path d="M76 310 L79 322 L91 325 L79 328 L76 340 L73 328 L61 325 L73 322 Z" fill="#A61720" />
    </svg>
  );
};

interface BackstageSigilBridgeProps {
  className?: string;
}

/**
 * Compact barbed needle bridge between staggered Studio & VIP cards.
 */
export const BackstageSigilBridge: React.FC<BackstageSigilBridgeProps> = ({
  className = '',
}) => {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 220 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M4 26 C52 22, 82 8, 110 24 C138 40, 168 26, 216 22"
        stroke="#D42A35"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={reduced ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
        whileInView={reduced ? undefined : { strokeDashoffset: 0 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M110 6 L113 21 L128 24 L113 27 L110 42 L107 27 L92 24 L107 21 Z"
        stroke="#B8B9BE"
        strokeWidth="0.9"
        initial={reduced ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
        whileInView={reduced ? undefined : { strokeDashoffset: 0 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="110" cy="24" r="2.2" fill="#D42A35" />
    </svg>
  );
};

interface FooterSigilMarkProps {
  className?: string;
  size?: number;
}

/**
 * Intricate compact organic cybersigil seal for footer colophon & booking pass watermark.
 */
export const FooterSigilMark: React.FC<FooterSigilMarkProps> = ({
  className = '',
  size = 56,
}) => {
  const reduced = useReducedMotion();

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
        <path
          d="M36 4 C38 24, 46 32, 68 36 C46 38, 38 46, 36 68 C32 46, 24 38, 4 36 C24 32, 32 24, 36 4 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M14 16 C28 26, 44 26, 58 14 C46 28, 46 44, 58 58 C44 46, 28 46, 14 58 C26 44, 26 28, 14 16 Z"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.55"
        />
        <path
          d="M22 36 C29 22, 43 22, 50 36 C43 50, 29 50, 22 36 Z"
          stroke="#D42A35"
          strokeWidth="0.85"
        />
        <circle cx="36" cy="36" r="2.4" fill="#D42A35" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M36 4 C38 24, 46 32, 68 36 C46 38, 38 46, 36 68 C32 46, 24 38, 4 36 C24 32, 32 24, 36 4 Z"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 16 C28 26, 44 26, 58 14 C46 28, 46 44, 58 58 C44 46, 28 46, 14 58 C26 44, 26 28, 14 16 Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.55"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 0.55 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M22 36 C29 22, 43 22, 50 36 C43 50, 29 50, 22 36 Z"
        stroke="#D42A35"
        strokeWidth="0.85"
        initial={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        pathLength={1}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="36" cy="36" r="2.4" fill="#D42A35" />
    </svg>
  );
};
