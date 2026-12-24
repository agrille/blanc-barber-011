import React from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface HeroSigilCrownProps {
  progress: MotionValue<number>;
  offsetX?: MotionValue<number>;
  offsetY?: MotionValue<number>;
}

/**
 * Calligraphic variable-width cybersigilism thorns & needles behind the hero.
 * Combines filled liquid-sharp spines with ultra-fine hairline tendrils.
 */
export const HeroSigilCrown: React.FC<HeroSigilCrownProps> = ({
  progress,
  offsetX,
  offsetY,
}) => {
  const reduced = useReducedMotion();
  const scrollOpacity = useTransform(progress, [0, 0.45, 0.95], [0.88, 1, 0.3]);
  const scrollScale = useTransform(progress, [0, 0.9], [1, 1.14]);

  const svgMarkup = (animated: boolean) => (
    <svg
      viewBox="0 0 1440 760"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      {/* Razor-thin calligraphic chrome spines — tapered needle silhouette */}
      <g fill="#C9CBD1" fillOpacity="0.48">
        <path d="M720 380 C622 356, 520 282, 412 192 C336 128, 222 104, 56 138 C220 112, 332 138, 408 202 C516 292, 620 364, 720 380 Z" />
        <path d="M720 380 C826 358, 932 288, 1044 202 C1126 140, 1240 114, 1398 156 C1242 122, 1128 150, 1046 212 C934 298, 828 366, 720 380 Z" />
        <path d="M720 380 C618 408, 508 480, 392 574 C312 638, 200 660, 68 624 C202 652, 314 628, 396 564 C512 472, 620 400, 720 380 Z" />
        <path d="M720 380 C820 400, 926 462, 1052 548 C1138 606, 1246 632, 1378 596 C1244 624, 1136 598, 1048 538 C924 452, 818 394, 720 380 Z" />
        {/* Sharp slender thorn spurs */}
        <path d="M412 192 C432 142, 422 92, 378 52 C416 96, 422 144, 404 190 Z" />
        <path d="M1044 202 C1020 152, 1038 98, 1094 58 C1044 102, 1028 154, 1052 200 Z" />
        <path d="M392 574 C360 618, 356 666, 386 710 C364 664, 368 618, 398 572 Z" />
        <path d="M1052 548 C1094 590, 1098 648, 1058 698 C1090 648, 1086 594, 1046 548 Z" />
      </g>

      {/* Filled oxblood central needle blade & asymmetric crown accent */}
      <g fill="#D42A35" fillOpacity="0.72">
        <path d="M38 394 C216 376, 428 378, 720 380 C432 384, 218 392, 38 394 Z" />
        <path d="M1404 344 C1216 364, 1012 374, 720 380 C1014 379, 1218 374, 1404 344 Z" />
        <path d="M710 38 C719 164, 720 272, 720 380 C724 272, 725 164, 710 38 Z" />
        <path d="M732 724 C724 596, 720 488, 720 380 C716 488, 718 596, 732 724 Z" />
        {/* Sharp 4-point thorn star node */}
        <path d="M278 242 C281 262, 286 267, 306 270 C286 273, 281 278, 278 298 C275 278, 270 273, 250 270 C270 267, 275 262, 278 242 Z" />
      </g>
      <path
        d="M1168 450 C1170 465, 1174 469, 1189 471 C1174 473, 1170 477, 1168 492 C1166 477, 1162 473, 1147 471 C1162 469, 1166 465, 1168 450 Z"
        fill="#C9CBD1"
        fillOpacity="0.68"
      />

      {/* Ultra-fine 0.75px whip tendrils drawing in on mount */}
      <g strokeLinecap="round" fill="none">
        {animated ? (
          <>
            <motion.path
              d="M720 380 C596 346, 488 260, 358 148 C306 104, 240 82, 168 88"
              stroke="#C9CBD1"
              strokeOpacity="0.68"
              strokeWidth="0.75"
              initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              pathLength={1}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M720 380 C848 352, 956 268, 1094 166 C1150 124, 1222 104, 1296 112"
              stroke="#C9CBD1"
              strokeOpacity="0.68"
              strokeWidth="0.75"
              initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              pathLength={1}
              transition={{ duration: 1.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M492 380 C548 320, 634 308, 720 380 C806 452, 892 436, 948 374"
              stroke="#D42A35"
              strokeOpacity="0.82"
              strokeWidth="0.9"
              initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              pathLength={1}
              transition={{ duration: 1.25, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        ) : (
          <>
            <path
              d="M720 380 C596 346, 488 260, 358 148 C306 104, 240 82, 168 88"
              stroke="#C9CBD1"
              strokeOpacity="0.6"
              strokeWidth="0.75"
            />
            <path
              d="M720 380 C848 352, 956 268, 1094 166 C1150 124, 1222 104, 1296 112"
              stroke="#C9CBD1"
              strokeOpacity="0.6"
              strokeWidth="0.75"
            />
            <path
              d="M492 380 C548 320, 634 308, 720 380 C806 452, 892 436, 948 374"
              stroke="#D42A35"
              strokeOpacity="0.78"
              strokeWidth="0.9"
            />
          </>
        )}
      </g>
    </svg>
  );

  if (reduced) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-70">
        {svgMarkup(false)}
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: offsetX, y: offsetY, scale: scrollScale, opacity: scrollOpacity }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: [1, 1.02, 1], rotate: [-0.4, 0.4, -0.4] }}
        transition={{
          opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="h-full w-full"
      >
        {svgMarkup(true)}
      </motion.div>
    </motion.div>
  );
};

interface SigilDividerFiligreeProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Horizontal calligraphic cybersigilism thorn branch drawing in on scroll.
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
        viewBox="0 0 1200 84"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className={`pointer-events-none w-full ${className}`}
      >
        <path
          d="M12 42 C210 38, 420 34, 608 42 C420 44, 210 46, 12 42 Z"
          fill={accentColor}
          fillOpacity="0.82"
        />
        <path
          d="M1188 42 C990 46, 780 50, 608 42 C780 40, 990 38, 1188 42 Z"
          fill={accentColor}
          fillOpacity="0.82"
        />
        <path
          d="M608 8 C612 28, 616 36, 638 42 C616 48, 612 56, 608 76 C604 56, 600 48, 578 42 C600 36, 604 28, 608 8 Z"
          fill={baseColor}
          fillOpacity="0.72"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 1200 84"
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
      {/* Variable-width horizontal needle blades */}
      <path
        d="M12 42 C210 35, 420 34, 608 42 C420 44, 210 46, 12 42 Z"
        fill={accentColor}
        fillOpacity="0.86"
      />
      <path
        d="M1188 42 C990 49, 780 50, 608 42 C780 40, 990 38, 1188 42 Z"
        fill={accentColor}
        fillOpacity="0.86"
      />
      {/* Asymmetric thorn flares */}
      <path
        d="M196 40 C268 14, 344 12, 412 32 C348 22, 274 24, 196 40 Z"
        fill={baseColor}
        fillOpacity="0.58"
      />
      <path
        d="M1004 44 C932 70, 856 72, 788 52 C852 62, 926 60, 1004 44 Z"
        fill={baseColor}
        fillOpacity="0.58"
      />
      <path
        d="M608 6 C612 28, 616 36, 646 42 C616 48, 612 56, 608 78 C604 56, 600 48, 570 42 C600 36, 604 28, 608 6 Z"
        fill={baseColor}
        fillOpacity="0.78"
      />
      <circle cx="608" cy="42" r="2.6" fill={accentColor} />
    </motion.svg>
  );
};

