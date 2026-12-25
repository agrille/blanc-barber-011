import React, { useEffect, useRef } from 'react';
import { useReducedMotion, type MotionValue } from 'framer-motion';

interface CyberSigil3DCanvasProps {
  variant?: 'hero' | 'section';
  progress?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  className?: string;
}

type V3 = [number, number, number];

const v3 = {
  sub: (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  scale: (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a: V3, b: V3): V3 => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ],
  norm: (a: V3): V3 => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  },
};

function rotAxis(v: V3, k: V3, th: number): V3 {
  const c = Math.cos(th);
  const s = Math.sin(th);
  const kdv = v3.dot(k, v);
  const kxv = v3.cross(k, v);
  return [
    v[0] * c + kxv[0] * s + k[0] * kdv * (1 - c),
    v[1] * c + kxv[1] * s + k[1] * kdv * (1 - c),
    v[2] * c + kxv[2] * s + k[2] * kdv * (1 - c),
  ];
}

function evalCubic(p0: V3, p1: V3, p2: V3, p3: V3, t: number): V3 {
  const u = 1 - t;
  const u2 = u * u;
  const u3 = u2 * u;
  const t2 = t * t;
  const t3 = t2 * t;
  return [
    u3 * p0[0] + 3 * u2 * t * p1[0] + 3 * u * t2 * p2[0] + t3 * p3[0],
    u3 * p0[1] + 3 * u2 * t * p1[1] + 3 * u * t2 * p2[1] + t3 * p3[1],
    u3 * p0[2] + 3 * u2 * t * p1[2] + 3 * u * t2 * p2[2] + t3 * p3[2],
  ];
}

// Deterministic fast PRNG for reproducible signal seeds & outer drift dots
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface PointBuffers {
  positions: number[];
  mats: number[]; // 0.0 = gunmetal/ash lattice, 1.0 = Blackwall crimson
  seeds: number[];
  edges: number[]; // 1.0 on silhouette edges & central ridge, lower inside
  count: number;
}

interface StrandPointSpec {
  p: [V3, V3, V3, V3];
  uCount: number;
  vCount: number;
  halfWidthMax: number;
  archDepthMax: number;
  twistFn: (u: number) => number;
  mat: number;
  taperPow?: number;
  uPow?: number;
}

