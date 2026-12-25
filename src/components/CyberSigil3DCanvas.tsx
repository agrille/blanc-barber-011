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

interface TubePointBuffers {
  positions: number[];
  normals: number[];
  mats: number[]; // 0.0 = dark gunmetal steel, 1.0 = matte oxblood crimson
  count: number;
}

interface TubePointSpec {
  p: [V3, V3, V3, V3];
  uCount: number;
  ringCount: number;
  radiusXMax: number;
  radiusYMax: number;
  twistFn: (u: number) => number;
  mat: number;
  taperPow?: number;
  uPow?: number;
}

/**
 * Samples crisp matte dots 360 degrees around a closed tapered 3D elliptical tube
 * carrying true outward 3D surface normals for directional lighting & Z-buffer occlusion.
 */
function appendTubularPointStrand(buf: TubePointBuffers, spec: TubePointSpec) {
  const { p, uCount, ringCount, radiusXMax, radiusYMax, twistFn, mat } = spec;
  const taperPow = spec.taperPow ?? 0.88;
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

  // Bishop parallel-transport frames (zero gimbal flip)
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
    const rx = Math.max(0.008, radiusXMax * env);
    const ry = Math.max(0.006, radiusYMax * env);

    // Slight half-step stagger between adjacent rings for an architectural geodesic dot pattern
    const phase = (i % 2) * (Math.PI / ringCount);

    for (let j = 0; j < ringCount; j++) {
      const th = (j / ringCount) * Math.PI * 2 + phase;
      const ct = Math.cos(th);
      const st = Math.sin(th);

      const px = c[0] + N[0] * ct * rx + B[0] * st * ry;
      const py = c[1] + N[1] * ct * rx + B[1] * st * ry;
      const pz = c[2] + N[2] * ct * rx + B[2] * st * ry;

      // Exact outward elliptical surface normal
      const nn = v3.norm([
        N[0] * (ct / rx) + B[0] * (st / ry),
        N[1] * (ct / rx) + B[1] * (st / ry),
        N[2] * (ct / rx) + B[2] * (st / ry),
      ]);

      buf.positions.push(px, py, pz);
      buf.normals.push(nn[0], nn[1], nn[2]);
      buf.mats.push(mat);
      buf.count++;
    }
  }
}

/**
 * Reconstructs the original v5 radial cybersigilism silhouette as a solid,
 * non-sparkly 3D tubular point cloud with bold Z-depth relief (zero 4-point Gemini stars).
 */