interface AsymmetricSigilSpineProps {
  progress: MotionValue<number>;
  className?: string;
}

/**
 * Tall calligraphic organic cybersigil spine with forked variable-width thorns.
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
      {/* Variable-width central blade */}
      <path
        d="M82 6 C76 140, 88 225, 76 325 C64 425, 92 520, 78 674 C82 522, 72 426, 80 325 C92 225, 86 140, 82 6 Z"
        fill="#A61720"
        fillOpacity="0.78"
      />
      {/* Asymmetric calligraphic wing thorns */}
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
        d="M76 306 C78 318, 81 322, 94 325 C81 328, 78 332, 76 344 C74 332, 71 328, 58 325 C71 322, 74 318, 76 306 Z"
        fill="#A61720"
      />
    </motion.svg>
  );
};

interface BackstageSigilBridgeProps {
  className?: string;
}

/**
 * Compact calligraphic needle bridge between staggered Studio & VIP cards.
 */
export const BackstageSigilBridge: React.FC<BackstageSigilBridgeProps> = ({
  className = '',
}) => {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 220 48"
      fill="none"
      aria-hidden="true"
      initial={reduced ? undefined : { opacity: 0, scaleX: 0.4 }}
      whileInView={reduced ? undefined : { opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '50% 50%' }}
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M4 24 C46 18, 84 18, 110 24 C84 26, 46 28, 4 24 Z"
        fill="#D42A35"
      />
      <path
        d="M216 24 C174 30, 136 30, 110 24 C136 22, 174 20, 216 24 Z"
        fill="#D42A35"
      />
      <path
        d="M110 4 C113 17, 117 21, 134 24 C117 27, 113 31, 110 44 C107 31, 103 27, 86 24 C103 21, 107 17, 110 4 Z"
        fill="#C9CBD1"
      />
      <circle cx="110" cy="24" r="2" fill="#D42A35" />
    </motion.svg>
  );
};

interface FooterSigilMarkProps {
  className?: string;
  size?: number;
}

/**
 * Calligraphic 4-point asymmetric cybersigil seal for footer colophon & pass watermark.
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
          d="M36 2 C39 22, 46 31, 70 36 C46 39, 39 48, 36 70 C33 48, 26 39, 2 36 C26 31, 33 22, 36 2 Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <path
          d="M14 14 C28 24, 44 24, 58 14 C48 28, 48 44, 58 58 C44 48, 28 48, 14 58 C24 44, 24 28, 14 14 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <circle cx="36" cy="36" r="3" fill="#D42A35" />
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
      initial={{ opacity: 0, rotate: -18, scale: 0.82 }}
      whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <path
        d="M36 2 C39 22, 46 31, 70 36 C46 39, 39 48, 36 70 C33 48, 26 39, 2 36 C26 31, 33 22, 36 2 Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M14 14 C28 24, 44 24, 58 14 C48 28, 48 44, 58 58 C44 48, 28 48, 14 58 C24 44, 24 28, 14 14 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <circle cx="36" cy="36" r="3" fill="#D42A35" />
    </motion.svg>
  );
};