function appendPointStrand(buf: PointBuffers, spec: StrandPointSpec, rng: () => number) {
  const { p, uCount, vCount, halfWidthMax, archDepthMax, twistFn, mat } = spec;
  const taperPow = spec.taperPow ?? 0.9;
  const uPow = spec.uPow ?? 0.72;
  const eps = 0.0025;

  const centers: V3[] = [];
  const tangents: V3[] = [];

  for (let i = 0; i < uCount; i++) {
    const u = uCount > 1 ? i / (uCount - 1) : 0;
    centers.push(evalCubic(p[0], p[1], p[2], p[3], u));
    const pNext = evalCubic(p[0], p[1], p[2], p[3], Math.min(1, u + eps));
    const pPrev = evalCubic(p[0], p[1], p[2], p[3], Math.max(0, u - eps));
    tangents.push(v3.norm(v3.sub(pNext, pPrev)));
  }

  // Bishop parallel-transport framing so dot rows twist smoothly with zero gimbal flips
  const frameN: V3[] = [];
  const refUp: V3 = Math.abs(tangents[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const n0 = v3.norm(v3.sub(refUp, v3.scale(tangents[0], v3.dot(refUp, tangents[0]))));
  frameN.push(n0);

  for (let i = 1; i < uCount; i++) {
    const prevN = frameN[i - 1];
    const t = tangents[i];
    frameN.push(v3.norm(v3.sub(prevN, v3.scale(t, v3.dot(prevN, t)))));
  }

  for (let i = 0; i < uCount; i++) {
    const u = uCount > 1 ? i / (uCount - 1) : 0;
    const c = centers[i];
    const T = tangents[i];
    const N = rotAxis(frameN[i], T, twistFn(u));
    const B = v3.norm(v3.cross(T, N));

    const env = Math.pow(Math.max(0, Math.sin(Math.pow(u, uPow) * Math.PI)), taperPow);
    const halfW = halfWidthMax * env;
    const archD = archDepthMax * env;

    for (let j = 0; j < vCount; j++) {
      const v = vCount > 1 ? (j / (vCount - 1)) * 2 - 1 : 0;
      const offset = v3.add(
        v3.scale(N, v * halfW),
        v3.scale(B, Math.cos(v * Math.PI * 0.5) * archD)
      );
      const pt = v3.add(c, offset);

      // Highlight outer silhouette edges & center spine ridge for razor holographic legibility
      const edgeWeight = Math.max(Math.abs(v), 1 - Math.abs(v) * 2.2 > 0 ? 0.85 : 0.25);

      buf.positions.push(pt[0], pt[1], pt[2]);
      buf.mats.push(mat);
      buf.seeds.push(rng());
      buf.edges.push(edgeWeight * (0.45 + 0.55 * env));
      buf.count++;
    }
  }
}

/**
 * Constructs the original v5 radial cybersigilism silhouette (4 sweeping wings,
 * 4 barbed spurs, central oxblood cross-needles & S-tendril — zero 4-point Gemini stars)
 * as a structured Cyberpunk 2077 Blackwall 3D dot-matrix cloud.
 */
function buildBlackwallV5Cloud(variant: 'hero' | 'section'): PointBuffers {
  const rng = createRng(variant === 'hero' ? 2077011 : 2077050);
  const buf: PointBuffers = { positions: [], mats: [], seeds: [], edges: [], count: 0 };
  const s = variant === 'hero' ? 1.0 : 0.82;

  const wingU = variant === 'hero' ? 74 : 52;
  const wingV = variant === 'hero' ? 11 : 8;

  // 4 Sweeping radial dark-gunmetal/ash lattice wings (mapped directly from v5 HeroSigilCrown)
  const wings: Array<{ p: [V3, V3, V3, V3]; twistSign: number }> = [
    // Upper-left
    {
      p: [
        [0, 0, 0],
        [-0.44 * s, 0.11 * s, 0.24 * s],
        [-1.37 * s, 0.84 * s, 0.62 * s],
        [-2.96 * s, 1.08 * s, 0.18 * s],
      ],
      twistSign: 1,
    },
    // Upper-right
    {
      p: [
        [0, 0, 0],
        [0.47 * s, 0.1 * s, -0.22 * s],
        [1.44 * s, 0.79 * s, -0.58 * s],
        [3.02 * s, 1.0 * s, -0.15 * s],
      ],
      twistSign: -1,
    },
    // Lower-left
    {
      p: [
        [0, 0, 0],
        [-0.45 * s, -0.12 * s, -0.2 * s],
        [-1.46 * s, -0.86 * s, -0.54 * s],
        [-2.92 * s, -1.08 * s, -0.12 * s],
      ],
      twistSign: -1,
    },
    // Lower-right
    {
      p: [
        [0, 0, 0],
        [0.44 * s, -0.09 * s, 0.22 * s],
        [1.48 * s, -0.75 * s, 0.56 * s],
        [2.94 * s, -0.96 * s, 0.16 * s],
      ],
      twistSign: 1,
    },
  ];

  for (const w of wings) {
    appendPointStrand(
      buf,
      {
        p: w.p,
        uCount: wingU,
        vCount: wingV,
        halfWidthMax: 0.31 * s,
        archDepthMax: 0.16 * s,
        twistFn: (u) => u * 1.15 * w.twistSign + Math.sin(u * Math.PI * 2) * 0.22,
        mat: 0.0,
        taperPow: 0.9,
        uPow: 0.72,
      },
      rng
    );
  }

  // 4 Sharp barbed spurs branching off the wing elbows (exact v5 layout)
  const spurs: Array<{ p: [V3, V3, V3, V3]; twistSign: number }> = [
    {
      p: [
        [-1.37 * s, 0.84 * s, 0.62 * s],
        [-1.28 * s, 1.06 * s, 0.44 * s],
        [-1.32 * s, 1.28 * s, 0.18 * s],
        [-1.52 * s, 1.46 * s, -0.06 * s],
      ],
      twistSign: 1,
    },
    {
      p: [
        [1.44 * s, 0.79 * s, -0.58 * s],
        [1.34 * s, 1.02 * s, -0.4 * s],
        [1.42 * s, 1.25 * s, -0.15 * s],
        [1.66 * s, 1.43 * s, 0.08 * s],
      ],
      twistSign: -1,
    },
    {
      p: [
        [-1.46 * s, -0.86 * s, -0.54 * s],
        [-1.6 * s, -1.06 * s, -0.36 * s],
        [-1.62 * s, -1.27 * s, -0.12 * s],
        [-1.48 * s, -1.47 * s, 0.1 * s],
      ],
      twistSign: -1,
    },
    {
      p: [
        [1.48 * s, -0.75 * s, 0.56 * s],
        [1.66 * s, -0.94 * s, 0.36 * s],
        [1.68 * s, -1.19 * s, 0.14 * s],
        [1.5 * s, -1.41 * s, -0.08 * s],
      ],
      twistSign: 1,
    },
  ];

  for (const sp of spurs) {
    appendPointStrand(
      buf,
      {
        p: sp.p,
        uCount: variant === 'hero' ? 26 : 20,
        vCount: 5,
        halfWidthMax: 0.14 * s,
        archDepthMax: 0.08 * s,
        twistFn: (u) => u * 0.9 * sp.twistSign,
        mat: 0.0,
        taperPow: 0.85,
        uPow: 0.68,
      },
      rng
    );
  }

  // Central horizontal Blackwall crimson needle stream (aMat = 1.0)
  appendPointStrand(
    buf,
    {
      p: [
        [-3.04 * s, -0.06 * s, -0.18 * s],
        [-1.2 * s, 0.02 * s, 0.28 * s],
        [1.2 * s, 0.02 * s, -0.28 * s],
        [3.04 * s, 0.16 * s, 0.18 * s],
      ],
      uCount: variant === 'hero' ? 86 : 62,
      vCount: 5,
      halfWidthMax: 0.13 * s,
      archDepthMax: 0.07 * s,
      twistFn: (u) => u * Math.PI * 1.15,
      mat: 1.0,
      taperPow: 0.88,
      uPow: 0.85,
    },
    rng
  );

  // Central vertical Blackwall crimson spine (aMat = 1.0)
  appendPointStrand(
    buf,
    {
      p: [
        [-0.04 * s, 1.52 * s, -0.22 * s],
        [0.02 * s, 0.52 * s, 0.24 * s],
        [-0.02 * s, -0.52 * s, -0.24 * s],
        [0.05 * s, -1.53 * s, 0.2 * s],
      ],
      uCount: variant === 'hero' ? 54 : 38,
      vCount: 4,
      halfWidthMax: 0.095 * s,
      archDepthMax: 0.05 * s,
      twistFn: (u) => -u * Math.PI * 0.9,
      mat: 1.0,
      taperPow: 0.85,
      uPow: 0.85,
    },
    rng
  );

  // Inner S-tendril hugging behind the portrait (aMat = 1.0)
  appendPointStrand(
    buf,
    {
      p: [
        [-1.02 * s, 0, -0.1 * s],
        [-0.52 * s, 0.36 * s, 0.42 * s],
        [0.52 * s, -0.36 * s, -0.42 * s],
        [1.02 * s, 0.03 * s, 0.1 * s],
      ],
      uCount: variant === 'hero' ? 58 : 42,
      vCount: 5,
      halfWidthMax: 0.1 * s,
      archDepthMax: 0.06 * s,
      twistFn: (u) => u * Math.PI,
      mat: 1.0,
      taperPow: 0.8,
      uPow: 0.82,
    },
    rng
  );

  // Sparse Blackwall signal-drift micro-dots floating softly off outer wing contours
  const driftCount = variant === 'hero' ? 160 : 90;
  for (let i = 0; i < driftCount; i++) {
    const w = wings[i % 4];
    const u = 0.28 + rng() * 0.72;
    const base = evalCubic(w.p[0], w.p[1], w.p[2], w.p[3], u);
    buf.positions.push(
      base[0] + (rng() - 0.5) * 0.85 * s,
      base[1] + (rng() - 0.5) * 0.62 * s,
      base[2] + (rng() - 0.5) * 0.65 * s
    );
    buf.mats.push(rng() < 0.36 ? 1.0 : 0.0);
    buf.seeds.push(rng());
    buf.edges.push(0.22 + rng() * 0.35);
    buf.count++;
  }

  return buf;
}

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4Model(rx: number, ry: number, rz: number, tz: number, scale: number) {
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);

  const m00 = (cy * cz + sy * sx * sz) * scale;
  const m01 = (-cy * sz + sy * sx * cz) * scale;
  const m02 = sy * cx * scale;
  const m10 = cx * sz * scale;
  const m11 = cx * cz * scale;
  const m12 = -sx * scale;
  const m20 = (-sy * cz + cy * sx * sz) * scale;
  const m21 = (sy * sz + cy * sx * cz) * scale;
  const m22 = cy * cx * scale;

  return new Float32Array([
    m00, m10, m20, 0,
    m01, m11, m21, 0,
    m02, m12, m22, 0,
    0, 0, tz, 1,
  ]);
}

const VERT_SRC = `
  attribute vec3 aPos;
  attribute float aMat;
  attribute float aSeed;
  attribute float aEdge;

  uniform mat4 uProj;
  uniform mat4 uModel;
  uniform float uTime;
  uniform float uDpr;

  varying float vMat;
  varying float vDepth;
  varying float vPulse;
  varying float vGlitch;
  varying float vEdge;
  varying float vSeed;

  void main() {
    vec3 pos = aPos;

    // Restrained Cyberpunk Blackwall horizontal micro-glitch on ~2.5% of dots intermittently
    float slot = floor(uTime * 3.8 + aSeed * 19.0);
    float burst = step(0.974, fract(sin(slot * 91.7 + aSeed * 437.3) * 43758.5453));
    float jitterDir = fract(sin(slot * 12.9898 + aSeed * 78.233) * 43758.5453) * 2.0 - 1.0;
    pos.x += burst * jitterDir * 0.09;

    vec4 wp = uModel * vec4(pos, 1.0);
    gl_Position = uProj * wp;

    // Slow sweeping crimson Blackwall scan wave gliding across the 3D wings
    float wave = pow(max(0.0, sin(aPos.x * 1.45 - uTime * 1.15 + aPos.y * 0.6)), 6.0);

    vMat = aMat;
    vDepth = clamp(smoothstep(9.2, 3.6, -wp.z), 0.2, 1.0);
    vPulse = wave;
    vGlitch = burst;
    vEdge = aEdge;
    vSeed = aSeed;

    float sizePx = (3.2 + aEdge * 1.95 + burst * 1.45) * uDpr * (5.6 / max(1.6, -wp.z));
    gl_PointSize = clamp(sizePx, 2.2, 8.2);
  }
`;

const FRAG_SRC = `
  precision highp float;

  uniform float uTime;

  varying float vMat;
  varying float vDepth;
  varying float vPulse;
  varying float vGlitch;
  varying float vEdge;
  varying float vSeed;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;

    // Crisp digital Blackwall glowing dot kernel (bright core + soft holographic halo)
    float core = smoothstep(0.46, 0.06, r);
    float halo = smoothstep(0.5, 0.0, r) * 0.42;
    float shape = clamp(core + halo, 0.0, 1.0);
    float shimmer = 0.84 + 0.16 * sin(uTime * 2.6 + vSeed * 62.83);

    vec3 ashCol = vec3(0.64, 0.67, 0.74);
    vec3 crimsonCol = vec3(1.0, 0.13, 0.17);
    vec3 hotCore = vec3(1.0, 0.46, 0.24);

    float redMix = clamp(vMat + vPulse * 0.72 + vGlitch * 0.9, 0.0, 1.0);
    vec3 col = mix(ashCol, crimsonCol, redMix);
    col = mix(col, hotCore, (vMat * 0.42 + vPulse * 0.45 + vGlitch * 0.55) * smoothstep(0.28, 0.0, r));

    // Luminous additive alpha so overlapping 3D wing edges glow like Cyberpunk Blackwall
    float baseAlpha = mix(0.68, 0.96, max(vMat, vEdge * 0.75));
    float alpha = shape * baseAlpha * vDepth * shimmer + vGlitch * core * 0.3;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) throw new Error('Unable to create WebGL shader');
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh) || 'Shader compile error';
    gl.deleteShader(sh);
    throw new Error(info);
  }
  return sh;
}

/**
 * Cyberpunk 2077 Blackwall-inspired 3D dot-matrix renderer (`gl.POINTS`)
 * reconstructing the original v5 radial cybersigilism silhouette in pure WebGL 1.0.
 * Zero Three.js dependency, additive glowing rim volume, auto-pauses offscreen.
 */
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

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });

    // Lightweight 2D dot fallback if WebGL is unavailable
    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const cloud = buildBlackwallV5Cloud(variant);
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        const scale = Math.min(w / 7.2, h / 3.8);
        for (let i = 0; i < cloud.count; i++) {
          const px = w * 0.5 + cloud.positions[i * 3] * scale;
          const py = h * 0.5 - cloud.positions[i * 3 + 1] * scale;
          ctx.fillStyle =
            cloud.mats[i] > 0.5 ? 'rgba(212, 42, 53, 0.72)' : 'rgba(148, 152, 164, 0.45)';
          ctx.fillRect(px, py, 2, 2);
        }
      };
      drawFallback();
      window.addEventListener('resize', drawFallback, { passive: true });
      return () => window.removeEventListener('resize', drawFallback);
    }

    let vertShader: WebGLShader | null = null;
    let fragShader: WebGLShader | null = null;
    let prog: WebGLProgram | null = null;
    let posBuf: WebGLBuffer | null = null;
    let matBuf: WebGLBuffer | null = null;
    let seedBuf: WebGLBuffer | null = null;
    let edgeBuf: WebGLBuffer | null = null;

    try {
      vertShader = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      fragShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      prog = gl.createProgram();
      if (!prog) throw new Error('Unable to create WebGL program');
      gl.attachShader(prog, vertShader);
      gl.attachShader(prog, fragShader);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || 'Program link error');
      }
    } catch (err) {
      console.error('CyberSigil3DCanvas shader error:', err);
      if (vertShader) gl.deleteShader(vertShader);
      if (fragShader) gl.deleteShader(fragShader);
      if (prog) gl.deleteProgram(prog);
      return;
    }

    const cloud = buildBlackwallV5Cloud(variant);

    posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.positions), gl.STATIC_DRAW);

    matBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.mats), gl.STATIC_DRAW);

    seedBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.seeds), gl.STATIC_DRAW);

    edgeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.edges), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locMat = gl.getAttribLocation(prog, 'aMat');
    const locSeed = gl.getAttribLocation(prog, 'aSeed');
    const locEdge = gl.getAttribLocation(prog, 'aEdge');
    const locProj = gl.getUniformLocation(prog, 'uProj');
    const locModel = gl.getUniformLocation(prog, 'uModel');
    const locTime = gl.getUniformLocation(prog, 'uTime');
    const locDpr = gl.getUniformLocation(prog, 'uDpr');

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const drawFrame = (elapsedSec: number) => {
      if (!prog) return;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      const aspect = width / Math.max(1, height);
      const proj = mat4Perspective((42 * Math.PI) / 180, aspect, 0.2, 24.0);

      // Pull camera back on portrait mobile so all 4 dotted wings wrap behind Andrew
      const baseDist = variant === 'hero' ? 5.55 : 4.85;
      const portraitPull = aspect < 1.25 ? (1.25 - aspect) * 3.0 : 0;
      const tz = -(baseDist + portraitPull) + scrollVal * 0.6;

      const rx = Math.cos(elapsedSec * 0.26) * 0.14 - my * 0.24 + scrollVal * 0.22 + 0.06;
      const ry = Math.sin(elapsedSec * 0.32) * 0.22 + mx * 0.32 + scrollVal * 0.55;
      const rz = Math.sin(elapsedSec * 0.18) * 0.04 + scrollVal * 0.07;

      const model = mat4Model(rx, ry, rz, tz, variant === 'hero' ? 1.0 : 1.06);

      gl.uniformMatrix4fv(locProj, false, proj);
      gl.uniformMatrix4fv(locModel, false, model);
      gl.uniform1f(locTime, elapsedSec);
      gl.uniform1f(locDpr, dpr);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
      gl.enableVertexAttribArray(locMat);
      gl.vertexAttribPointer(locMat, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.enableVertexAttribArray(locSeed);
      gl.vertexAttribPointer(locSeed, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuf);
      gl.enableVertexAttribArray(locEdge);
      gl.vertexAttribPointer(locEdge, 1, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, cloud.count);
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
    drawFrame(1.1);

    const onResize = () => {
      resize();
      if (reduced) drawFrame(1.1);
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
      if (posBuf) gl.deleteBuffer(posBuf);
      if (matBuf) gl.deleteBuffer(matBuf);
      if (seedBuf) gl.deleteBuffer(seedBuf);
      if (edgeBuf) gl.deleteBuffer(edgeBuf);
      if (vertShader) gl.deleteShader(vertShader);
      if (fragShader) gl.deleteShader(fragShader);
      if (prog) gl.deleteProgram(prog);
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
