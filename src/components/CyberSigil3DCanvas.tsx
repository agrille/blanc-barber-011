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

interface StrandSpec {
  ribs: number;
  lenSegs: number;
  radialSides: number;
  mat: number; // 0.0 = dark gunmetal chrome, 1.0 = metallic oxblood crimson
  posFn: (u: number) => V3;
  halfHeightFn: (u: number) => number;
  sBendFn: (u: number) => number;
  twistFn: (u: number) => number;
  thicknessFn: (u: number) => number;
}

interface GeoBuffers {
  positions: number[];
  normals: number[];
  aos: number[];
  mats: number[];
  indices: number[];
}

/**
 * Generates solid S-curved beveled metallic ribs along a 3D spine using
 * Bishop parallel-transport framing (zero gimbal flip).
 */
function appendRibbedStrand(geo: GeoBuffers, spec: StrandSpec) {
  const { ribs, lenSegs, radialSides, mat, posFn, halfHeightFn, sBendFn, twistFn, thicknessFn } =
    spec;

  const centers: V3[] = [];
  const tangents: V3[] = [];
  const us: number[] = [];
  const eps = 0.0025;

  for (let i = 0; i < ribs; i++) {
    const u = ribs > 1 ? i / (ribs - 1) : 0;
    us.push(u);
    centers.push(posFn(u));
    const pNext = posFn(Math.min(1, u + eps));
    const pPrev = posFn(Math.max(0, u - eps));
    tangents.push(v3.norm(v3.sub(pNext, pPrev)));
  }

  // Parallel transport frames
  const frameN: V3[] = [];
  const frameB: V3[] = [];
  const refUp: V3 = Math.abs(tangents[0][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const n0 = v3.norm(v3.sub(refUp, v3.scale(tangents[0], v3.dot(refUp, tangents[0]))));
  frameN.push(n0);
  frameB.push(v3.norm(v3.cross(tangents[0], n0)));

  for (let i = 1; i < ribs; i++) {
    const prevN = frameN[i - 1];
    const t = tangents[i];
    const n = v3.norm(v3.sub(prevN, v3.scale(t, v3.dot(prevN, t))));
    frameN.push(n);
    frameB.push(v3.norm(v3.cross(t, n)));
  }

  for (let i = 0; i < ribs; i++) {
    const u = us[i];
    const center = centers[i];
    const T = tangents[i];
    const twist = twistFn(u);
    const N = rotAxis(frameN[i], T, twist);
    const B = v3.norm(v3.cross(T, N));

    const halfH = halfHeightFn(u);
    const sBend = sBendFn(u);
    const thick = thicknessFn(u);

    const spinePts: V3[] = [];
    for (let j = 0; j <= lenSegs; j++) {
      const s = (j / lenSegs) * 2 - 1;
      const yOff = s * halfH;
      const zOff = Math.sin(s * Math.PI * 0.92) * sBend;
      spinePts.push(v3.add(center, v3.add(v3.scale(N, yOff), v3.scale(B, zOff))));
    }

    const spineTan: V3[] = [];
    for (let j = 0; j <= lenSegs; j++) {
      const pA = spinePts[Math.max(0, j - 1)];
      const pB = spinePts[Math.min(lenSegs, j + 1)];
      spineTan.push(v3.norm(v3.sub(pB, pA)));
    }

    const baseVert = geo.positions.length / 3;
    const prevC = centers[Math.max(0, i - 1)];
    const nextC = centers[Math.min(ribs - 1, i + 1)];
    const curv = Math.hypot(
      prevC[0] + nextC[0] - 2 * center[0],
      prevC[1] + nextC[1] - 2 * center[1],
      prevC[2] + nextC[2] - 2 * center[2]
    );
    const baseAO = Math.max(0.45, Math.min(1.0, 0.98 - curv * 5.8));

    for (let j = 0; j <= lenSegs; j++) {
      const s = (j / lenSegs) * 2 - 1;
      const pt = spinePts[j];
      const st = spineTan[j];
      const sideA = T;
      const sideB = v3.norm(v3.cross(st, sideA));

      // Rounded machined taper at rib tips
      const tipEnv = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 4.4)), 0.44);
      const rT = thick * 0.48 * (0.08 + 0.92 * tipEnv);
      const rB = thick * 1.18 * (0.08 + 0.92 * tipEnv);
      const ribAO = baseAO * (0.64 + 0.36 * Math.abs(s));

      for (let k = 0; k < radialSides; k++) {
        const ang = (k / radialSides) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        geo.positions.push(
          pt[0] + sideA[0] * ca * rT + sideB[0] * sa * rB,
          pt[1] + sideA[1] * ca * rT + sideB[1] * sa * rB,
          pt[2] + sideA[2] * ca * rT + sideB[2] * sa * rB
        );

        const nn = v3.norm([
          sideA[0] * (ca / (rT || 1)) + sideB[0] * (sa / (rB || 1)),
          sideA[1] * (ca / (rT || 1)) + sideB[1] * (sa / (rB || 1)),
          sideA[2] * (ca / (rT || 1)) + sideB[2] * (sa / (rB || 1)),
        ]);
        geo.normals.push(nn[0], nn[1], nn[2]);
        geo.aos.push(ribAO * (0.76 + 0.24 * Math.max(0, sa * 0.6 + 0.4)));
        geo.mats.push(mat);
      }
    }

    for (let j = 0; j < lenSegs; j++) {
      const r0 = baseVert + j * radialSides;
      const r1 = baseVert + (j + 1) * radialSides;
      for (let k = 0; k < radialSides; k++) {
        const kn = (k + 1) % radialSides;
        const a = r0 + k;
        const b = r0 + kn;
        const c = r1 + kn;
        const d = r1 + k;
        geo.indices.push(a, b, c, a, c, d);
      }
    }
  }
}

