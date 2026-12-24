"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./motion";

/** Fired by the hero challenge when the visitor guesses: the landscape falls, then settles. */
export const MARKET_FALL_EVENT = "pp:market-fall";

/** Heather, from the brand palette. No gradients, and no red outside status. */
const LINE_COLOR = "#dfd3e6";
/** Brand gold, for the small lights that run along the ridges. */
const LIGHT_COLOR = "#cd8f26";
/** `row`: 0 is the far ridge, 1 the nearest. `every`: seconds per lap. `offset`: where in the lap it starts. */
const LIGHTS = [
  { row: 0.4, every: 11, offset: 0.55 },
  { row: 0.56, every: 9, offset: 0.1 },
  { row: 0.7, every: 7.5, offset: 0.75 },
  { row: 0.82, every: 8.5, offset: 0.35 },
  { row: 0.93, every: 6.5, offset: 0 },
];
/** Length of a light's tail, as a share of the width. */
const TAIL = 0.16;
/** When the waves start to rise, in seconds: just before the title moves (--move in globals.css). */
const RISE_AT = 1.2;
/** Seconds from the start of a fall until the surface is calm again. */
const FALL_SECONDS = 5;

/** How far the market has fallen, `s` seconds after the guess: a sharp drop, then a damped recovery. */
function fallAt(s: number) {
  if (s < 0 || s > FALL_SECONDS) return 0;
  if (s < 0.45) return (s / 0.45) ** 2;
  const r = s - 0.45;
  return Math.exp(-r * 1.1) * Math.cos(r * 1.6);
}

/**
 * How much of its full height the surface has, `s` seconds into the page. It starts
 * flat, then a swell sweeps from right to left with the title, overshoots and settles.
 * `across` is 0 at the left edge and 1 at the right.
 */
function riseAt(across: number, s: number) {
  const r = s - RISE_AT - (1 - across) * 0.7;
  if (r <= 0) return 0;
  return 1 - Math.exp(-r * 2) * Math.cos(r * 3.5);
}

/** Surface height at a point. `fall` tips the right side down, like a chart line, and roughens it. */
function heightAt(x: number, z: number, t: number, fall: number) {
  const calm =
    0.2 * Math.sin(x * 1.1 + z * 0.6 + t * 0.28) +
    0.13 * Math.sin(x * 2.3 + z * 1.3 - t * 0.2) +
    0.06 * Math.sin(x * 4.1 + z * 2.1 + t * 0.34);
  if (fall === 0) return calm;
  const side = Math.min(1, Math.max(0, (x / z + 0.9) / 1.6));
  return calm - fall * (0.15 + 0.75 * side) + fall * 0.09 * Math.sin(x * 9 + z * 5);
}

/**
 * The general hero's background: a wireframe surface in perspective, drawn on a
 * plain 2D canvas (no 3D library). It rises as the title moves into place, and
 * small gold lights run along its ridges. Decorative only. It stops while off screen,
 * draws less on phones, and is a still picture with reduced motion.
 */
