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

function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface LineBuffers {
  positions: number[];
  mats: number[]; // 0.0 = silver-ash, 1.0 = Blackwall crimson
  weights: number[]; // 1.0 = primary orbital track, 0.55 = delicate meridian tick
  count: number;
}

interface PointBuffers {
  positions: number[];
  mats: number[];
  seeds: number[];
  edges: number[];
  count: number;
}

function pushLineSeg(
  lines: LineBuffers,
  a: V3,
  b: V3,
  mat: number,
  weight: number
) {
  lines.positions.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  lines.mats.push(mat, mat);
  lines.weights.push(weight, weight);
  lines.count += 2;
}

function pushPoint(
  pts: PointBuffers,
  p: V3,
  mat: number,
  seed: number,
  edge: number
) {
  pts.positions.push(p[0], p[1], p[2]);
  pts.mats.push(mat);
  pts.seeds.push(seed);
  pts.edges.push(edge);
  pts.count++;
}

interface RibbonMixSpec {
  closed: boolean;
  uCount: number;
  vCount: number;
  meridianCount: number;
  railCount: number;
  halfWidthFn: (u: number) => number;
  archDepthFn: (u: number) => number;
  twistFn: (u: number) => number;
  posFn: (u: number) => V3;
  mat: number;
  railWeight?: number;
  meridianWeight?: number;
}

/**
 * Generates synchronized 3D circular/orbital hairlines (boundary tracks + airy
 * transverse meridian ribs) AND a structured Blackwall glowing dot lattice
 * riding the exact same twisted 3D surface.
 */