/**
 * Reconstructs the classic v5 HeroSigilCrown radial cybersigilism silhouette
 * (4 sweeping radial wings, 4 barbed spurs, central oxblood cross-needles &
 * inner S-tendril — zero 4-point Gemini stars) as solid 3D ribbed arrays.
 */
function buildV5RibbedCybersigil(variant: 'hero' | 'section'): GeoBuffers {
  const geo: GeoBuffers = { positions: [], normals: [], aos: [], mats: [], indices: [] };
  const s = variant === 'hero' ? 1.0 : 0.78;
  const wingRibs = variant === 'hero' ? 42 : 30;
  const spurRibs = variant === 'hero' ? 18 : 14;

  // 4 Sweeping radial dark-chrome wings mapped directly from v5 HeroSigilCrown
  const wings: Array<{ p: [V3, V3, V3, V3]; twistSign: number; zSign: number }> = [
    // Upper-left wing
    {
      p: [
        [0, 0, 0],
        [-0.44 * s, 0.11 * s, 0.22 * s],
        [-1.37 * s, 0.84 * s, 0.56 * s],
        [-2.95 * s, 1.08 * s, 0.16 * s],
      ],
      twistSign: 1,
      zSign: 1,
    },
    // Upper-right wing
    {
      p: [
        [0, 0, 0],
        [0.47 * s, 0.1 * s, -0.2 * s],
        [1.44 * s, 0.79 * s, -0.54 * s],
        [3.01 * s, 1.0 * s, -0.14 * s],
      ],
      twistSign: -1,
      zSign: -1,
    },
    // Lower-left wing
    {
      p: [
        [0, 0, 0],
        [-0.45 * s, -0.12 * s, -0.18 * s],
        [-1.46 * s, -0.86 * s, -0.5 * s],
        [-2.9 * s, -1.08 * s, -0.12 * s],
      ],
      twistSign: -1,
      zSign: -1,
    },
    // Lower-right wing
    {
      p: [
        [0, 0, 0],
        [0.44 * s, -0.09 * s, 0.2 * s],
        [1.48 * s, -0.75 * s, 0.52 * s],
        [2.92 * s, -0.96 * s, 0.16 * s],
      ],
      twistSign: 1,
      zSign: 1,
    },
  ];

  for (const w of wings) {
    appendRibbedStrand(geo, {
      ribs: wingRibs,
      lenSegs: 10,
      radialSides: 6,
      mat: 0.0,
      posFn: (u) => evalCubic(w.p[0], w.p[1], w.p[2], w.p[3], u),
      // Wide dramatic mid-wing tapering razor-sharp toward root and wing tip
      halfHeightFn: (u) =>
        (0.03 + 0.34 * Math.pow(Math.sin(Math.pow(u, 0.72) * Math.PI), 0.9)) * s,
      sBendFn: (u) => 0.16 * Math.sin(u * Math.PI) * w.zSign * s,
      twistFn: (u) => u * Math.PI * 1.45 * w.twistSign + 0.32 * Math.sin(u * Math.PI * 2),
      thicknessFn: (u) => (0.015 + 0.019 * Math.sin(u * Math.PI)) * s,
    });
  }

  // 4 Sharp barbed wing spurs branching from the 4 elbows
  const spurs: Array<{ p: [V3, V3, V3, V3]; twistSign: number }> = [
    {
      p: [
        [-1.37 * s, 0.84 * s, 0.56 * s],
        [-1.28 * s, 1.06 * s, 0.42 * s],
        [-1.32 * s, 1.28 * s, 0.18 * s],
        [-1.52 * s, 1.46 * s, -0.05 * s],
      ],
      twistSign: 1,
    },
    {
      p: [
        [1.44 * s, 0.79 * s, -0.54 * s],
        [1.34 * s, 1.02 * s, -0.38 * s],
        [1.42 * s, 1.25 * s, -0.15 * s],
        [1.66 * s, 1.43 * s, 0.08 * s],
      ],
      twistSign: -1,
    },
    {
      p: [
        [-1.46 * s, -0.86 * s, -0.5 * s],
        [-1.6 * s, -1.06 * s, -0.36 * s],
        [-1.62 * s, -1.27 * s, -0.12 * s],
        [-1.48 * s, -1.47 * s, 0.1 * s],
      ],
      twistSign: -1,
    },
    {
      p: [
        [1.48 * s, -0.75 * s, 0.52 * s],
        [1.66 * s, -0.94 * s, 0.36 * s],
        [1.68 * s, -1.19 * s, 0.14 * s],
        [1.5 * s, -1.41 * s, -0.08 * s],
      ],
      twistSign: 1,
    },
  ];

  for (const sp of spurs) {
    appendRibbedStrand(geo, {
      ribs: spurRibs,
      lenSegs: 8,
      radialSides: 6,
      mat: 0.0,
      posFn: (u) => evalCubic(sp.p[0], sp.p[1], sp.p[2], sp.p[3], u),
      halfHeightFn: (u) => (0.02 + 0.17 * Math.sin(Math.pow(u, 0.68) * Math.PI)) * s,
      sBendFn: (u) => 0.08 * Math.sin(u * Math.PI) * sp.twistSign * s,
      twistFn: (u) => u * Math.PI * 1.15 * sp.twistSign,
      thicknessFn: (u) => (0.011 + 0.012 * Math.sin(u * Math.PI)) * s,
    });
  }

  // Horizontal asymmetric oxblood needle spine (aMat = 1.0)
  appendRibbedStrand(geo, {
    ribs: variant === 'hero' ? 54 : 38,
    lenSegs: 8,
    radialSides: 6,
    mat: 1.0,
    posFn: (u) =>
      evalCubic(
        [-3.03 * s, -0.06 * s, -0.18 * s],
        [-1.2 * s, 0.02 * s, 0.28 * s],
        [1.2 * s, 0.02 * s, -0.28 * s],
        [3.04 * s, 0.16 * s, 0.18 * s],
        u
      ),
    halfHeightFn: (u) => (0.02 + 0.2 * Math.pow(Math.sin(u * Math.PI), 0.78)) * s,
    sBendFn: (u) => 0.1 * Math.cos(u * Math.PI * 2) * s,
    twistFn: (u) => u * Math.PI * 2.0,
    thicknessFn: (u) => (0.011 + 0.012 * Math.sin(u * Math.PI)) * s,
  });

  // Vertical asymmetric oxblood spine (aMat = 1.0)
  appendRibbedStrand(geo, {
    ribs: variant === 'hero' ? 34 : 24,
    lenSegs: 8,
    radialSides: 6,
    mat: 1.0,
    posFn: (u) =>
      evalCubic(
        [-0.04 * s, 1.52 * s, -0.22 * s],
        [0.02 * s, 0.52 * s, 0.26 * s],
        [-0.02 * s, -0.52 * s, -0.26 * s],
        [0.05 * s, -1.53 * s, 0.2 * s],
        u
      ),
    halfHeightFn: (u) => (0.018 + 0.16 * Math.sin(u * Math.PI)) * s,
    sBendFn: (u) => 0.075 * Math.sin(u * Math.PI * 2) * s,
    twistFn: (u) => -u * Math.PI * 1.65,
    thicknessFn: (u) => (0.01 + 0.01 * Math.sin(u * Math.PI)) * s,
  });

  // Central oxblood S-wave tendril hugging behind the portrait (aMat = 1.0)
  appendRibbedStrand(geo, {
    ribs: variant === 'hero' ? 36 : 26,
    lenSegs: 8,
    radialSides: 6,
    mat: 1.0,
    posFn: (u) =>
      evalCubic(
        [-1.01 * s, 0, -0.1 * s],
        [-0.52 * s, 0.36 * s, 0.42 * s],
        [0.52 * s, -0.36 * s, -0.42 * s],
        [1.01 * s, 0.03 * s, 0.1 * s],
        u
      ),
    halfHeightFn: (u) => (0.02 + 0.13 * Math.sin(u * Math.PI)) * s,
    sBendFn: (u) => 0.065 * Math.sin(u * Math.PI) * s,
    twistFn: (u) => u * Math.PI * 1.8,
    thicknessFn: (u) => (0.01 + 0.01 * Math.sin(u * Math.PI)) * s,
  });

  return geo;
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
  attribute vec3 aNorm;
  attribute float aAO;
  attribute float aMat;

  uniform mat4 uProj;
  uniform mat4 uModel;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vAO;
  varying float vMat;

  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(uModel[0].xyz, uModel[1].xyz, uModel[2].xyz) * aNorm);
    vAO = aAO;
    vMat = aMat;
    gl_Position = uProj * wp;
  }
