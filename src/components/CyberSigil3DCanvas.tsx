import React, { useEffect, useRef } from 'react';
import { useReducedMotion, type MotionValue } from 'framer-motion';

interface CyberSigil3DCanvasProps {
  variant?: 'hero' | 'section';
  progress?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  className?: string;
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

// Pure-math WebGL 1.0 SDF raymarched dark fluted relief monoliths + wet reflective floor
// Inspired by volumetric darkroom architectural crimson lighting.
const FRAG_SRC = `
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uVariant; // 0.0 = hero, 1.0 = section

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm2(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  float sdBox(vec3 p, vec3 b) {
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float smax(float a, float b, float k) {
    return -smin(-a, -b, k);
  }

  // Asymmetric row of sculpted 3D fluted dark monoliths with carved arch voids
  float mapRelief(vec3 p) {
    float scaleX = mix(1.0, 0.72, uVariant);
    // Camera looks down +Z with +Y up, so +X is screen-LEFT and -X is screen-RIGHT.
    // Put glowing carved bay on screen-LEFT (+X) behind white ANDREW in Hero.
    float px = mix(p.x, -p.x, uVariant) / scaleX;

    // Far left shadowed pillar group
    float d = sdBox(vec3(px + 2.85, p.y - 0.02, p.z - 2.65), vec3(0.48, 1.15, 0.38));
    // Left stepped monolith with recessed dark arch cavity
    float leftSlab = sdBox(vec3(px + 1.85, p.y - 0.06, p.z - 2.52), vec3(0.62, 1.22, 0.36));
    float leftVoid = sdBox(vec3(px + 1.72, p.y + 0.16, p.z - 2.22), vec3(0.28, 0.62, 0.24));
    leftSlab = smax(leftSlab, -leftVoid, 0.08);
    d = smin(d, leftSlab, 0.08);

    // Inner-left tall fluted column cluster
    float colA = sdBox(vec3(px + 0.88, p.y - 0.12, p.z - 2.38), vec3(0.32, 1.28, 0.32));
    float colB = sdBox(vec3(px + 0.42, p.y - 0.14, p.z - 2.28), vec3(0.22, 1.32, 0.34));
    d = smin(d, smin(colA, colB, 0.05), 0.06);

    // Center deep slot & thin vertical spine divider
    float centerBack = sdBox(vec3(px - 0.04, p.y - 0.08, p.z - 2.78), vec3(0.26, 1.28, 0.28));
    d = smin(d, centerBack, 0.06);

    // Inner-right tall carved column
    float colC = sdBox(vec3(px - 0.44, p.y - 0.10, p.z - 2.30), vec3(0.28, 1.26, 0.34));
    d = smin(d, colC, 0.05);

    // Hero right-center glowing relief block with soft curved carved bay (focal glow)
    float heroBlock = sdBox(vec3(px - 1.62, p.y - 0.05, p.z - 2.36), vec3(0.98, 1.18, 0.38));
    float bayCut = sdBox(vec3(px - 1.56, p.y + 0.02, p.z - 1.98), vec3(0.68, 0.62, 0.22));
    heroBlock = smax(heroBlock, -bayCut, 0.18);
    d = smin(d, heroBlock, 0.09);

    // Far right retreating edge pillars
    float rightEdge = sdBox(vec3(px - 2.92, p.y + 0.18, p.z - 2.66), vec3(0.46, 0.96, 0.36));
    d = smin(d, rightEdge, 0.08);

    // Crisp vertical architectural column fluting (NO blobby horizontal wavy edges in geometry!)
    float vertFlutes = sin(px * 11.5) * 0.012 + sin(px * 25.0 + 0.6) * 0.004;
    float subtleStone = (fbm2(vec2(px * 2.2, p.y * 2.8)) - 0.5) * 0.018;

    return d + vertFlutes * 0.55 + subtleStone;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.008, -0.008);
    return normalize(
      e.xyy * mapRelief(p + e.xyy) +
      e.yyx * mapRelief(p + e.yyx) +
      e.yxy * mapRelief(p + e.yxy) +
      e.xxx * mapRelief(p + e.xxx)
    );
  }

  float calcAO(vec3 p, vec3 n) {
    float occ = 0.0;
    float sca = 1.0;
    for (int i = 1; i <= 4; i++) {
      float h = 0.08 * float(i);
      float d = mapRelief(p + h * n);
      occ += (h - d) * sca;
      sca *= 0.62;
    }
    return clamp(1.0 - 2.9 * occ, 0.10, 1.0);
  }

  vec3 shadeRelief(vec3 p, vec3 n, vec3 v, vec3 lKey, vec3 lFill) {
    float ao = calcAO(p, n);

    // Fine brushed horizontal grain strictly in shading (crisp razor streaks like reference!)
    float fineGrain = fbm2(vec2(p.x * 4.5, p.y * 42.0));
    float microLine = noise2(vec2(p.x * 2.2, p.y * 125.0));
    float streak = smoothstep(0.38, 0.88, fineGrain * 0.65 + microLine * 0.35);
    float rough = mix(0.24, 0.78, fineGrain);

    // Tight dramatic glowing crimson light raking the hero relief slab
    vec3 toKey = lKey - p;
    float dKey = length(toKey);
    vec3 ldKey = toKey / max(dKey, 0.001);
    float attKey = exp(-dKey * dKey * 0.82) / (0.35 + 0.65 * dKey * dKey);
    float ndlKey = max(dot(n, ldKey), 0.0);

    vec3 hKey = normalize(ldKey + v);
    float specKey = pow(max(dot(n, hKey), 0.0), mix(52.0, 14.0, rough));
    float hotCore = exp(-dKey * dKey * 2.15);

    // Quiet secondary deep oxblood rim grazing the opposite dark columns
    vec3 toFill = lFill - p;
    float dFill = length(toFill);
    vec3 ldFill = toFill / max(dFill, 0.001);
    float attFill = exp(-dFill * dFill * 0.95) / (0.55 + 0.8 * dFill * dFill);
    float ndlFill = max(dot(n, ldFill), 0.0);
    vec3 hFill = normalize(ldFill + v);
    float specFill = pow(max(dot(n, hFill), 0.0), 22.0);

    // Pitch-dark obsidian basalt albedo so unlit monoliths vanish into velvet darkness
    vec3 baseAlbedo = mix(vec3(0.018, 0.018, 0.021), vec3(0.095, 0.075, 0.082), streak * 0.45);
    vec3 crimson = vec3(0.95, 0.06, 0.095);
    vec3 hotRed = vec3(1.0, 0.42, 0.16);
    vec3 deepOx = vec3(0.58, 0.04, 0.065);

    vec3 col = baseAlbedo * 0.18 * ao;
    col += (baseAlbedo * 0.55 + crimson * 1.45) * ndlKey * attKey * ao;
    col += mix(crimson, hotRed, 0.68) * specKey * attKey * (1.1 + streak * 0.85);
    col += mix(crimson, hotRed, 0.58) * hotCore * (0.28 + 0.72 * streak) * (0.4 + 0.6 * ao);

    col += (baseAlbedo * 0.25 + deepOx * 0.42) * ndlFill * attFill * ao;
    col += deepOx * specFill * attFill * 0.25;

    // Subtle dark-slate silhouette grazing rim
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.6);
    col += vec3(0.18, 0.11, 0.13) * rim * 0.22 * ao;

    // Dramatic pitch-black fade into top & side void (like darkroom gallery photo)
    float topFade = smoothstep(0.96, 0.18, p.y);
    float edgeFade = smoothstep(3.35, 1.05, abs(p.x));
    return col * topFade * edgeFade;
  }

  vec3 volumetricGlow(vec3 ro, vec3 rd, float maxDist, vec3 lKey, vec3 lFill) {
    float tK = clamp(dot(lKey - ro, rd), 0.0, maxDist);
    vec3 cK = ro + rd * tK;
    float dK2 = dot(cK - lKey, cK - lKey);
    float gK = exp(-dK2 * 1.95) * 0.34;

    float tF = clamp(dot(lFill - ro, rd), 0.0, maxDist);
    vec3 cF = ro + rd * tF;
    float dF2 = dot(cF - lFill, cF - lFill);
    float gF = exp(-dF2 * 2.4) * 0.14;

    return vec3(0.95, 0.08, 0.11) * gK + vec3(0.58, 0.04, 0.07) * gF;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / max(uRes.y, 1.0);
    float aspect = uRes.x / max(uRes.y, 1.0);

    // Camera pulled slightly back & raised slightly so wet reflective floor shows richly below!
    float camZ = mix(-0.48, -1.25, clamp(1.0 - aspect, 0.0, 1.0)) + uScroll * 0.48;
    vec3 ro = vec3(uMouse.x * 0.24, -0.08 - uMouse.y * 0.07 + uScroll * 0.06, camZ);
    vec3 ta = vec3(uMouse.x * 0.08, -0.22, 2.35);

    vec3 ww = normalize(ta - ro);
    vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
    vec3 vv = cross(uu, ww);

    float fov = mix(1.02, 1.22, uVariant);
    vec3 rd = normalize(uv.x * uu + uv.y * vv + fov * ww);

    // Primary incandescent red light positioned behind LEFT-center white ANDREW (maximum contrast
    // for BOTH white ANDREW and crimson Blanc!) and subtle dark oxblood fill on the right.
    float tShift = sin(uTime * 0.34) * 0.18;
    float keyDir = mix(1.0, -1.0, uVariant);
    vec3 lKey = vec3(1.32 * keyDir + tShift + uMouse.x * 0.48, -0.06 - uMouse.y * 0.18, 1.44);
    vec3 lFill = vec3(-1.22 * keyDir - tShift * 0.5 + uMouse.x * 0.24, 0.04, 1.78);

    vec3 bg = vec3(0.027, 0.027, 0.031); // Exact Hero #070708
    vec3 col = bg;

    // 1. Analytical dark wet reflective studio floor plane (raised slightly for rich lower band)
    float floorY = -0.78;
    float tFloor = (floorY - ro.y) / min(rd.y, -0.0001);
    bool canHitFloor = rd.y < -0.001 && tFloor > 0.0 && tFloor < 10.0;

    // 2. Primary SDF raymarch (40 steps max for crisp real 3D geometry & 60fps speed)
    float t = 0.2;
    bool hitRelief = false;
    float maxT = canHitFloor ? tFloor : 5.4;

    for (int i = 0; i < 40; i++) {
      vec3 p = ro + rd * t;
      float d = mapRelief(p);
      if (d < 0.006) {
        hitRelief = true;
        break;
      }
      t += max(d * 0.85, 0.025);
      if (t > maxT) break;
    }

    if (hitRelief) {
      vec3 p = ro + rd * t;
      vec3 n = calcNormal(p);
      col = shadeRelief(p, n, -rd, lKey, lFill);
      col += volumetricGlow(ro, rd, t, lKey, lFill) * 0.72;
    } else if (canHitFloor) {
      vec3 fp = ro + rd * tFloor;
      // Wet textured studio floor micro-roughness perturbation
      float fn1 = fbm2(fp.xz * vec2(4.2, 6.8));
      float fn2 = noise2(fp.xz * vec2(26.0, 42.0));
      vec3 wetN = normalize(vec3((fn1 - 0.5) * 0.18 + (fn2 - 0.5) * 0.06, 1.0, (fn1 - 0.5) * 0.14 + (fn2 - 0.5) * 0.05));

      // Real 1-bounce reflection ray off the wet floor into the sculpted relief
      vec3 refRd = reflect(rd, wetN);
      float rt = 0.06;
      bool refHit = false;
      for (int j = 0; j < 16; j++) {
        vec3 rp = fp + refRd * rt;
        float rdDist = mapRelief(rp);
        if (rdDist < 0.015) {
          refHit = true;
          break;
        }
        rt += max(rdDist * 0.95, 0.045);
        if (rt > 4.2) break;
      }

      vec3 refCol = bg;
      if (refHit) {
        vec3 rp = fp + refRd * rt;
        vec3 rn = calcNormal(rp);
        refCol = shadeRelief(rp, rn, -refRd, lKey, lFill) * 0.85;
      }
      refCol += volumetricGlow(fp, refRd, refHit ? rt : 3.2, lKey, lFill) * 0.9;

      // Grazing Fresnel + specular puddle sheen on asphalt/obsidian floor
      float fresnel = pow(1.0 - max(dot(-rd, wetN), 0.0), 3.6);
      float puddle = smoothstep(0.28, 0.78, fn1);
      float floorSpec = pow(max(dot(reflect(normalize(fp - lKey), wetN), -rd), 0.0), 16.0);
      vec3 wetSparkle = vec3(0.95, 0.14, 0.16) * floorSpec * (0.28 + 0.55 * puddle);

      float floorFade = smoothstep(6.2, 1.2, tFloor);
      col = mix(bg, refCol * (0.34 + 0.66 * fresnel) * (0.55 + 0.65 * puddle) + wetSparkle, floorFade);
      col += volumetricGlow(ro, rd, tFloor, lKey, lFill) * 0.52;
    } else {
      col += volumetricGlow(ro, rd, 4.6, lKey, lFill) * 0.65;
    }

    // Soft top & edge vignette merging seamlessly into #070708
    float vigX = smoothstep(1.08, 0.12, abs(vUv.x - 0.5) * 1.95);
    float vigY = smoothstep(1.05, 0.08, (vUv.y - 0.5) * 2.0);
    col = mix(bg, col, clamp(vigX * vigY, 0.0, 1.0));

    // Subtle filmic tone map + dithering grain (prevents dark red banding)
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
    float grain = (hash21(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.022;
    col = clamp(col + grain, 0.0, 1.0);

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
 * Pure WebGL 1.0 raymarched 3D dark fluted architectural relief stage with
 * volumetric crimson lighting and real 1-bounce wet studio floor reflections.
 * Zero Three.js bundle cost, auto-pauses offscreen, static under reduced motion.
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
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      // Minimal dark atmospheric crimson fallback if WebGL is unavailable
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const drawFallback = () => {
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = '#070708';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.68, h * 0.48, 12, w * 0.68, h * 0.48, w * 0.36);
        grad.addColorStop(0, 'rgba(212, 42, 53, 0.58)');
        grad.addColorStop(1, 'rgba(7, 7, 8, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      };
      drawFallback();
      window.addEventListener('resize', drawFallback, { passive: true });
      return () => window.removeEventListener('resize', drawFallback);
    }

    let vertShader: WebGLShader | null = null;
    let fragShader: WebGLShader | null = null;
    let prog: WebGLProgram | null = null;
    let quadBuf: WebGLBuffer | null = null;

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

    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locRes = gl.getUniformLocation(prog, 'uRes');
    const locTime = gl.getUniformLocation(prog, 'uTime');
    const locMouse = gl.getUniformLocation(prog, 'uMouse');
    const locScroll = gl.getUniformLocation(prog, 'uScroll');
    const locVariant = gl.getUniformLocation(prog, 'uVariant');

    let width = 1;
    let height = 1;
    let visible = true;
    let docVisible = !document.hidden;
    let rafId: number | null = null;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      // Cap resolution at 1x (and soft-cap on ultra-wide) for locked 60fps raymarching
      const rawW = Math.max(1, rect.width);
      const rawH = Math.max(1, rect.height);
      const scale = Math.min(1.0, 1280 / rawW);
      width = Math.max(1, Math.floor(rawW * scale));
      height = Math.max(1, Math.floor(rawH * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const drawFrame = (elapsedSec: number) => {
      if (!prog) return;
      gl.viewport(0, 0, width, height);
      gl.useProgram(prog);

      const scrollVal = progress ? progress.get() : 0;
      const mx = mouseX ? mouseX.get() : 0;
      const my = mouseY ? mouseY.get() : 0;

      gl.uniform2f(locRes, width, height);
      gl.uniform1f(locTime, elapsedSec);
      gl.uniform2f(locMouse, mx, my);
      gl.uniform1f(locScroll, scrollVal);
      gl.uniform1f(locVariant, variant === 'hero' ? 0.0 : 1.0);

      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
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
      if (quadBuf) gl.deleteBuffer(quadBuf);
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
