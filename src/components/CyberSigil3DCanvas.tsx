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

interface BladeSpec {
  p: [V3, V3, V3, V3];
  maxWidth: number;
  twistEnd: number;
  mat: number; // 0.0 = dark gunmetal steel, 1.0 = muted metallic oxblood
  segs?: number;
  taperPow?: number;
}

interface GeoBuffers {
  positions: number[];
  normals: number[];
  mats: number[];
  indices: number[];
}

/**
 * Builds a sleek, razor-tapered diamond-beveled calligraphic blade along a 3D Bezier curve.
 * Uses crisp per-facet vertex strips (4 bevel faces: FL, FR, BR, BL) so the raised central
 * ridge catches restrained gunmetal / oxblood highlights without heavy 3D bulk.
 */
function appendBeveledBlade(geo: GeoBuffers, spec: BladeSpec) {
  const segs = spec.segs ?? 56;
  const taperPow = spec.taperPow ?? 1.42;
  const { p, maxWidth, twistEnd, mat } = spec;

  const centers: V3[] = [];
  const tangents: V3[] = [];
  const eps = 0.0025;

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    centers.push(evalCubic(p[0], p[1], p[2], p[3], u));
    const pNext = evalCubic(p[0], p[1], p[2], p[3], Math.min(1, u + eps));
    const pPrev = evalCubic(p[0], p[1], p[2], p[3], Math.max(0, u - eps));
    tangents.push(v3.norm(v3.sub(pNext, pPrev)));
  }

  // Parallel-transport frames with a crisp front-facing bias so blades stay sleek on screen
  const frameN: V3[] = [];
  const refZ: V3 = [0, 0, 1];
  const n0 = v3.norm(v3.cross(tangents[0], refZ));
  frameN.push(n0);

  for (let i = 1; i <= segs; i++) {
    const prevN = frameN[i - 1];
    const t = tangents[i];
    const proj = v3.sub(prevN, v3.scale(t, v3.dot(prevN, t)));
    frameN.push(v3.norm(proj));
  }

  // Build rings of 4 diamond points: [topRidge, rightEdge, bottomRidge, leftEdge]
  const rings: [V3, V3, V3, V3][] = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const c = centers[i];
    const T = tangents[i];
    const twist = (u - 0.5) * twistEnd;
    const side = rotAxis(frameN[i], T, twist); // Blade width axis
    const up = v3.norm(v3.cross(side, T)); // Bevel ridge thickness axis

    // Sharp calligraphic needle taper: 0 at tips, sleek swell in middle
    const w = maxWidth * Math.pow(Math.sin(Math.PI * u), taperPow);
    const h = w * 0.34;

    const topRidge = v3.add(c, v3.scale(up, h));
    const rightEdge = v3.add(c, v3.scale(side, w));
    const bottomRidge = v3.add(c, v3.scale(up, -h));
    const leftEdge = v3.add(c, v3.scale(side, -w));

    rings.push([topRidge, rightEdge, bottomRidge, leftEdge]);
  }

  // Emit 4 crisp faceted strips with independent normals for razor bevel ridge contrast
  const facePairs: [number, number][] = [
    [0, 1], // Front-right bevel
    [1, 2], // Back-right bevel
    [2, 3], // Back-left bevel
    [3, 0], // Front-left bevel
  ];

  for (const [ia, ib] of facePairs) {
    for (let i = 0; i < segs; i++) {
      const a0 = rings[i][ia];
      const b0 = rings[i][ib];
      const a1 = rings[i + 1][ia];
      const b1 = rings[i + 1][ib];

      const e1 = v3.sub(b0, a0);
      const e2 = v3.sub(a1, a0);
      const n = v3.norm(v3.cross(e2, e1));

      const base = geo.positions.length / 3;
      geo.positions.push(
        a0[0], a0[1], a0[2],
        b0[0], b0[1], b0[2],
        b1[0], b1[1], b1[2],
        a1[0], a1[1], a1[2]
      );
      for (let k = 0; k < 4; k++) {
        geo.normals.push(n[0], n[1], n[2]);
        geo.mats.push(mat);
      }
      geo.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
}

/**
 * Minimal, deliberately asymmetric 8-blade cybersigilism composition.
 * Generous black negative space around ANDREW / Blanc; zero 4-point Gemini stars.
 */
function buildMinimalBeveledSigil(variant: 'hero' | 'section'): GeoBuffers {
  const geo: GeoBuffers = { positions: [], normals: [], mats: [], indices: [] };
  const s = variant === 'hero' ? 1.0 : 0.82;

  const blades: BladeSpec[] = [
    // 1. Primary sweeping Upper-Left dark gunmetal wing (curves cleanly above ANDREW)
    {
      p: [
        [0, 0.04 * s, 0],
        [-0.75 * s, 0.48 * s, 0.16 * s],
        [-1.78 * s, 0.92 * s, 0.22 * s],
        [-2.95 * s, 1.05 * s, 0.04 * s],
      ],
      maxWidth: 0.074 * s,
      twistEnd: 0.42,
      mat: 0.0,
      taperPow: 1.38,
    },
    // 2. Primary sweeping Lower-Right dark gunmetal wing (curves cleanly below Blanc)
    {
      p: [
        [0, -0.04 * s, 0],
        [0.78 * s, -0.44 * s, -0.14 * s],
        [1.82 * s, -0.84 * s, -0.2 * s],
        [2.92 * s, -0.94 * s, -0.04 * s],
      ],
      maxWidth: 0.074 * s,
      twistEnd: -0.42,
      mat: 0.0,
      taperPow: 1.38,
    },
    // 3. Lighter Upper-Right counter-wing
    {
      p: [
        [0, 0.02 * s, -0.06 * s],
        [0.85 * s, 0.38 * s, -0.12 * s],
        [1.88 * s, 0.82 * s, -0.16 * s],
        [2.88 * s, 0.92 * s, -0.02 * s],
      ],
      maxWidth: 0.046 * s,
      twistEnd: 0.32,
      mat: 0.0,
      taperPow: 1.48,
    },
    // 4. Lighter Lower-Left counter-wing
    {
      p: [
        [0, -0.02 * s, 0.06 * s],
        [-0.82 * s, -0.42 * s, 0.12 * s],
        [-1.84 * s, -0.86 * s, 0.16 * s],
        [-2.84 * s, -0.98 * s, 0.02 * s],
      ],
      maxWidth: 0.046 * s,
      twistEnd: -0.32,
      mat: 0.0,
      taperPow: 1.48,
    },
    // 5. Delicate barbed spur hooking upward off Upper-Left elbow
    {
      p: [
        [-1.52 * s, 0.8 * s, 0.2 * s],
        [-1.44 * s, 0.98 * s, 0.14 * s],
        [-1.4 * s, 1.18 * s, 0.06 * s],
        [-1.42 * s, 1.38 * s, -0.02 * s],
      ],
      maxWidth: 0.034 * s,
      twistEnd: 0.28,
      mat: 0.0,
      segs: 32,
      taperPow: 1.32,
    },
    // 6. Delicate barbed spur hooking downward off Lower-Right elbow
    {
      p: [
        [1.56 * s, -0.74 * s, -0.18 * s],
        [1.5 * s, -0.94 * s, -0.12 * s],
        [1.45 * s, -1.14 * s, -0.04 * s],
        [1.44 * s, -1.34 * s, 0.04 * s],
      ],
      maxWidth: 0.034 * s,
      twistEnd: -0.28,
      mat: 0.0,
      segs: 32,
      taperPow: 1.32,
    },
    // 7. Ultra-slender diagonal metallic oxblood needle across center
    {
      p: [
        [-2.85 * s, -0.28 * s, -0.08 * s],
        [-0.9 * s, -0.05 * s, 0.12 * s],
        [0.9 * s, 0.05 * s, -0.12 * s],
        [2.88 * s, 0.26 * s, 0.08 * s],
      ],
      maxWidth: 0.03 * s,
      twistEnd: 0.36,
      mat: 1.0,
      taperPow: 1.35,
    },
    // 8. Razor-fine vertical metallic oxblood spine behind portrait
    {
      p: [
        [-0.03 * s, 1.48 * s, -0.08 * s],
        [0.02 * s, 0.45 * s, 0.08 * s],
        [-0.02 * s, -0.45 * s, -0.08 * s],
        [0.04 * s, -1.48 * s, 0.06 * s],
      ],
      maxWidth: 0.024 * s,
      twistEnd: -0.24,
      mat: 1.0,
      taperPow: 1.3,
    },
  ];

  for (const blade of blades) {
    appendBeveledBlade(geo, blade);
  }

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
  attribute float aMat;

  uniform mat4 uProj;
  uniform mat4 uModel;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vMat;

  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(uModel[0].xyz, uModel[1].xyz, uModel[2].xyz) * aNorm);
    vMat = aMat;
    gl_Position = uProj * wp;
  }