function buildSolidDottedV5Cloud(variant: 'hero' | 'section'): TubePointBuffers {
  const buf: TubePointBuffers = { positions: [], normals: [], mats: [], count: 0 };
  const s = variant === 'hero' ? 1.0 : 0.82;

  const wingU = variant === 'hero' ? 68 : 48;
  const wingRing = variant === 'hero' ? 14 : 12;

  // 4 Sweeping radial dark-steel wings with pronounced 3D Z-arch
  const wings: Array<{ p: [V3, V3, V3, V3]; twistSign: number }> = [
    // Upper-left wing arches boldly toward the camera
    {
      p: [
        [0, 0, -0.15 * s],
        [-0.48 * s, 0.14 * s, 0.42 * s],
        [-1.38 * s, 0.86 * s, 1.08 * s],
        [-2.96 * s, 1.06 * s, 0.24 * s],
      ],
      twistSign: 1,
    },
    // Upper-right wing recedes cleanly into deep background
    {
      p: [
        [0, 0, 0.12 * s],
        [0.5 * s, 0.12 * s, -0.4 * s],
        [1.46 * s, 0.8 * s, -1.04 * s],
        [3.02 * s, 0.98 * s, -0.2 * s],
      ],
      twistSign: -1,
    },
    // Lower-left wing recedes behind Andrew
    {
      p: [
        [0, 0, 0.1 * s],
        [-0.46 * s, -0.14 * s, -0.38 * s],
        [-1.46 * s, -0.88 * s, -0.96 * s],
        [-2.92 * s, -1.06 * s, -0.18 * s],
      ],
      twistSign: -1,
    },
    // Lower-right wing sweeps boldly forward
    {
      p: [
        [0, 0, -0.12 * s],
        [0.46 * s, -0.11 * s, 0.4 * s],
        [1.5 * s, -0.76 * s, 1.02 * s],
        [2.94 * s, -0.94 * s, 0.22 * s],
      ],
      twistSign: 1,
    },
  ];

  for (const w of wings) {
    appendTubularPointStrand(buf, {
      p: w.p,
      uCount: wingU,
      ringCount: wingRing,
      radiusXMax: 0.26 * s,
      radiusYMax: 0.13 * s,
      twistFn: (u) => u * 1.65 * w.twistSign + Math.sin(u * Math.PI * 2) * 0.25,
      mat: 0.0,
      taperPow: 0.88,
      uPow: 0.72,
    });
  }

  // 4 Sharp barbed spurs anchored directly on the actual Bezier curve point (u = 0.56)
  // so every spur attaches seamlessly to its parent 3D wing at any rotation angle.
  const spurAnchors: Array<{ u: number; offset1: V3; offset2: V3; offset3: V3; twistSign: number }> = [
    {
      u: 0.56,
      offset1: [0.06 * s, 0.24 * s, -0.06 * s],
      offset2: [0.04 * s, 0.5 * s, -0.14 * s],
      offset3: [-0.14 * s, 0.72 * s, -0.22 * s],
      twistSign: 1,
    },
    {
      u: 0.56,
      offset1: [-0.08 * s, 0.24 * s, 0.06 * s],
      offset2: [-0.02 * s, 0.48 * s, 0.14 * s],
      offset3: [0.2 * s, 0.68 * s, 0.22 * s],
      twistSign: -1,
    },
    {
      u: 0.56,
      offset1: [-0.08 * s, -0.24 * s, 0.06 * s],
      offset2: [-0.06 * s, -0.48 * s, 0.14 * s],
      offset3: [0.12 * s, -0.68 * s, 0.22 * s],
      twistSign: -1,
    },
    {
      u: 0.56,
      offset1: [0.1 * s, -0.24 * s, -0.06 * s],
      offset2: [0.12 * s, -0.5 * s, -0.14 * s],
      offset3: [-0.06 * s, -0.72 * s, -0.2 * s],
      twistSign: 1,
    },
  ];

  spurAnchors.forEach((sa, idx) => {
    const wp = wings[idx].p;
    const root = evalCubic(wp[0], wp[1], wp[2], wp[3], sa.u);
    appendTubularPointStrand(buf, {
      p: [
        root,
        v3.add(root, sa.offset1),
        v3.add(root, sa.offset2),
        v3.add(root, sa.offset3),
      ],
      uCount: variant === 'hero' ? 28 : 22,
      ringCount: variant === 'hero' ? 10 : 8,
      radiusXMax: 0.115 * s,
      radiusYMax: 0.064 * s,
      twistFn: (u) => u * 1.15 * sa.twistSign,
      mat: 0.0,
      taperPow: 0.85,
      uPow: 0.68,
    });
  });

  // Horizontal matte oxblood needle weaving deeply in 3D (aMat = 1.0)
  appendTubularPointStrand(buf, {
    p: [
      [-3.06 * s, -0.06 * s, -0.45 * s],
      [-1.18 * s, 0.04 * s, 0.72 * s],
      [1.18 * s, -0.02 * s, -0.72 * s],
      [3.06 * s, 0.16 * s, 0.45 * s],
    ],
    uCount: variant === 'hero' ? 78 : 56,
    ringCount: variant === 'hero' ? 10 : 8,
    radiusXMax: 0.115 * s,
    radiusYMax: 0.065 * s,
    twistFn: (u) => u * Math.PI * 1.35,
    mat: 1.0,
    taperPow: 0.85,
    uPow: 0.85,
  });

  // Vertical matte oxblood spine (aMat = 1.0)
  appendTubularPointStrand(buf, {
    p: [
      [-0.04 * s, 1.54 * s, -0.52 * s],
      [0.02 * s, 0.52 * s, 0.62 * s],
      [-0.02 * s, -0.52 * s, -0.62 * s],
      [0.05 * s, -1.55 * s, 0.48 * s],
    ],
    uCount: variant === 'hero' ? 46 : 34,
    ringCount: 8,
    radiusXMax: 0.088 * s,
    radiusYMax: 0.052 * s,
    twistFn: (u) => -u * Math.PI * 1.0,
    mat: 1.0,
    taperPow: 0.82,
    uPow: 0.85,
  });

  // Central weaving S-tendril (aMat = 1.0)
  appendTubularPointStrand(buf, {
    p: [
      [-1.08 * s, 0, -0.28 * s],
      [-0.56 * s, 0.38 * s, 0.86 * s],
      [0.56 * s, -0.38 * s, -0.86 * s],
      [1.08 * s, 0.03 * s, 0.28 * s],
    ],
    uCount: variant === 'hero' ? 54 : 38,
    ringCount: 10,
    radiusXMax: 0.092 * s,
    radiusYMax: 0.055 * s,
    twistFn: (u) => u * Math.PI * 1.2,
    mat: 1.0,
    taperPow: 0.8,
    uPow: 0.82,
  });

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
  attribute vec3 aNorm;
  attribute float aMat;

  uniform mat4 uProj;
  uniform mat4 uModel;
  uniform float uDpr;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vMat;
  varying float vObjX;

  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(uModel[0].xyz, uModel[1].xyz, uModel[2].xyz) * aNorm);
    vMat = aMat;
    vObjX = aPos.x;

    gl_Position = uProj * wp;

    // Strong perspective sizing so near dots look visibly larger than deep receding dots
    float dist = max(1.8, -wp.z);
    float sizePx = (3.45 * uDpr) * (5.2 / dist);
    gl_PointSize = clamp(sizePx, 1.45, 7.2);
  }