function appendRibbonMix(
  lines: LineBuffers,
  pts: PointBuffers,
  spec: RibbonMixSpec,
  rng: () => number
) {
  const {
    closed,
    uCount,
    vCount,
    meridianCount,
    railCount,
    halfWidthFn,
    archDepthFn,
    twistFn,
    posFn,
    mat,
    railWeight = 0.92,
    meridianWeight = 0.48,
  } = spec;

  const eps = 0.0025;
  const centers: V3[] = [];
  const tangents: V3[] = [];

  for (let i = 0; i < uCount; i++) {
    const u = closed ? i / uCount : i / Math.max(1, uCount - 1);
    centers.push(posFn(u));
    const uNext = closed ? (u + eps) % 1 : Math.min(1, u + eps);
    const uPrev = closed ? (u - eps + 1) % 1 : Math.max(0, u - eps);
    tangents.push(v3.norm(v3.sub(posFn(uNext), posFn(uPrev))));
  }

  // Bishop parallel transport with closed-loop twist closure (zero seam jump)
  const frameN: V3[] = [];
  const refUp: V3 = Math.abs(tangents[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const n0 = v3.norm(v3.sub(refUp, v3.scale(tangents[0], v3.dot(refUp, tangents[0]))));
  frameN.push(n0);

  for (let i = 1; i < uCount; i++) {
    const prevN = frameN[i - 1];
    const t = tangents[i];
    frameN.push(v3.norm(v3.sub(prevN, v3.scale(t, v3.dot(prevN, t)))));
  }

  let twistOffset = 0;
  if (closed && uCount > 2) {
    const nEnd = frameN[uCount - 1];
    const t0 = tangents[0];
    const nClosed = v3.norm(v3.sub(nEnd, v3.scale(t0, v3.dot(nEnd, t0))));
    const cosA = Math.max(-1, Math.min(1, v3.dot(n0, nClosed)));
    const sinA = v3.dot(t0, v3.cross(n0, nClosed));
    twistOffset = -Math.atan2(sinA, cosA);
  }

  const evalSurface = (idx: number, vNorm: number): V3 => {
    const i = closed ? idx % uCount : Math.min(uCount - 1, Math.max(0, idx));
    const u = closed ? i / uCount : i / Math.max(1, uCount - 1);
    const T = tangents[i];
    const N = rotAxis(frameN[i], T, twistFn(u) + twistOffset * u);
    const B = v3.norm(v3.cross(T, N));
    const halfW = halfWidthFn(u);
    const archD = archDepthFn(u);
    return v3.add(
      centers[i],
      v3.add(
        v3.scale(N, vNorm * halfW),
        v3.scale(B, Math.cos(vNorm * Math.PI * 0.5) * archD)
      )
    );
  };

  // 1. Primary circular orbital boundary/center hairlines
  const rails: V3[][] = [];
  for (let r = 0; r < railCount; r++) {
    const vNorm = railCount > 1 ? (r / (railCount - 1)) * 2 - 1 : 0;
    const track: V3[] = [];
    for (let i = 0; i < uCount; i++) {
      track.push(evalSurface(i, vNorm));
    }
    rails.push(track);

    const segTotal = closed ? uCount : uCount - 1;
    for (let i = 0; i < segTotal; i++) {
      const a = track[i];
      const b = track[(i + 1) % uCount];
      pushLineSeg(lines, a, b, mat, r === 0 || r === railCount - 1 ? railWeight : railWeight * 0.62);
    }
  }

  // 2. Airy curved transverse meridian lines across the twisted 3D orbital band
  if (meridianCount > 0) {
    const mSegs = 6;
    for (let m = 0; m < meridianCount; m++) {
      const idx = closed
        ? Math.floor((m / meridianCount) * uCount)
        : Math.round((m / Math.max(1, meridianCount - 1)) * (uCount - 1));
      const u = closed ? idx / uCount : idx / Math.max(1, uCount - 1);
      const env = Math.min(1, halfWidthFn(u) * 8);
      if (env < 0.08) continue;

      let prev = evalSurface(idx, -1);
      for (let s = 1; s <= mSegs; s++) {
        const vNorm = (s / mSegs) * 2 - 1;
        const curr = evalSurface(idx, vNorm);
        pushLineSeg(lines, prev, curr, mat, meridianWeight * env);
        prev = curr;
      }
    }
  }

  // 3. Structured Blackwall glowing dot lattice riding along the same 3D orbital surface
  for (let i = 0; i < uCount; i++) {
    const u = closed ? i / uCount : i / Math.max(1, uCount - 1);
    const halfW = halfWidthFn(u);
    const env = Math.min(1, Math.max(0.18, halfW * 3.4));
    for (let j = 0; j < vCount; j++) {
      const vNorm = vCount > 1 ? (j / (vCount - 1)) * 2 - 1 : 0;
      const p = evalSurface(i, vNorm);
      const edgeWeight = Math.max(Math.abs(vNorm), vCount === 1 ? 0.9 : 0.25);
      pushPoint(pts, p, mat, rng(), edgeWeight * (0.5 + 0.5 * env));
    }
  }
}

/**
 * Hybrid Cyberpunk Blackwall dot-matrix + 3D circular orbital linework geometry.
 * Zero 4-point Gemini stars; airy pitch-black space behind Andrew's portrait.
 */
function buildOrbitalMixGeometry(variant: 'hero' | 'section') {
  const rng = createRng(variant === 'hero' ? 207712 : 207755);
  const lines: LineBuffers = { positions: [], mats: [], weights: [], count: 0 };
  const pts: PointBuffers = { positions: [], mats: [], seeds: [], edges: [], count: 0 };
  const s = variant === 'hero' ? 1.0 : 0.84;

  // 1. Primary wide tilted 3D circular orbital ribbon (silver-ash + airy meridian lines)
  const primaryPos = (u: number): V3 => {
    const a = u * Math.PI * 2;
    return [
      (2.68 * Math.cos(a) + 0.24 * Math.cos(2 * a)) * s,
      (0.86 * Math.sin(a) - 0.22 * Math.sin(2 * a)) * s,
      (1.02 * Math.sin(a) + 0.34 * Math.sin(2 * a)) * s,
    ];
  };
  appendRibbonMix(
    lines,
    pts,
    {
      closed: true,
      uCount: variant === 'hero' ? 140 : 108,
      vCount: variant === 'hero' ? 6 : 5,
      meridianCount: variant === 'hero' ? 84 : 62,
      railCount: 3,
      halfWidthFn: (u) => (0.18 + 0.08 * Math.sin(u * Math.PI * 4 + 0.4)) * s,
      archDepthFn: (u) => (0.09 + 0.05 * Math.cos(u * Math.PI * 2)) * s,
      twistFn: (u) => u * Math.PI * 2 + 0.55 * Math.sin(u * Math.PI * 4),
      posFn: primaryPos,
      mat: 0.0,
      railWeight: 0.96,
      meridianWeight: 0.46,
    },
    rng
  );

  // 2. Secondary counter-tilted 3D circular orbital ring (Blackwall crimson)
  const secondaryPos = (u: number): V3 => {
    const a = u * Math.PI * 2;
    return [
      (2.18 * Math.cos(a) - 0.16 * Math.sin(2 * a)) * s,
      (1.24 * Math.sin(a) + 0.16 * Math.cos(2 * a)) * s,
      1.12 * Math.cos(a + 0.85) * s,
    ];
  };
  appendRibbonMix(
    lines,
    pts,
    {
      closed: true,
      uCount: variant === 'hero' ? 112 : 88,
      vCount: 4,
      meridianCount: variant === 'hero' ? 48 : 34,
      railCount: 2,
      halfWidthFn: (u) => (0.085 + 0.035 * Math.cos(u * Math.PI * 6)) * s,
      archDepthFn: () => 0.04 * s,
      twistFn: (u) => -u * Math.PI * 2,
      posFn: secondaryPos,
      mat: 1.0,
      railWeight: 0.92,
      meridianWeight: 0.42,
    },
    rng
  );

  // 3. Inner intertwined 3D trefoil knot behind Andrew's portrait
  appendRibbonMix(
    lines,
    pts,
    {
      closed: true,
      uCount: variant === 'hero' ? 96 : 74,
      vCount: 3,
      meridianCount: variant === 'hero' ? 28 : 20,
      railCount: 2,
      halfWidthFn: () => 0.055 * s,
      archDepthFn: () => 0.03 * s,
      twistFn: (u) => u * Math.PI * 2,
      posFn: (u) => {
        const a = u * Math.PI * 2;
        return [
          (Math.sin(a) + 1.25 * Math.sin(2 * a)) * 0.72 * s,
          (Math.cos(a) - 1.15 * Math.cos(2 * a)) * 0.52 * s,
          Math.sin(3 * a) * 0.78 * s,
        ];
      },
      mat: 0.0,
      railWeight: 0.76,
      meridianWeight: 0.34,
    },
    rng
  );

  // 4. Two asymmetric sweeping outer cybersigil wing arcs (upper-left & lower-right)
  const wingArcs: [V3, V3, V3, V3][] = [
    [
      [-1.05 * s, 0.35 * s, 0.25 * s],
      [-1.85 * s, 0.88 * s, 0.48 * s],
      [-2.58 * s, 1.16 * s, 0.14 * s],
      [-3.18 * s, 1.24 * s, -0.18 * s],
    ],
    [
      [1.08 * s, -0.32 * s, -0.22 * s],
      [1.9 * s, -0.82 * s, -0.45 * s],
      [2.6 * s, -1.1 * s, -0.12 * s],
      [3.16 * s, -1.2 * s, 0.18 * s],
    ],
  ];

  for (const arc of wingArcs) {
    appendRibbonMix(
      lines,
      pts,
      {
        closed: false,
        uCount: variant === 'hero' ? 42 : 30,
        vCount: 3,
        meridianCount: 16,
        railCount: 2,
        halfWidthFn: (u) => 0.095 * Math.pow(Math.sin(u * Math.PI), 0.9) * s,
        archDepthFn: (u) => 0.04 * Math.sin(u * Math.PI) * s,
        twistFn: (u) => u * 0.95,
        posFn: (u) => evalCubic(arc[0], arc[1], arc[2], arc[3], u),
        mat: 0.0,
        railWeight: 0.72,
        meridianWeight: 0.36,
      },
      rng
    );
  }

  // 5. Sparse Blackwall signal-drift micro-dots floating near the circular orbitals
  const driftCount = variant === 'hero' ? 120 : 72;
  for (let i = 0; i < driftCount; i++) {
    const u = rng();
    const base = i % 2 === 0 ? primaryPos(u) : secondaryPos(u);
    pushPoint(
      pts,
      [
        base[0] + (rng() - 0.5) * 0.62 * s,
        base[1] + (rng() - 0.5) * 0.48 * s,
        base[2] + (rng() - 0.5) * 0.55 * s,
      ],
      rng() < 0.42 ? 1.0 : 0.0,
      rng(),
      0.24 + rng() * 0.34
    );
  }

  return { lines, pts };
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

// --- 3D Orbital Hairline Shader (gl.LINES) ---
const LINE_VERT_SRC = `
  attribute vec3 aPos;
  attribute float aMat;
  attribute float aWeight;

  uniform mat4 uProj;
  uniform mat4 uModel;
  uniform float uTime;

  varying float vMat;
  varying float vWeight;
  varying float vDepth;
  varying float vPulse;

  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    gl_Position = uProj * wp;

    vMat = aMat;
    vWeight = aWeight;
    vDepth = clamp(smoothstep(9.2, 3.6, -wp.z), 0.18, 1.0);
    vPulse = pow(max(0.0, sin(aPos.x * 1.45 - uTime * 1.15 + aPos.y * 0.6)), 6.0);
  }
`;

const LINE_FRAG_SRC = `
  precision highp float;

  varying float vMat;
  varying float vWeight;
  varying float vDepth;
  varying float vPulse;

  void main() {
    vec3 ashCol = vec3(0.56, 0.59, 0.66);
    vec3 crimsonCol = vec3(0.96, 0.13, 0.17);
    vec3 col = mix(ashCol, crimsonCol, clamp(vMat + vPulse * 0.68, 0.0, 1.0));
    float alpha = (0.20 + 0.34 * vWeight + 0.16 * vPulse) * vDepth;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.62));
  }
`;

// --- Preserved v10 Blackwall Glowing Dot-Matrix Shader (gl.POINTS) ---
const POINT_VERT_SRC = `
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
    pos.x += burst * jitterDir * 0.085;

    vec4 wp = uModel * vec4(pos, 1.0);
    gl_Position = uProj * wp;

    float wave = pow(max(0.0, sin(aPos.x * 1.45 - uTime * 1.15 + aPos.y * 0.6)), 6.0);

    vMat = aMat;
    vDepth = clamp(smoothstep(9.2, 3.6, -wp.z), 0.2, 1.0);
    vPulse = wave;
    vGlitch = burst;
    vEdge = aEdge;
    vSeed = aSeed;

    float sizePx = (3.1 + aEdge * 1.9 + burst * 1.4) * uDpr * (5.6 / max(1.6, -wp.z));
    gl_PointSize = clamp(sizePx, 2.1, 7.8);
  }
`;

const POINT_FRAG_SRC = `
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

    float baseAlpha = mix(0.66, 0.94, max(vMat, vEdge * 0.75));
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

function linkProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    throw new Error('Unable to create WebGL program');
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || 'Program link error';
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(prog);
    throw new Error(info);
  }
  return { prog, vs, fs };
}

/**
 * Hybrid Cyberpunk 2077 Blackwall 3D dot-matrix + 3D circular orbital linework
 * renderer in pure WebGL 1.0. Zero Three.js dependency, auto-pauses offscreen.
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

    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { lines, pts } = buildOrbitalMixGeometry(variant);
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        const scale = Math.min(w / 7.2, h / 3.8);
        ctx.lineWidth = 0.8;
        for (let i = 0; i < lines.count; i += 2) {
          ctx.strokeStyle =
            lines.mats[i] > 0.5 ? 'rgba(212, 42, 53, 0.35)' : 'rgba(148, 152, 164, 0.25)';
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + lines.positions[i * 3] * scale, h * 0.5 - lines.positions[i * 3 + 1] * scale);
          ctx.lineTo(
            w * 0.5 + lines.positions[(i + 1) * 3] * scale,
            h * 0.5 - lines.positions[(i + 1) * 3 + 1] * scale
          );
          ctx.stroke();
        }
        for (let i = 0; i < pts.count; i++) {
          ctx.fillStyle =
            pts.mats[i] > 0.5 ? 'rgba(212, 42, 53, 0.8)' : 'rgba(164, 168, 180, 0.55)';
          ctx.fillRect(
            w * 0.5 + pts.positions[i * 3] * scale,
            h * 0.5 - pts.positions[i * 3 + 1] * scale,
            2,
            2
          );
        }
      };
      drawFallback();
      window.addEventListener('resize', drawFallback, { passive: true });
      return () => window.removeEventListener('resize', drawFallback);
    }

    let lineProgBundle: ReturnType<typeof linkProgram> | null = null;
    let pointProgBundle: ReturnType<typeof linkProgram> | null = null;
    const buffers: WebGLBuffer[] = [];

    const makeBuf = (arr: number[]) => {
      const b = gl.createBuffer();
      if (!b) throw new Error('Unable to create WebGL buffer');
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
      buffers.push(b);
      return b;
    };

    try {
      lineProgBundle = linkProgram(gl, LINE_VERT_SRC, LINE_FRAG_SRC);
      pointProgBundle = linkProgram(gl, POINT_VERT_SRC, POINT_FRAG_SRC);
    } catch (err) {
      console.error('CyberSigil3DCanvas shader error:', err);
      if (lineProgBundle) {
        gl.deleteShader(lineProgBundle.vs);
        gl.deleteShader(lineProgBundle.fs);
        gl.deleteProgram(lineProgBundle.prog);
      }
      if (pointProgBundle) {
        gl.deleteShader(pointProgBundle.vs);
        gl.deleteShader(pointProgBundle.fs);
        gl.deleteProgram(pointProgBundle.prog);
      }
      return;
    }

    const { lines, pts } = buildOrbitalMixGeometry(variant);

    const linePosBuf = makeBuf(lines.positions);
    const lineMatBuf = makeBuf(lines.mats);
    const lineWeightBuf = makeBuf(lines.weights);

    const ptPosBuf = makeBuf(pts.positions);
    const ptMatBuf = makeBuf(pts.mats);
    const ptSeedBuf = makeBuf(pts.seeds);
    const ptEdgeBuf = makeBuf(pts.edges);

    const lp = lineProgBundle.prog;
    const lLoc = {
      pos: gl.getAttribLocation(lp, 'aPos'),
      mat: gl.getAttribLocation(lp, 'aMat'),
      weight: gl.getAttribLocation(lp, 'aWeight'),
      proj: gl.getUniformLocation(lp, 'uProj'),
      model: gl.getUniformLocation(lp, 'uModel'),
      time: gl.getUniformLocation(lp, 'uTime'),
    };

    const pp = pointProgBundle.prog;
    const pLoc = {
      pos: gl.getAttribLocation(pp, 'aPos'),
      mat: gl.getAttribLocation(pp, 'aMat'),
      seed: gl.getAttribLocation(pp, 'aSeed'),
      edge: gl.getAttribLocation(pp, 'aEdge'),
      proj: gl.getUniformLocation(pp, 'uProj'),
      model: gl.getUniformLocation(pp, 'uModel'),
      time: gl.getUniformLocation(pp, 'uTime'),
      dpr: gl.getUniformLocation(pp, 'uDpr'),
    };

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
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      const aspect = width / Math.max(1, height);
      const proj = mat4Perspective((42 * Math.PI) / 180, aspect, 0.2, 24.0);

      // Closer, bolder 3D circular orbital framing on portrait mobile screens
      const baseDist = variant === 'hero' ? 5.65 : 5.0;
      const portraitPull = aspect < 1.25 ? (1.25 - aspect) * 1.85 : 0;
      const tz = -(baseDist + portraitPull) + scrollVal * 0.6;
      const scaleBoost =
        variant === 'hero'
          ? aspect < 0.85
            ? 1.12
            : 1.0
          : 1.05;

      const rx = Math.cos(elapsedSec * 0.24) * 0.16 - my * 0.24 + scrollVal * 0.22 + 0.18;
      const ry = Math.sin(elapsedSec * 0.28) * 0.24 + mx * 0.34 + scrollVal * 0.58 + elapsedSec * 0.08;
      const rz = Math.sin(elapsedSec * 0.16) * 0.05 + scrollVal * 0.07 - 0.12;

      const model = mat4Model(rx, ry, rz, tz, scaleBoost);

      // Pass 1: Crisp 3D circular orbital hairlines & meridian ribs
      gl.useProgram(lp);
      gl.uniformMatrix4fv(lLoc.proj, false, proj);
      gl.uniformMatrix4fv(lLoc.model, false, model);
      gl.uniform1f(lLoc.time, elapsedSec);

      gl.bindBuffer(gl.ARRAY_BUFFER, linePosBuf);
      gl.enableVertexAttribArray(lLoc.pos);
      gl.vertexAttribPointer(lLoc.pos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, lineMatBuf);
      gl.enableVertexAttribArray(lLoc.mat);
      gl.vertexAttribPointer(lLoc.mat, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, lineWeightBuf);
      gl.enableVertexAttribArray(lLoc.weight);
      gl.vertexAttribPointer(lLoc.weight, 1, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.LINES, 0, lines.count);

      // Pass 2: Glowing Blackwall dot-matrix riding the same 3D orbital curves
      gl.useProgram(pp);
      gl.uniformMatrix4fv(pLoc.proj, false, proj);
      gl.uniformMatrix4fv(pLoc.model, false, model);
      gl.uniform1f(pLoc.time, elapsedSec);
      gl.uniform1f(pLoc.dpr, dpr);

      gl.bindBuffer(gl.ARRAY_BUFFER, ptPosBuf);
      gl.enableVertexAttribArray(pLoc.pos);
      gl.vertexAttribPointer(pLoc.pos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, ptMatBuf);
      gl.enableVertexAttribArray(pLoc.mat);
      gl.vertexAttribPointer(pLoc.mat, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, ptSeedBuf);
      gl.enableVertexAttribArray(pLoc.seed);
      gl.vertexAttribPointer(pLoc.seed, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, ptEdgeBuf);
      gl.enableVertexAttribArray(pLoc.edge);
      gl.vertexAttribPointer(pLoc.edge, 1, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, pts.count);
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
      buffers.forEach((b) => gl.deleteBuffer(b));
      if (lineProgBundle) {
        gl.deleteShader(lineProgBundle.vs);
        gl.deleteShader(lineProgBundle.fs);
        gl.deleteProgram(lineProgBundle.prog);
      }
      if (pointProgBundle) {
        gl.deleteShader(pointProgBundle.vs);
        gl.deleteShader(pointProgBundle.fs);
        gl.deleteProgram(pointProgBundle.prog);
      }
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