`;

// Analytical Blender studio chrome & anodized metallic oxblood shader
const FRAG_SRC = `
  precision highp float;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vAO;
  varying float vMat;

  uniform float uTime;

  void main() {
    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(-vWorldPos);
    vec3 R = reflect(-V, N);

    float phase = sin(uTime * 0.35) * 0.08;

    // Angled studio softbox light strips for crisp ribbed metallic bands
    float s1 = smoothstep(0.32, 0.86, dot(R, normalize(vec3(0.36 + phase, 0.88, 0.38))));
    float s2 = smoothstep(0.45, 0.90, dot(R, normalize(vec3(-0.84, 0.32, 0.42 - phase))));
    float s3 = smoothstep(0.55, 0.94, dot(R, normalize(vec3(0.78, -0.45, 0.35))));
    float band = exp(-pow((R.y - 0.12 - phase * 0.6) * 5.2, 2.0)) * 0.85;
    float razorStripe = pow(max(0.0, sin((R.y * 5.4 + R.x * 2.1 + phase * 3.0) * 1.35)), 6.0) * 0.72;

    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 3.0);

    float lum = s1 * 1.25 + s2 * 1.0 + s3 * 0.85 + band * 0.62 + razorStripe * 0.52 + fresnel * 0.46;

    // Material 0: Dark gunmetal brushed chrome with subtle oxblood under-bounce
    vec3 gunmetal = vec3(0.03, 0.032, 0.038) + vec3(0.76, 0.79, 0.85) * lum * 0.82;
    float underRim = smoothstep(-0.18, -0.92, R.y) * (0.45 + 0.55 * fresnel);
    gunmetal += vec3(0.84, 0.12, 0.17) * underRim * 0.24;

    // Material 1: Anodized metallic oxblood crimson with chrome-white specular edges
    vec3 oxblood = vec3(0.11, 0.015, 0.022)
      + vec3(0.83, 0.16, 0.21) * (0.38 + lum * 0.72)
      + vec3(0.95, 0.82, 0.84) * pow(max(0.0, s1), 2.8) * 0.52
      + vec3(0.92, 0.24, 0.28) * fresnel * 0.42;

    vec3 col = mix(gunmetal, oxblood, vMat);
    col *= mix(0.32, 1.08, vAO);

    // Subtle depth fade into #070708 while keeping canvas pixels solid for clean compositing
    float dist = length(vWorldPos);
    float fog = smoothstep(9.2, 4.4, dist);
    col = mix(vec3(0.027, 0.027, 0.031), col, clamp(fog, 0.24, 1.0));

    // Filmic roll-off
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
    col = clamp(col, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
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
 * Pure WebGL 1.0 Blender-style ribbed liquid-chrome & metallic oxblood
 * renderer preserving the classic v5 radial cybersigilism silhouette.
 * Zero Three.js bundle cost, Uint16Array safe, sits strictly behind the portrait.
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

    // Graceful 2D fallback only if WebGL is completely unavailable
    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(201, 203, 209, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.22);
        ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.92, h * 0.78);
        ctx.moveTo(w * 0.92, h * 0.22);
        ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.08, h * 0.78);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(212, 42, 53, 0.65)';
        ctx.beginPath();
        ctx.moveTo(w * 0.05, h * 0.52);
        ctx.lineTo(w * 0.95, h * 0.48);
        ctx.stroke();
      };
      drawFallback();
      window.addEventListener('resize', drawFallback, { passive: true });
      return () => window.removeEventListener('resize', drawFallback);
    }

    let vertShader: WebGLShader | null = null;
    let fragShader: WebGLShader | null = null;
    let prog: WebGLProgram | null = null;
    let posBuf: WebGLBuffer | null = null;
    let normBuf: WebGLBuffer | null = null;
    let aoBuf: WebGLBuffer | null = null;
    let matBuf: WebGLBuffer | null = null;
    let idxBuf: WebGLBuffer | null = null;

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
    } catch {
      if (vertShader) gl.deleteShader(vertShader);
      if (fragShader) gl.deleteShader(fragShader);
      if (prog) gl.deleteProgram(prog);
      return;
    }

    const geo = buildV5RibbedCybersigil(variant);
    const indexCount = geo.indices.length;

    posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.positions), gl.STATIC_DRAW);

    normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.normals), gl.STATIC_DRAW);

    aoBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, aoBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.aos), gl.STATIC_DRAW);

    matBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.mats), gl.STATIC_DRAW);

    idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(geo.indices), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locNorm = gl.getAttribLocation(prog, 'aNorm');
    const locAO = gl.getAttribLocation(prog, 'aAO');
    const locMat = gl.getAttribLocation(prog, 'aMat');
    const locProj = gl.getUniformLocation(prog, 'uProj');
    const locModel = gl.getUniformLocation(prog, 'uModel');
    const locTime = gl.getUniformLocation(prog, 'uTime');

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0, 0, 0, 0);

    let width = 1;
    let height = 1;
    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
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
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(prog);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      const aspect = width / Math.max(1, height);
      const proj = mat4Perspective((42 * Math.PI) / 180, aspect, 0.2, 24.0);

      // Pull camera back on portrait mobile so all 4 v5 wings frame cleanly behind Andrew
      const baseDist = variant === 'hero' ? 5.55 : 4.85;
      const portraitPull = aspect < 1.25 ? (1.25 - aspect) * 4.35 : 0;
      const tz = -(baseDist + portraitPull) + scrollVal * 0.65;

      const rx =
        Math.cos(elapsedSec * 0.28) * 0.14 - my * 0.24 + scrollVal * 0.22 + 0.08;
      const ry =
        Math.sin(elapsedSec * 0.34) * 0.24 + mx * 0.34 + scrollVal * 0.58;
      const rz = Math.sin(elapsedSec * 0.18) * 0.05 + scrollVal * 0.08;

      const model = mat4Model(rx, ry, rz, tz, variant === 'hero' ? 1.0 : 1.08);

      gl.uniformMatrix4fv(locProj, false, proj);
      gl.uniformMatrix4fv(locModel, false, model);
      gl.uniform1f(locTime, elapsedSec);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
      gl.enableVertexAttribArray(locNorm);
      gl.vertexAttribPointer(locNorm, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, aoBuf);
      gl.enableVertexAttribArray(locAO);
      gl.vertexAttribPointer(locAO, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
      gl.enableVertexAttribArray(locMat);
      gl.vertexAttribPointer(locMat, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
      gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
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
    drawFrame(0.8);

    const onResize = () => {
      resize();
      if (reduced) drawFrame(0.8);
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
      if (normBuf) gl.deleteBuffer(normBuf);
      if (aoBuf) gl.deleteBuffer(aoBuf);
      if (matBuf) gl.deleteBuffer(matBuf);
      if (idxBuf) gl.deleteBuffer(idxBuf);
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
