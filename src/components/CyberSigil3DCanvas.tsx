import React, { useEffect, useRef } from 'react';
import { useReducedMotion, type MotionValue } from 'framer-motion';

interface CyberSigil3DCanvasProps {
  variant?: 'hero' | 'section';
  progress?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface SigilStrand {
  pts: Vec3[];
  maxWidth: number;
  color: 'chrome' | 'oxblood' | 'ash';
  baseAlpha: number;
}

/**
 * Pure-math 3D parametric cybersigilism ribbon renderer (zero Three.js bundle cost).
 * Builds coupled harmonic/torus-inspired tapered thorn strands with real perspective
 * projection, Z-depth cueing, subtle orbital + pointer + scroll rotation, auto-pause
 * when offscreen/hidden, and a static frame under prefers-reduced-motion.
 */
function buildSigilStrands(variant: 'hero' | 'section'): SigilStrand[] {
  const strands: SigilStrand[] = [];
  const sampleCount = variant === 'hero' ? 68 : 54;
  const scaleX = variant === 'hero' ? 1.0 : 0.72;
  const scaleY = variant === 'hero' ? 1.0 : 0.85;

  const addStrand = (
    maxWidth: number,
    color: 'chrome' | 'oxblood' | 'ash',
    baseAlpha: number,
    fn: (t: number) => Vec3
  ) => {
    const pts: Vec3[] = [];
    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount;
      const p = fn(t);
      pts.push({ x: p.x * scaleX, y: p.y * scaleY, z: p.z });
    }
    strands.push({ pts, maxWidth, color, baseAlpha });
  };

  // 1-2: Wide asymmetric sweeping winged Lissajous ribbons (chrome)
  addStrand(6.4, 'chrome', 0.58, (t) => {
    const u = (t - 0.5) * 2; // -1..1
    return {
      x: u * 610,
      y: Math.sin(u * 2.15 + 0.25) * 195 + Math.cos(u * 4.3) * 42,
      z: Math.sin(u * 2.8) * 145 + Math.cos(u * 1.4) * 35,
    };
  });

  addStrand(5.6, 'chrome', 0.5, (t) => {
    const u = (t - 0.5) * 2;
    return {
      x: u * 595,
      y: -Math.sin(u * 1.9 - 0.32) * 210 + Math.sin(u * 3.8) * 36,
      z: -Math.cos(u * 2.6 + 0.4) * 155,
    };
  });

  // 3-4: Sharp oxblood crossing orbital thorn-needles
  addStrand(4.2, 'oxblood', 0.88, (t) => {
    const u = (t - 0.5) * 2;
    return {
      x: u * 660,
      y: Math.sin(u * 1.65 - 0.5) * 78 + Math.sin(u * 5.2) * 18,
      z: Math.cos(u * 3.1) * 115,
    };
  });

  addStrand(3.4, 'oxblood', 0.78, (t) => {
    const u = (t - 0.5) * 2;
    return {
      x: Math.sin(u * 2.3 + 0.4) * 110 + Math.cos(u * 4.5) * 26,
      y: u * 315,
      z: Math.sin(u * 3.0) * 135,
    };
  });

  // 5-6: Coupled trefoil-like asymmetric intertwined cybersigil loops (3D knot feel)
  addStrand(4.8, 'chrome', 0.48, (t) => {
    const a = t * Math.PI * 2;
    return {
      x: (Math.sin(a) + 1.45 * Math.sin(2 * a)) * 118 - 16,
      y: (Math.cos(a) - 1.35 * Math.cos(2 * a)) * 84 + 10,
      z: Math.sin(3 * a) * 138,
    };
  });

  addStrand(2.8, 'oxblood', 0.72, (t) => {
    const a = t * Math.PI * 2 + 0.65;
    return {
      x: (Math.sin(a) + 1.25 * Math.sin(2 * a)) * 145 + 24,
      y: (Math.cos(a) - 1.15 * Math.cos(2 * a)) * 96 - 14,
      z: -Math.cos(3 * a) * 142,
    };
  });

  // 7-10: Forked organic curved spurs breaking symmetry outward
  addStrand(3.2, 'ash', 0.58, (t) => {
    const angle = 0.25 + t * 2.35;
    return {
      x: -140 - Math.cos(angle * 0.85) * (120 + t * 340),
      y: -60 - Math.sin(angle * 1.15) * (90 + t * 210),
      z: Math.sin(t * Math.PI * 2) * 120,
    };
  });

  addStrand(3.0, 'ash', 0.55, (t) => {
    const angle = 0.5 + t * 2.25;
    return {
      x: 130 + Math.cos(angle * 0.88) * (110 + t * 360),
      y: -40 - Math.sin(angle * 1.2) * (100 + t * 195),
      z: -Math.sin(t * Math.PI * 2 + 0.5) * 125,
    };
  });

  addStrand(2.6, 'chrome', 0.44, (t) => {
    const angle = 0.3 + t * 2.4;
    return {
      x: -110 - Math.cos(angle * 0.78) * (135 + t * 320),
      y: 70 + Math.sin(angle * 1.1) * (85 + t * 205),
      z: Math.cos(t * Math.PI * 2) * 130,
    };
  });

  addStrand(2.6, 'ash', 0.52, (t) => {
    const angle = 0.2 + t * 2.5;
    return {
      x: 115 + Math.cos(angle * 0.82) * (125 + t * 335),
      y: 80 + Math.sin(angle * 1.05) * (92 + t * 190),
      z: Math.sin(t * Math.PI * 2 + 1.1) * 115,
    };
  });

