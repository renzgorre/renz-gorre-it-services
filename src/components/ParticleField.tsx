"use client";

import { useEffect, useRef } from "react";
import { CITIES, HOME, ISLANDS, ISLETS } from "@/data/philippines";

/**
 * One field of light behind the whole page. On load it gathers into the R mark, then opens out into
 * the Philippines, where businesses come online island by island. Between sections it lies flat as a
 * moving grid, and at About it gathers into the mark again.
 *
 * A section places a shape with an empty element: data-field="map" or data-field="logo".
 */

const INTRO_SECONDS = 1.9;
const LIGHT_UP_SECONDS = 6;
const LAT_CENTRE = 12.4;
const LON_CENTRE = 121.9;
const LAT_HALF = 8.2;

const project = (lon: number, lat: number): [number, number] => [
  ((lon - LON_CENTRE) * 0.977) / LAT_HALF,
  (lat - LAT_CENTRE) / LAT_HALF,
];

function insidePolygon(x: number, y: number, polygon: [number, number][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Each island with the box around it, so most points are ruled out without walking its outline. */
const ISLAND_BOXES = ISLANDS.map((outline) => {
  const lons = outline.map(([lon]) => lon);
  const lats = outline.map(([, lat]) => lat);
  return { outline, west: Math.min(...lons), east: Math.max(...lons), south: Math.min(...lats), north: Math.max(...lats) };
});

const isLand = (lon: number, lat: number) =>
  ISLAND_BOXES.some(
    ({ outline, west, east, south, north }) =>
      lon >= west && lon <= east && lat >= south && lat <= north && insidePolygon(lon, lat, outline)
  ) ||
  ISLETS.some(([x, y, rx, ry]) => ((lon - x) / rx) ** 2 + ((lat - y) / ry) ** 2 < 1);

/** The three pieces of LogoMark, on its 58 by 60 grid. */
function insideMark(x: number, y: number) {
  if (y < 0 || y > 60) return false;
  if (x >= 0 && x <= 16) return true;
  if (y <= 36) return x >= 20 && (x <= 40 || Math.hypot(x - 40, y - 18) <= 18);
  return y >= 40 && x >= y - 20 && x <= y - 2;
}

/** Points on the mark's two faces and, for depth, around its edges. */
function markPoint(): [number, number, number] {
  const onEdge = Math.random() < 0.5;
  for (;;) {
    const x = Math.random() * 58;
    const y = Math.random() * 60;
    if (!insideMark(x, y)) continue;
    const nearEdge =
      !insideMark(x - 0.7, y) || !insideMark(x + 0.7, y) || !insideMark(x, y - 0.7) || !insideMark(x, y + 0.7);
    if (onEdge !== nearEdge) continue;
    const z = onEdge ? Math.random() * 2 - 1 : Math.random() < 0.75 ? 1 : -1;
    return [(x - 29) / 34, (30 - y) / 34, z * 0.15];
  }
}

function buildPoints(step: number) {
  const land: [number, number][] = [];
  let row = 0;
  for (let lat = 4.6; lat < 20.7; lat += step * 0.866, row++) {
    for (let lon = 116.9 + (row % 2) * step * 0.5; lon < 126.8; lon += step) {
      if (isLand(lon, lat)) land.push([lon, lat]);
    }
  }
  // Shuffled, so neighbours on the map do not travel together
  for (let i = land.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [land[i], land[j]] = [land[j], land[i]];
  }

  const count = land.length;
  const columns = Math.ceil(Math.sqrt(count * 2.4));
  const rows = Math.ceil(count / columns);
  const map = new Float32Array(count * 3);
  const plane = new Float32Array(count * 3);
  const logo = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);

  land.forEach(([lon, lat], i) => {
    const [x, y] = project(lon, lat);
    map.set([x, y, 0], i * 3);
    plane.set(
      [((i % columns) / (columns - 1) - 0.5) * 7, -0.8, (Math.floor(i / columns) / rows) * 4.4 - 3.3],
      i * 3
    );
    logo.set(markPoint(), i * 3);
    let chance = 0.07;
    for (const [cx, cy, size] of CITIES) {
      chance += size * 0.85 * Math.exp(-((lon - cx) ** 2 + (lat - cy) ** 2) / (0.09 * size + 0.02));
    }
    const homeDistance = Math.hypot(lon - HOME[0], lat - HOME[1]);
    // When it lights up: outwards from Calamba. A value above 1 never does.
    const turn = Math.random() < chance ? Math.min(0.98, homeDistance / 11 + Math.random() * 0.25) : 2;
    seed.set([Math.random(), Math.random(), Math.random(), turn], i * 4);
  });
  return { count, map, plane, logo, seed };
}

const TRACK = 70;
const TRAIL = 34;

/** Connections from Calamba to each city: a faint arc, and a bright signal running along it. */
function buildArcs() {
  const [hx, hy] = project(...HOME);
  const data: number[] = [];
  CITIES.forEach(([lon, lat], c) => {
    const [x, y] = project(lon, lat);
    if (Math.hypot(x - hx, y - hy) < 0.09) return;
    const start = (c * 0.381) % 1;
    for (let i = 0; i < TRACK; i++) data.push(hx, hy, x, y, i / (TRACK - 1), start, 0);
    for (let i = 0; i < TRAIL; i++) data.push(hx, hy, x, y, (i / TRAIL) * 0.22, start, 1);
  });
  return new Float32Array(data);
}

const PLACE = `
precision highp float;
uniform vec3 uShape;
uniform vec3 uView;
uniform vec2 uTurn;
uniform vec2 uPointer;
uniform float uAspect, uTime, uLit, uDpr, uAlpha;
uniform vec3 uPoint, uPointLit, uPointFace, uPointEdge;
varying vec4 vColor;
vec3 turn(vec3 p) {
  float a = uTurn.x * (1.0 - uShape.y * 0.8), b = uTurn.y * (1.0 - uShape.y * 0.8);
  p = vec3(p.x * cos(a) + p.z * sin(a), p.y, p.z * cos(a) - p.x * sin(a));
  return vec3(p.x, p.y * cos(b) - p.z * sin(b), p.z * cos(b) + p.y * sin(b));
}
float depth(vec3 p) { return max(0.25, 1.0 - p.z * 0.36); }
vec2 place(vec3 p) { return vec2(p.x / uAspect, p.y) * uView.z / depth(p) + uView.xy; }
`;

const POINT_SHADER = `${PLACE}
attribute vec3 aMap, aPlane, aLogo;
attribute vec4 aSeed;
void main() {
  float moving = clamp(1.0 - max(max(uShape.x, uShape.y), uShape.z), 0.0, 1.0);
  vec3 p = aMap * uShape.x + aPlane * uShape.y + aLogo * uShape.z;
  p.y += uShape.y * (sin(aPlane.x * 1.5 + uTime * 0.5) * 0.09 + sin(aPlane.z * 2.1 - uTime * 0.4) * 0.08);
  p += (aSeed.xyz - 0.5) * moving * vec3(2.2, 1.5, 1.8);
  p = turn(p);
  vec2 s = place(p);

  vec2 away = (s - uPointer) * vec2(uAspect, 1.0);
  float near = smoothstep(0.2, 0.0, length(away)) * (1.0 - uShape.y);
  s += normalize(away + 0.0001) * near * 0.03 / vec2(uAspect, 1.0);

  float on = smoothstep(aSeed.w, aSeed.w + 0.02, uLit) * uShape.x;
  float flash = on * (1.0 - smoothstep(aSeed.w + 0.02, aSeed.w + 0.12, uLit));
  float shimmer = 0.82 + 0.18 * sin(uTime * (0.8 + aSeed.x * 1.6) + aSeed.y * 6.28);
  // The mark's edges take the stronger colour, its faces the lighter one
  float side = 1.0 - step(0.149, abs(aLogo.z));
  vec3 resting = mix(uPoint, mix(uPointFace, uPointEdge, side), uShape.z);
  vec3 color = mix(resting, uPointLit, max(on, near * 0.9));
  float alpha = uShape.x * 0.85 + uShape.y * 0.55 + uShape.z * 0.9 + moving * 0.45;
  vColor = vec4(color, mix(alpha, 1.0, on) * shimmer * uAlpha);

  gl_Position = vec4(s, 0.0, 1.0);
  float size = mix(2.5 + uShape.z * 0.3, 3.7, on) + flash * 3.5 + near * 1.4;
  gl_PointSize = size * uDpr / depth(p);
}`;

const ARC_SHADER = `${PLACE}
attribute vec4 aEnds;
attribute vec3 aRun;
void main() {
  float t = aRun.z > 0.5 ? fract(uTime * 0.16 + aRun.y) * 1.25 - aRun.x : aRun.x;
  float length_ = distance(aEnds.xy, aEnds.zw);
  vec3 p = turn(vec3(mix(aEnds.xy, aEnds.zw, t), sin(3.14159 * t) * length_ * 0.55));
  float reached = smoothstep(0.35, 0.75, uLit) * smoothstep(0.7, 1.0, uShape.x);
  float visible = step(0.0, t) * step(t, 1.0);
  float strength = aRun.z > 0.5 ? 1.0 - aRun.x / 0.22 : 0.42;
  vColor = vec4(uPointLit, strength * visible * reached * uAlpha);
  gl_Position = vec4(place(p), 0.0, 1.0);
  gl_PointSize = (aRun.z > 0.5 ? 1.6 + 2.2 * strength : 1.4) * uDpr / depth(p);
}`;

const DOT_SHADER = `
precision mediump float;
varying vec4 vColor;
void main() {
  float a = smoothstep(0.5, 0.22, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`;

function createProgram(gl: WebGLRenderingContext, vertex: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, DOT_SHADER]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      console.error("Particle field shader:", gl.getShaderInfoLog(shader));
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

/** Each shader colour and the variable in globals.css it comes from. */
const COLORS = {
  uPoint: "--point",
  uPointLit: "--point-lit",
  uPointFace: "--point-face",
  uPointEdge: "--point-edge",
};

const UNIFORMS = [...Object.keys(COLORS), "uShape", "uView", "uTurn", "uPointer", "uAspect", "uTime", "uLit", "uDpr", "uAlpha"];

/** A CSS colour to three numbers from 0 to 1. The build shortens colours (#ffffff to #fff), so a canvas reads them. */
function toRgb(color: string) {
  const context = document.createElement("canvas").getContext("2d")!;
  context.fillStyle = color.trim();
  return [1, 3, 5].map((i) => parseInt((context.fillStyle as string).slice(i, i + 2), 16) / 255);
}

interface Attribute {
  name: string;
  size: number;
  buffer: WebGLBuffer;
  stride?: number;
  offset?: number;
}

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = buildPoints(window.innerWidth < 768 ? 0.074 : 0.056);
    const arcs = buildArcs();

    const upload = (data: Float32Array) => {
      const buffer = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    };
    const arcBuffer = upload(arcs);
    const layers = [
      {
        program: createProgram(gl, POINT_SHADER),
        count: points.count,
        attributes: [
          { name: "aMap", size: 3, buffer: upload(points.map) },
          { name: "aPlane", size: 3, buffer: upload(points.plane) },
          { name: "aLogo", size: 3, buffer: upload(points.logo) },
          { name: "aSeed", size: 4, buffer: upload(points.seed) },
        ],
      },
      {
        program: createProgram(gl, ARC_SHADER),
        count: arcs.length / 7,
        attributes: [
          { name: "aEnds", size: 4, buffer: arcBuffer, stride: 28, offset: 0 },
          { name: "aRun", size: 3, buffer: arcBuffer, stride: 28, offset: 16 },
        ],
      },
    ].map(({ program, count, attributes }: { program: WebGLProgram; count: number; attributes: Attribute[] }) => ({
      program,
      count,
      uniforms: Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])),
      attributes: attributes.map((a) => ({ ...a, location: gl.getAttribLocation(program, a.name) })),
    }));
    gl.enable(gl.BLEND);

    const mapAnchor = document.querySelector('[data-field="map"]');
    const logoAnchor = document.querySelector('[data-field="logo"]');
    // [map, plane, logo]: what the points form, and whose position they take
    const shape = [0, 0, 0];
    const place = [1, 0, 0];
    const pointer = { x: 9, y: 9, turnX: 0, turnY: 0 };
    const playIntro = !still && window.scrollY < window.innerHeight * 0.4;
    let time = 0;
    let last = 0;
    let frame = 0;
    let dpr = 1;

    const style = getComputedStyle(document.documentElement);
    const colors = Object.entries(COLORS).map(
      ([uniform, name]): [string, number[]] => [uniform, toRgb(style.getPropertyValue(name))]
    );
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const measure = (anchor: Element | null) => {
      const rect = anchor?.getBoundingClientRect();
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!rect) return { seen: 0, view: [0, 0, 1] };
      const overlap = Math.min(rect.bottom, height) - Math.max(rect.top, 0);
      const centre = Math.max(-1.5, Math.min(2.5, (rect.top + rect.height / 2) / height));
      return {
        seen: smooth((overlap / Math.min(rect.height, height) - 0.05) / 0.3),
        view: [((rect.left + rect.width / 2) / width) * 2 - 1, 1 - centre * 2, rect.height / height],
      };
    };

    const draw = (delta: number) => {
      time += delta;
      const map = measure(mapAnchor);
      const logo = measure(logoAnchor);
      const target = [map.seen, Math.max(0, 1 - map.seen - logo.seen), logo.seen];
      const intro = playIntro && time < INTRO_SECONDS;
      const wanted = intro ? [0, 0, 1] : target;
      const follow = still ? 1 : 1 - Math.exp(-delta * (intro ? 3.2 : 2.6));
      for (let i = 0; i < 3; i++) {
        shape[i] += (wanted[i] - shape[i]) * follow;
        place[i] += ((intro ? [1, 0, 0] : target)[i] - place[i]) * follow;
      }
      const view = [0, 1, 2].map((i) => map.view[i] * place[0] + [0, 0, 1][i] * place[1] + logo.view[i] * place[2]);
      // In the opening the mark borrows the map's place, and is kept smaller to stay clear of the headline
      view[2] *= 1 - 0.36 * shape[2] * place[0];
      const ease = 1 - Math.exp(-delta * 4);
      const inside = pointer.x < 5;
      pointer.turnX += ((inside ? pointer.x * 0.32 : 0) - pointer.turnX) * ease;
      pointer.turnY += ((inside ? -pointer.y * 0.18 : 0) - pointer.turnY) * ease;
      const sway = still ? 0 : Math.sin(time * 0.45) * (0.16 + shape[2] * 0.3);
      const lit = still ? 1 : smooth((time - (playIntro ? INTRO_SECONDS + 0.5 : 0)) / LIGHT_UP_SECONDS);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      for (const { program, count, uniforms, attributes } of layers) {
        gl.useProgram(program);
        const at = (name: string) => uniforms[name];
        gl.uniform3f(at("uShape"), shape[0], shape[1], shape[2]);
        gl.uniform3f(at("uView"), view[0], view[1], view[2]);
        gl.uniform2f(at("uTurn"), pointer.turnX + sway, pointer.turnY + 0.12);
        gl.uniform2f(at("uPointer"), pointer.x, pointer.y);
        for (const [name, [r, g, b]] of colors) gl.uniform3f(at(name), r, g, b);
        gl.uniform1f(at("uAspect"), canvas.width / canvas.height);
        gl.uniform1f(at("uTime"), time);
        gl.uniform1f(at("uLit"), lit);
        gl.uniform1f(at("uDpr"), dpr * (canvas.clientHeight > 1000 ? 1.25 : 1));
        gl.uniform1f(at("uAlpha"), still ? 1 : smooth(time / 0.8));
        for (const { location, size, buffer, stride = 0, offset = 0 } of attributes) {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
        }
        gl.drawArrays(gl.POINTS, 0, count);
      }
    };

    const tick = (now: number) => {
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      draw(delta);
      frame = requestAnimationFrame(tick);
    };
    const drawOnce = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(0));
    };
    const onResize = () => {
      resize();
      if (still) drawOnce();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    const onLeave = () => {
      pointer.x = 9;
      pointer.y = 9;
    };

    resize();
    window.addEventListener("resize", onResize);
    if (still) {
      window.addEventListener("scroll", drawOnce, { passive: true });
      drawOnce();
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", drawOnce);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full" />;
}
