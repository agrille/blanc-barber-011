import React, { useEffect, useId, useMemo, useRef } from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface SigilDividerFiligreeProps {
  tone?: 'dark' | 'light';
  className?: string;
}

interface HorizontalRibSpec {
  key: number;
  u: number;
  x: number;
  cy: number;
  baseH: number;
  baseTilt: number;
  baseStroke: number;
  baseOpacity: number;
  isRed: boolean;
  d: string;
}

function buildHorizontalRibPath(x: number, cy: number, h: number, tilt: number) {
  return `M ${(x - tilt).toFixed(1)} ${(cy - h).toFixed(1)} C ${(x + tilt * 1.4).toFixed(1)} ${(cy - h * 0.3).toFixed(1)}, ${(x - tilt * 1.4).toFixed(1)} ${(cy + h * 0.3).toFixed(1)}, ${(x + tilt).toFixed(1)} ${(cy + h).toFixed(1)}`;
}

/**
 * Interactive horizontal twisted ribbed micro-spine divider in dark gunmetal gray
 * & oxblood red. Expands and highlights individual blades beneath the cursor.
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
  const hotGradId = `rib-hot-${uid}`;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const pointerRef = useRef({
    targetU: 0.5,
    smoothU: 0.5,
    targetHover: 0,
    smoothHover: 0,
  });

  const ribs = useMemo<HorizontalRibSpec[]>(() => {
    const count = 92;
    return Array.from({ length: count }, (_, i) => {
      const u = i / (count - 1);
      const x = 18 + u * 1164;
      const twist = Math.sin(u * Math.PI * 2.25 + 0.35);
      const env = Math.pow(Math.sin(u * Math.PI), 0.52);
      const baseH = (4.5 + 19 * Math.abs(twist)) * env;
      const cy = 28 + Math.sin(u * Math.PI * 2.0 - 0.45) * 6;
      const baseTilt = twist * 6.4;

      const isMainRed = i >= 54 && i <= 68;
      const isEchoRed = i >= 21 && i <= 24;
      const isRed = isMainRed || isEchoRed;
      const peakBoost = isMainRed
        ? 1 - Math.abs(i - 61) / 9
        : isEchoRed
          ? 0.72
          : 0;
      const baseStroke = 1.65 + 1.6 * Math.abs(twist) * env + (isRed ? 0.35 * peakBoost : 0);
      const baseOpacity = isRed
        ? Math.min(1, 0.72 + 0.28 * Math.max(env, peakBoost))
        : 0.48 + 0.5 * env;

      return {
        key: i,
        u,
        x,
        cy,
        baseH,
        baseTilt,
        baseStroke,
        baseOpacity,
        isRed,
        d: buildHorizontalRibPath(x, cy, baseH, baseTilt),
      };
    });
  }, []);

  useEffect(() => {
    if (reduced) return;
    const svg = svgRef.current;
    if (!svg) return;

    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();
    const sigma = 0.075;
    const twoSig2 = 2 * sigma * sigma;

    const applyFrame = (now: number) => {
      if (!visible || !docVisible) {
        rafId = null;
        return;
      }

      const t = (now - startTime) * 0.001;
      const p = pointerRef.current;
      p.smoothU += (p.targetU - p.smoothU) * 0.18;
      p.smoothHover += (p.targetHover - p.smoothHover) * 0.12;
      if (p.smoothHover < 0.001 && p.targetHover === 0) p.smoothHover = 0;

      for (let i = 0; i < ribs.length; i++) {
        const el = pathRefs.current[i];
        if (!el) continue;
        const rib = ribs[i];

        // Subtle ambient breathing + magnetic Gaussian cursor wave
        const breath = 1 + Math.sin(rib.u * Math.PI * 2 - t * 1.1) * 0.055;
        const du = rib.u - p.smoothU;
        const prox = p.smoothHover * Math.exp(-(du * du) / twoSig2);

        // Floor lift ensures narrow pinched blades bloom cleanly beneath the cursor
        const h = rib.baseH * breath * (1 + prox * 1.05) + prox * 9.5;
        const tilt = rib.baseTilt * (1 + prox * 0.45);
        const sw = rib.baseStroke + prox * 1.3;
        const op = Math.min(1, rib.baseOpacity + prox * (1 - rib.baseOpacity));

        el.setAttribute('d', buildHorizontalRibPath(rib.x, rib.cy, h, tilt));
        el.setAttribute('stroke-width', sw.toFixed(2));
        el.setAttribute('stroke-opacity', op.toFixed(2));

        const targetStroke =
          prox > 0.2
            ? `url(#${hotGradId})`
            : `url(#${rib.isRed ? redGradId : grayGradId})`;
        if (el.getAttribute('stroke') !== targetStroke) {
          el.setAttribute('stroke', targetStroke);
        }
      }

      rafId = window.requestAnimationFrame(applyFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !visible || !docVisible) return;
      rafId = window.requestAnimationFrame(applyFrame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) startLoop();
        else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(svg);

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced, ribs, grayGradId, redGradId, hotGradId]);

  const updatePointer = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const u = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    pointerRef.current.targetU = u;
    pointerRef.current.targetHover = 1;
  };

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
        <linearGradient id={hotGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b91c26" />
          <stop offset="30%" stopColor="#ff4c57" />
          <stop offset="52%" stopColor="#ff2e3a" />
          <stop offset="78%" stopColor="#ff8890" />
          <stop offset="100%" stopColor="#a61720" />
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
        <linearGradient id={hotGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8f121a" />
          <stop offset="30%" stopColor="#e2313d" />
          <stop offset="52%" stopColor="#D42A35" />
          <stop offset="78%" stopColor="#ff4c57" />
          <stop offset="100%" stopColor="#7a0e16" />
        </linearGradient>
      </defs>
    );

  const hitPad = (
    <rect x="-12" y="-14" width="1224" height="84" fill="transparent" />
  );

  const paths = ribs.map((rib, idx) => (
    <path
      key={rib.key}
      ref={(el) => {
        pathRefs.current[idx] = el;
      }}
      d={rib.d}
      stroke={`url(#${rib.isRed ? redGradId : grayGradId})`}
      strokeWidth={rib.baseStroke.toFixed(2)}
      strokeOpacity={rib.baseOpacity.toFixed(2)}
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
      ref={svgRef}
      viewBox="0 0 1200 56"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.72 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '50% 50%' }}
      onPointerEnter={(e) => updatePointer(e.clientX)}
      onPointerMove={(e) => updatePointer(e.clientX)}
      onPointerDown={(e) => updatePointer(e.clientX)}
      onPointerLeave={() => {
        pointerRef.current.targetHover = 0;
      }}
      onPointerCancel={() => {
        pointerRef.current.targetHover = 0;
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) updatePointer(touch.clientX);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updatePointer(touch.clientX);
      }}
      onTouchEnd={() => {
        pointerRef.current.targetHover = 0;
      }}
      onTouchCancel={() => {
        pointerRef.current.targetHover = 0;
      }}
      className={`cursor-crosshair overflow-visible touch-pan-y w-full ${className}`}
    >
      {defs}
      {hitPad}
      {paths}
    </motion.svg>
  );
};

interface AsymmetricSigilSpineProps {
  progress: MotionValue<number>;
  className?: string;
}

interface VerticalRibSpec {
  key: number;
  u: number;
  y: number;
  cx: number;
  twist: number;
  baseW: number;
  baseTilt: number;
  baseStroke: number;
  baseOpacity: number;
  isRed: boolean;
  env: number;
  d: string;
  hasDot: boolean;
  dotX: number;
  dotY: number;
}

function buildVerticalRibPath(cx: number, y: number, w: number, tilt: number) {
  return `M ${(cx - w).toFixed(1)} ${(y - tilt).toFixed(1)} C ${(cx - w * 0.32).toFixed(1)} ${(y + tilt * 1.35).toFixed(1)}, ${(cx + w * 0.32).toFixed(1)} ${(y - tilt * 1.35).toFixed(1)}, ${(cx + w).toFixed(1)} ${(y + tilt).toFixed(1)}`;
}

/**
 * Interactive vertical twisted ribbed & dotted micro-spine matching the approved
 * dark gunmetal & oxblood divider language. Blades expand and highlight beneath
 * the cursor with outward-shifting dotted registration ticks.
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
  const hotGradId = `spine-hot-${uid}`;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const dotRefs = useRef<Map<number, SVGCircleElement>>(new Map());
  const pointerRef = useRef({
    targetU: 0.5,
    smoothU: 0.5,
    targetHover: 0,
    smoothHover: 0,
  });

  const pathLength = useTransform(progress, [0.05, 0.48], [0, 1]);
  const spineOpacity = useTransform(progress, [0.04, 0.36], [0.25, 1]);

  const { ribs, spineD, dots } = useMemo(() => {
    const count = 76;
    const pts: Array<{ cx: number; y: number }> = [];

    const computedRibs: VerticalRibSpec[] = Array.from({ length: count }, (_, i) => {
      const u = i / (count - 1);
      const y = 26 + u * 628;
      const cx = 48 + Math.sin(u * Math.PI * 2.1 - 0.35) * 9;
      pts.push({ cx, y });

      const twist = Math.sin(u * Math.PI * 2.3 + 0.4);
      const env = Math.pow(Math.sin(u * Math.PI), 0.58);
      const baseW = (4.5 + 23 * Math.abs(twist)) * env;
      const baseTilt = twist * 7.2;

      const isMainRed = i >= 46 && i <= 58;
      const isEchoRed = i >= 17 && i <= 20;
      const isRed = isMainRed || isEchoRed;
      const peakBoost = isMainRed
        ? 1 - Math.abs(i - 52) / 7
        : isEchoRed
          ? 0.65
          : 0;

      const baseStroke = 1.1 + 1.15 * Math.abs(twist) * env + (isRed ? 0.28 * peakBoost : 0);
      const baseOpacity = isRed
        ? Math.min(0.96, 0.62 + 0.34 * Math.max(env, peakBoost))
        : 0.38 + 0.54 * env;

      const hasDot = i > 4 && i < count - 4 && i % 4 === 0;
      const dotX = twist >= 0 ? cx + baseW + 4.5 : cx - baseW - 4.5;
      const dotY = twist >= 0 ? y + baseTilt : y - baseTilt;

      return {
        key: i,
        u,
        y,
        cx,
        twist,
        baseW,
        baseTilt,
        baseStroke,
        baseOpacity,
        isRed,
        env,
        d: buildVerticalRibPath(cx, y, baseW, baseTilt),
        hasDot,
        dotX,
        dotY,
      };
    });

    const hairlineD = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.cx.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');

    return {
      ribs: computedRibs,
      spineD: hairlineD,
      dots: computedRibs.filter((r) => r.hasDot),
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const svg = svgRef.current;
    if (!svg) return;

    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();
    const sigma = 0.085;
    const twoSig2 = 2 * sigma * sigma;

    const applyFrame = (now: number) => {
      if (!visible || !docVisible) {
        rafId = null;
        return;
      }

      const t = (now - startTime) * 0.001;
      const p = pointerRef.current;
      p.smoothU += (p.targetU - p.smoothU) * 0.18;
      p.smoothHover += (p.targetHover - p.smoothHover) * 0.12;
      if (p.smoothHover < 0.001 && p.targetHover === 0) p.smoothHover = 0;

      for (let i = 0; i < ribs.length; i++) {
        const rib = ribs[i];
        const el = pathRefs.current[i];
        if (!el) continue;

        const breath = 1 + Math.sin(rib.u * Math.PI * 2 - t * 1.1) * 0.055;
        const du = rib.u - p.smoothU;
        const prox = p.smoothHover * Math.exp(-(du * du) / twoSig2);

        const w = rib.baseW * breath * (1 + prox * 1.12) + prox * 10;
        const tilt = rib.baseTilt * (1 + prox * 0.42);
        const sw = rib.baseStroke + prox * 1.15;
        const op = Math.min(1, rib.baseOpacity + prox * (1 - rib.baseOpacity));

        el.setAttribute('d', buildVerticalRibPath(rib.cx, rib.y, w, tilt));
        el.setAttribute('stroke-width', sw.toFixed(2));
        el.setAttribute('stroke-opacity', op.toFixed(2));

        const targetStroke =
          prox > 0.2
            ? `url(#${hotGradId})`
            : `url(#${rib.isRed ? redGradId : grayGradId})`;
        if (el.getAttribute('stroke') !== targetStroke) {
          el.setAttribute('stroke', targetStroke);
        }

        if (rib.hasDot) {
          const dot = dotRefs.current.get(rib.key);
          if (dot) {
            const dx = rib.twist >= 0 ? rib.cx + w + 5.5 : rib.cx - w - 5.5;
            const dy = rib.twist >= 0 ? rib.y + tilt : rib.y - tilt;
            const dr = 1.15 + prox * 1.1;
            const dop = Math.min(1, 0.26 + rib.env * 0.44 + prox * 0.65);
            dot.setAttribute('cx', dx.toFixed(1));
            dot.setAttribute('cy', dy.toFixed(1));
            dot.setAttribute('r', dr.toFixed(2));
            dot.setAttribute('fill', prox > 0.2 || rib.isRed ? '#D42A35' : '#070708');
            dot.setAttribute('fill-opacity', dop.toFixed(2));
          }
        }
      }

      rafId = window.requestAnimationFrame(applyFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !visible || !docVisible) return;
      rafId = window.requestAnimationFrame(applyFrame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) startLoop();
        else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(svg);

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced, ribs, grayGradId, redGradId, hotGradId]);

  const updatePointer = (clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.height <= 0) return;
    const u = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    pointerRef.current.targetU = u;
    pointerRef.current.targetHover = 1;
  };

  return (
    <motion.svg
      ref={svgRef}
      viewBox="0 0 96 680"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={reduced ? undefined : { opacity: spineOpacity }}
      onPointerEnter={(e) => {
        if (!reduced) updatePointer(e.clientY);
      }}
      onPointerMove={(e) => {
        if (!reduced) updatePointer(e.clientY);
      }}
      onPointerDown={(e) => {
        if (!reduced) updatePointer(e.clientY);
      }}
      onPointerLeave={() => {
        pointerRef.current.targetHover = 0;
      }}
      onPointerCancel={() => {
        pointerRef.current.targetHover = 0;
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (!reduced && touch) updatePointer(touch.clientY);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (!reduced && touch) updatePointer(touch.clientY);
      }}
      onTouchEnd={() => {
        pointerRef.current.targetHover = 0;
      }}
      onTouchCancel={() => {
        pointerRef.current.targetHover = 0;
      }}
      className={`${reduced ? 'pointer-events-none' : 'cursor-crosshair overflow-visible'} ${className}`}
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
        <linearGradient id={hotGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8f121a" />
          <stop offset="28%" stopColor="#e2313d" />
          <stop offset="52%" stopColor="#D42A35" />
          <stop offset="78%" stopColor="#ff4c57" />
          <stop offset="100%" stopColor="#7a0e16" />
        </linearGradient>
      </defs>

      {/* Transparent hit pad so cursor engages smoothly along full height */}
      <rect x="-18" y="0" width="132" height="680" fill="transparent" />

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
      {ribs.map((rib, idx) => (
        <path
          key={rib.key}
          ref={(el) => {
            pathRefs.current[idx] = el;
          }}
          d={rib.d}
          stroke={`url(#${rib.isRed ? redGradId : grayGradId})`}
          strokeWidth={rib.baseStroke.toFixed(2)}
          strokeOpacity={rib.baseOpacity.toFixed(2)}
          strokeLinecap="round"
        />
      ))}

      {/* Subtle dotted registration ticks expanding outward under cursor */}
      {dots.map((dot) => (
        <circle
          key={`dot-${dot.key}`}
          ref={(el) => {
            if (el) dotRefs.current.set(dot.key, el);
            else dotRefs.current.delete(dot.key);
          }}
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