  // 11-12: Fine barbed orbital rings tilted in 3D space
  addStrand(1.9, 'chrome', 0.38, (t) => {
    const a = t * Math.PI * 2;
    return {
      x: Math.cos(a) * 345,
      y: Math.sin(a) * 132 + Math.cos(a * 2) * 28,
      z: Math.sin(a) * 165,
    };
  });

  addStrand(1.7, 'oxblood', 0.54, (t) => {
    const a = t * Math.PI * 2;
    return {
      x: Math.cos(a) * 270 - Math.sin(a * 2) * 24,
      y: Math.sin(a) * 215,
      z: Math.cos(a) * 160,
    };
  });

  return strands;
}

function projectPoint(
  p: Vec3,
  rx: number,
  ry: number,
  rz: number,
  cx: number,
  cy: number,
  fitScale: number,
  focal: number
) {
  // Rotate around Y
  const cy1 = Math.cos(ry);
  const sy1 = Math.sin(ry);
  const x1 = p.x * cy1 + p.z * sy1;
  const z1 = -p.x * sy1 + p.z * cy1;

  // Rotate around X
  const cx1 = Math.cos(rx);
  const sx1 = Math.sin(rx);
  const y2 = p.y * cx1 - z1 * sx1;
  const z2 = p.y * sx1 + z1 * cx1;

  // Rotate around Z
  const cz1 = Math.cos(rz);
  const sz1 = Math.sin(rz);
  const x3 = x1 * cz1 - y2 * sz1;
  const y3 = x1 * sz1 + y2 * cz1;

  const persp = focal / Math.max(180, focal + z2);
  return {
    sx: cx + x3 * persp * fitScale,
    sy: cy + y3 * persp * fitScale,
    z: z2,
    persp,
  };
}

export const CyberSigil3DCanvas: React.FC<CyberSigil3DCanvasProps> = ({
  variant = 'hero',
  progress,
  mouseX,
  mouseY,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const strands = buildSigilStrands(variant);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      // Subtle 3D orbital drift + pointer pitch/yaw + scroll twist
      const ry = Math.sin(elapsedSec * 0.28) * 0.28 + mx * 0.26 + scrollVal * 0.95;
      const rx = Math.cos(elapsedSec * 0.22) * 0.16 - my * 0.2 + scrollVal * 0.38;
      const rz = Math.sin(elapsedSec * 0.15) * 0.08 + scrollVal * 0.22;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const fitScale =
        variant === 'hero'
          ? Math.max(0.58, Math.min(1.22, Math.min(width / 1080, height / 620) * 1.18))
          : Math.max(0.52, Math.min(0.95, width / 560));
      const focal = 680;

      // Build projected ribbons and sort back-to-front by average Z
      const projectedStrands = strands
        .map((strand) => {
          let zSum = 0;
          const proj = strand.pts.map((p) => {
            const pr = projectPoint(p, rx, ry, rz, cx, cy, fitScale, focal);
            zSum += pr.z;
            return pr;
          });
          return {
            strand,
            proj,
            avgZ: zSum / proj.length,
          };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const { strand, proj } of projectedStrands) {
        const n = proj.length - 1;
        const leftEdge: Array<{ x: number; y: number }> = [];
        const rightEdge: Array<{ x: number; y: number }> = [];
        let avgPersp = 0;

        for (let i = 0; i <= n; i++) {
          const prev = proj[Math.max(0, i - 1)];
          const curr = proj[i];
          const next = proj[Math.min(n, i + 1)];
          const dx = next.sx - prev.sx;
          const dy = next.sy - prev.sy;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;

          const t = i / n;
          // Sharp needle taper: 0 at tips, calligraphic swell organically in middle
          const taper = Math.pow(Math.sin(Math.PI * t), 1.55);
          const halfW = strand.maxWidth * taper * curr.persp * fitScale;
          avgPersp += curr.persp;

          leftEdge.push({ x: curr.sx + nx * halfW, y: curr.sy + ny * halfW });
          rightEdge.push({ x: curr.sx - nx * halfW, y: curr.sy - ny * halfW });
        }

        avgPersp /= proj.length;
        const depthFactor = Math.max(0.28, Math.min(1, (avgPersp - 0.68) * 2.1));
        const alpha = strand.baseAlpha * depthFactor;

        if (strand.color === 'oxblood') {
          ctx.fillStyle = `rgba(212, 42, 53, ${alpha.toFixed(3)})`;
          ctx.strokeStyle = `rgba(212, 42, 53, ${(alpha * 0.45).toFixed(3)})`;
        } else if (strand.color === 'chrome') {
          ctx.fillStyle = `rgba(212, 214, 220, ${alpha.toFixed(3)})`;
          ctx.strokeStyle = `rgba(242, 240, 235, ${(alpha * 0.35).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(148, 150, 158, ${alpha.toFixed(3)})`;
          ctx.strokeStyle = `rgba(184, 185, 190, ${(alpha * 0.3).toFixed(3)})`;
        }

        // Draw filled calligraphic tapered ribbon
        ctx.beginPath();
        ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
        for (let i = 1; i <= n; i++) {
          ctx.lineTo(leftEdge[i].x, leftEdge[i].y);
        }
        for (let i = n; i >= 0; i--) {
          ctx.lineTo(rightEdge[i].x, rightEdge[i].y);
        }
        ctx.closePath();
        ctx.fill();

        // Crisp hairline edge highlight for subtle metallic 3D feel
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (!visible || !docVisible) {
        rafId = null;
        return;
      }
      drawFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced || rafId !== null || !visible || !docVisible) return;
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(0.9);

    const onResize = () => {
      resize();
      if (reduced) drawFrame(0.9);
    };
    window.addEventListener('resize', onResize, { passive: true });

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
    observer.observe(canvas);

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    if (!reduced) startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [variant, progress, mouseX, mouseY, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
};
