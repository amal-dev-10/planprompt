"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./motion";

/** Fired by the hero challenge when the visitor guesses: the landscape falls, then settles. */
export const MARKET_FALL_EVENT = "pp:market-fall";

/** Heather, from the brand palette. One flat colour: no gradients, and no red outside status. */
const LINE_COLOR = "#dfd3e6";
/** Seconds from the start of a fall until the surface is calm again. */
const FALL_SECONDS = 5;

/** How far the market has fallen, `s` seconds after the guess: a sharp drop, then a damped recovery. */
function fallAt(s: number) {
  if (s < 0 || s > FALL_SECONDS) return 0;
  if (s < 0.45) return (s / 0.45) ** 2;
  const r = s - 0.45;
  return Math.exp(-r * 1.1) * Math.cos(r * 1.6);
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
 * plain 2D canvas (no 3D library). Decorative only. It stops while off screen,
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
      const py = (x: number, z: number) => horizon + ((1 - heightAt(x, z, t, fall)) * depth) / z;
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
      }
      ctx.globalAlpha = 1;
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