`;

// Quiet, understated moody dark-gunmetal & deep oxblood bevel shader
const FRAG_SRC = `
  precision highp float;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying float vMat;

  uniform float uTime;

  void main() {
    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(-vWorldPos);
    // Double-sided normal flip so razor-thin facets never turn pitch-black from grazing angles
    if (dot(N, V) < 0.0) N = -N;

    float shift = sin(uTime * 0.25) * 0.14;
    vec3 L1 = normalize(vec3(-0.45 + shift, 0.72, 0.58));
    vec3 L2 = normalize(vec3(0.65, -0.42, 0.52));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);

    vec3 H1 = normalize(L1 + V);
    float spec = pow(max(dot(N, H1), 0.0), 22.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

    // Material 0: Brushed dark-gunmetal steel (#16181d core -> #888e9c soft ridge)
    vec3 gunmetal = vec3(0.086, 0.094, 0.114)
      + vec3(0.36, 0.39, 0.44) * diff1
      + vec3(0.14, 0.15, 0.18) * diff2
      + vec3(0.55, 0.58, 0.65) * spec * 0.65
      + vec3(0.28, 0.3, 0.35) * fresnel * 0.42;

    // Material 1: Deep muted metallic oxblood (#5c0b11 -> #d42a35)
    vec3 oxblood = vec3(0.26, 0.032, 0.048)
      + vec3(0.58, 0.11, 0.15) * diff1
      + vec3(0.2, 0.03, 0.05) * diff2
      + vec3(0.92, 0.45, 0.48) * spec * 0.5
      + vec3(0.75, 0.16, 0.2) * fresnel * 0.36;

    vec3 col = mix(gunmetal, oxblood, vMat);

    // Gentle distance fade into #070708
    float dist = length(vWorldPos);
    float fog = smoothstep(9.2, 4.6, dist);
    col = mix(vec3(0.027, 0.027, 0.031), col, clamp(fog, 0.32, 1.0));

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
 * Minimal, understated 8-blade beveled cybersigilism renderer in pure WebGL 1.0.
 * Zero Three.js dependency, generous black breathing room, subtle 3D parallax tilt.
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
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(140, 146, 160, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.22);
        ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.92, h * 0.78);
        ctx.moveTo(w * 0.92, h * 0.22);
        ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.08, h * 0.78);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(212, 42, 53, 0.72)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.56);
        ctx.lineTo(w * 0.94, h * 0.44);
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

    const geo = buildMinimalBeveledSigil(variant);
    const indexCount = geo.indices.length;

    posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.positions), gl.STATIC_DRAW);

    normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.normals), gl.STATIC_DRAW);

    matBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, matBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.mats), gl.STATIC_DRAW);

    idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(geo.indices), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locNorm = gl.getAttribLocation(prog, 'aNorm');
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
      const proj = mat4Perspective((40 * Math.PI) / 180, aspect, 0.2, 24.0);

      // Gentle framing pullback on portrait mobile
      const baseDist = variant === 'hero' ? 5.6 : 4.95;
      const portraitPull = aspect < 1.25 ? (1.25 - aspect) * 4.2 : 0;
      const tz = -(baseDist + portraitPull) + scrollVal * 0.4;

      // Subtle, restrained 3D tilt (not loud spinning CGI)
      const rx = Math.cos(elapsedSec * 0.22) * 0.06 - my * 0.11 + scrollVal * 0.09;
      const ry = Math.sin(elapsedSec * 0.26) * 0.09 + mx * 0.14 + scrollVal * 0.22;
      const rz = Math.sin(elapsedSec * 0.14) * 0.025 + scrollVal * 0.03;

      const model = mat4Model(rx, ry, rz, tz, variant === 'hero' ? 1.0 : 1.04);

      gl.uniformMatrix4fv(locProj, false, proj);
      gl.uniformMatrix4fv(locModel, false, model);
      gl.uniform1f(locTime, elapsedSec);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
      gl.enableVertexAttribArray(locNorm);
      gl.vertexAttribPointer(locNorm, 3, gl.FLOAT, false, 0, 0);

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
    drawFrame(0.6);

    const onResize = () => {
      resize();
      if (reduced) drawFrame(0.6);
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