export function HeroLandscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let small = false;
    let frame = 0;
    let onScreen = true;
    let lastDraw = 0;
    let fellAt = -Infinity;
    const startedAt = performance.now();
    // Where the camera is, and where the mouse wants it (-1 to 1)
    let camera = 0;
    let cameraTarget = 0;

    function draw(now: number) {
      if (!ctx) return;
      const t = now / 1000;
      const fall = fallAt((now - fellAt) / 1000);
      camera += (cameraTarget - camera) * 0.04;

      const rows = small ? 15 : 26;
      const cols = small ? 28 : 64;
      const scale = Math.max(width / 2, 420);
      const edge = width / 2 / scale + 0.05;
      const horizon = height * 0.36;
      const depth = height * 0.66;
      const px = (x: number, z: number) => width / 2 + (x / z) * scale - (camera * 26) / z;
      const since = reduced ? Infinity : (now - startedAt) / 1000;
      const rising = since < 6;
      const py = (x: number, z: number) => {
        const rise = rising ? riseAt(Math.min(1, Math.max(0, px(x, z) / width)), since) : 1;
        return horizon + ((1 - heightAt(x, z, t, fall) * rise) * depth) / z;
      };
      // Rows bunch up towards the horizon, as they would in perspective.
      const zAt = (i: number) => 0.95 + 5.5 * (1 - i / (rows - 1)) ** 1.6;

      ctx.clearRect(0, 0, width, height);
      ctx.lineJoin = "round";

      ctx.strokeStyle = LINE_COLOR;

      const step = small ? 0.5 : 0.3;
      const reach = edge * zAt(0);
      const first = -Math.ceil(reach / step) * step;

      // Far to near. Each ridge wipes what's behind it, so the surface looks solid.
      for (let i = 0; i < rows; i++) {
        const z = zAt(i);
        const near = i / (rows - 1);

        // Lines running to the horizon, from the previous ridge to this one
        if (i > 0) {
          const back = zAt(i - 1);
          ctx.globalAlpha = 0.16;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          for (let x = first; x <= reach; x += step) {
            ctx.moveTo(px(x, back), py(x, back));
            ctx.lineTo(px(x, z), py(x, z));
          }
          ctx.stroke();
        }

        const ridge = new Path2D();
        for (let c = 0; c <= cols; c++) {
          const x = (-edge + (2 * edge * c) / cols) * z;
          if (c === 0) ridge.moveTo(px(x, z), py(x, z));
          else ridge.lineTo(px(x, z), py(x, z));
        }
        const under = new Path2D(ridge);
        under.lineTo(width * 2, height * 3);
        under.lineTo(-width, height * 3);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "destination-out";
        ctx.fill(under);
        ctx.globalCompositeOperation = "source-over";

        ctx.globalAlpha = 0.08 + 0.34 * near;
        ctx.lineWidth = 0.6 + 0.9 * near;
        ctx.stroke(ridge);

        // Drawn with their own ridge, so nearer hills hide them.
        if (since > RISE_AT + 0.6 && !reduced) {
          for (const light of LIGHTS) {
            // Single-column layout: the far ridges sit right behind the text.
            if (width < 1024 && light.row < 0.65) continue;
            if (Math.round(light.row * (rows - 1)) === i) drawLight(light, z, since - RISE_AT - 0.6);
          }
        }
      }
      ctx.globalAlpha = 1;

      /** A gold light with a fading tail, running left to right along the ridge at depth `z`. */
      function drawLight(light: (typeof LIGHTS)[number], z: number, s: number) {
        if (!ctx) return;
        const head = ((s / light.every + light.offset) % 1) * (1 + TAIL);
        const at = (u: number) => (-edge + 2 * edge * u) * z;
        const parts = 14;
        const fadeIn = Math.min(1, s / 0.8);
        ctx.strokeStyle = LIGHT_COLOR;
        ctx.lineWidth = 1 + 1.2 * light.row;
        for (let p = 0; p < parts; p++) {
          const a = at(head - TAIL * (1 - p / parts));
          const b = at(head - TAIL * (1 - (p + 1) / parts));
          ctx.globalAlpha = fadeIn * ((p + 1) / parts) ** 2;
          ctx.beginPath();
          ctx.moveTo(px(a, z), py(a, z));
          ctx.lineTo(px(b, z), py(b, z));
          ctx.stroke();
        }
        ctx.globalAlpha = fadeIn;
        ctx.fillStyle = LIGHT_COLOR;
        ctx.beginPath();
        ctx.arc(px(at(head), z), py(at(head), z), 1.2 + 1.6 * light.row, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = LINE_COLOR;
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      small = width < 768;
      const ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(reduced ? 0 : performance.now());
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      // 30 frames a second is plenty for a slow drift, and saves phone battery.
      if (small && now - lastDraw < 32) return;
      lastDraw = now;
      draw(now);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (onScreen && !reduced) frame = requestAnimationFrame(loop);
    }

    const onFall = () => {
      fellAt = performance.now();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "mouse") cameraTarget = (e.clientX / window.innerWidth) * 2 - 1;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(canvas);
    if (!reduced) {
      window.addEventListener(MARKET_FALL_EVENT, onFall);
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener(MARKET_FALL_EVENT, onFall);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-landscape absolute inset-x-0 top-0 h-[29rem] w-full lg:h-full" />;
}