`;

// Solid matte-digital directional 3D dot shader (zero sparkle, zero twinkling, true Z-occlusion)
const FRAG_SRC = `
  precision highp float;

  uniform float uTime;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vMat;
  varying float vObjX;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.45) discard;

    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(-vWorldPos);

    // Directional 3D lighting so every dotted wing tube shows lit front crest + dark underside
    vec3 L1 = normalize(vec3(-0.42, 0.72, 0.58));
    vec3 L2 = normalize(vec3(0.68, -0.35, 0.48));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

    // Calm, broad slow crimson wave contour gliding smoothly across the 3D form (no glitter)
    float band = smoothstep(0.55, 1.0, sin(vObjX * 1.15 - uTime * 0.75) * 0.5 + 0.5) * 0.28;

    // Material 0: Matte steel-gunmetal 3D dots (deep shadow -> crisp silver crest)
    vec3 steelCol = vec3(0.11, 0.12, 0.145)
      + vec3(0.52, 0.55, 0.62) * diff1
      + vec3(0.18, 0.19, 0.22) * diff2
      + vec3(0.32, 0.34, 0.38) * fresnel * 0.45;
    steelCol += vec3(0.58, 0.07, 0.10) * band * (0.35 + 0.65 * diff1);

    // Material 1: Matte anodized Blackwall oxblood dots
    vec3 redCol = vec3(0.24, 0.025, 0.038)
      + vec3(0.76, 0.11, 0.145) * diff1
      + vec3(0.28, 0.04, 0.06) * diff2
      + vec3(0.85, 0.18, 0.22) * fresnel * 0.42;

    vec3 col = mix(steelCol, redCol, vMat);

    // Strong depth fog into exact #070708 so far receding wings fall naturally into shadow
    float fog = smoothstep(8.2, 3.6, -vWorldPos.z);
    col = mix(vec3(0.027, 0.027, 0.031), col, clamp(fog, 0.16, 1.0));

    // Tiny subtle inner shade for crisp solid dot form (no bright glowing halo)
    col *= mix(0.84, 1.0, smoothstep(0.45, 0.18, r));

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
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
 * Solid, non-sparkly 3D tubular dot-cloud renderer reconstructing the original v5
 * cybersigilism silhouette with hardware Z-occlusion and directional 3D shading.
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
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const cloud = buildSolidDottedV5Cloud(variant);
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = '#070708';
        ctx.fillRect(0, 0, w, h);
        const scale = Math.min(w / 7.2, h / 3.8);
        for (let i = 0; i < cloud.count; i += 2) {
          const px = w * 0.5 + cloud.positions[i * 3] * scale;
          const py = h * 0.5 - cloud.positions[i * 3 + 1] * scale;
          ctx.fillStyle =
            cloud.mats[i] > 0.5 ? 'rgba(212, 42, 53, 0.85)' : 'rgba(130, 136, 148, 0.65)';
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
    let normBuf: WebGLBuffer | null = null;
    let matBuf: WebGLBuffer | null = null;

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

    const cloud = buildSolidDottedV5Cloud(variant);

    posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.positions), gl.STATIC_DRAW);

    normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.normals), gl.STATIC_DRAW);

    matBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.mats), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locNorm = gl.getAttribLocation(prog, 'aNorm');
    const locMat = gl.getAttribLocation(prog, 'aMat');
    const locProj = gl.getUniformLocation(prog, 'uProj');
    const locModel = gl.getUniformLocation(prog, 'uModel');
    const locTime = gl.getUniformLocation(prog, 'uTime');
    const locDpr = gl.getUniformLocation(prog, 'uDpr');

    // True hardware Z-buffer occlusion & matte opaque dots (zero sparkle / additive blowout)
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    gl.clearColor(0.027, 0.027, 0.031, 1.0); // Exact Hero #070708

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
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(prog);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      const aspect = width / Math.max(1, height);
      // Slightly punchier 48deg perspective accentuates true 3D depth separation
      const proj = mat4Perspective((48 * Math.PI) / 180, aspect, 0.2, 24.0);

      const baseDist = variant === 'hero' ? 5.1 : 4.5;
      const portraitPull = aspect < 1.25 ? (1.25 - aspect) * 3.1 : 0;
      const tz = -(baseDist + portraitPull) + scrollVal * 0.65;

      const rx = Math.cos(elapsedSec * 0.24) * 0.16 - my * 0.28 + scrollVal * 0.26 + 0.1;
      const ry = Math.sin(elapsedSec * 0.3) * 0.28 + mx * 0.38 + scrollVal * 0.62;
      const rz = Math.sin(elapsedSec * 0.16) * 0.05 + scrollVal * 0.08;

      const model = mat4Model(rx, ry, rz, tz, variant === 'hero' ? 1.0 : 1.06);

      gl.uniformMatrix4fv(locProj, false, proj);
      gl.uniformMatrix4fv(locModel, false, model);
      gl.uniform1f(locTime, elapsedSec);
      gl.uniform1f(locDpr, dpr);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
      gl.enableVertexAttribArray(locNorm);
      gl.vertexAttribPointer(locNorm, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
      gl.enableVertexAttribArray(locMat);
      gl.vertexAttribPointer(locMat, 1, gl.FLOAT, false, 0, 0);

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
      if (posBuf) gl.deleteBuffer(posBuf);
      if (normBuf) gl.deleteBuffer(normBuf);
      if (matBuf) gl.deleteBuffer(matBuf);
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
