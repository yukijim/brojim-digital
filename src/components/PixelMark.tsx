"use client";

import { useEffect, useRef } from "react";
import { PALETTE, ROWS } from "@/lib/logoPixels";

type Pixel = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; delay: number; color: string };

const COLS = ROWS[0].length;
const DURATION = 1500;
const PUSH_RADIUS = 70;

/**
 * The BD monogram built from loose pixels. They start scattered across the hero and
 * settle into the logo once; after that they only move when the pointer pushes them.
 * The canvas fills the nearest positioned ancestor, `slot` marks where the logo lands.
 */
export default function PixelMark({ className = "" }: { className?: string }) {
  const slot = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const slotEl = slot.current;
    const host = canvas?.offsetParent as HTMLElement | null | undefined;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !slotEl || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    const pixels: Pixel[] = [];
    let cell = 8;
    let width = 0;
    let height = 0;
    let frame = 0;
    let start = 0;
    let assembled = reduced;

    const layout = () => {
      const h = host.getBoundingClientRect();
      const s = slotEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = h.width;
      height = h.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = s.width / COLS;
      const ox = s.left - h.left;
      const oy = s.top - h.top;

      const fresh = pixels.length === 0;
      let i = 0;
      ROWS.forEach((row, r) => {
        for (let c = 0; c < COLS; c++) {
          if (row[c] === ".") continue;
          const hx = ox + c * cell;
          const hy = oy + r * cell;
          if (fresh) {
            pixels.push({
              hx,
              hy,
              x: reduced ? hx : Math.random() * width,
              y: reduced ? hy : Math.random() * height,
              vx: 0,
              vy: 0,
              // Right-hand pixels land first, so the loose left edge of the logo settles last.
              delay: (1 - c / COLS) * 500 + Math.random() * 250,
              color: PALETTE[row.charCodeAt(c) - 97],
            });
          } else {
            const p = pixels[i++];
            p.hx = hx;
            p.hy = hy;
            if (assembled) {
              p.x = hx;
              p.y = hy;
            }
          }
        }
      });
    };

    const draw = (now: number) => {
      if (!start) start = now;
      const t = now - start;
      const size = cell * 0.86;
      let moving = false;
      ctx.clearRect(0, 0, width, height);

      for (const p of pixels) {
        let { x, y } = p;
        if (!assembled) {
          const k = Math.min(Math.max((t - p.delay) / DURATION, 0), 1);
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          x = p.x + (p.hx - p.x) * e;
          y = p.y + (p.hy - p.y) * e;
          ctx.globalAlpha = 0.35 + 0.65 * e;
        } else {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < PUSH_RADIUS && d > 0) {
            const f = (1 - d / PUSH_RADIUS) * 2.4;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          p.vx = (p.vx + (p.hx - p.x) * 0.05) * 0.84;
          p.vy = (p.vy + (p.hy - p.y) * 0.05) * 0.84;
          p.x += p.vx;
          p.y += p.vy;
          x = p.x;
          y = p.y;
          if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02) moving = true;
        }
        ctx.fillStyle = p.color;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;

      if (!assembled) {
        moving = true;
        if (t > DURATION + 750) {
          assembled = true;
          for (const p of pixels) {
            p.x = p.hx;
            p.y = p.hy;
          }
        }
      }
      frame = moving ? requestAnimationFrame(draw) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      const h = host.getBoundingClientRect();
      pointer.x = e.clientX - h.left;
      pointer.y = e.clientY - h.top;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      wake();
    };

    const observer = new ResizeObserver(() => {
      layout();
      wake();
    });
    observer.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      observer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
      <div ref={slot} aria-hidden className={className} style={{ aspectRatio: `${COLS} / ${ROWS.length}` }} />
    </>
  );
}
