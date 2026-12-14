import { useEffect, useRef } from "react";

// The hero's live background: a field of points that breathes with slow interfering waves, with signals running
// along it and points that brighten around the pointer. Drawn on one canvas, in the theme's ink and accent colours
// (read from the CSS variables of the section it sits in). Decorative: aria-hidden, behind the content.
// It only animates while on screen and the tab is visible; with reduced motion it draws a single still frame.
// Fades out towards the bottom and the edges, so it never sits hard against reading text.

type Pulse = { row: number; x: number; speed: number; length: number };

const readRgb = (el: Element, name: string, fallback: string) => {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  return (value || fallback).split(/\s+/).join(",");
};

const SignalField = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ink = readRgb(canvas, "--c-ink", "243 244 246");
    const accent = readRgb(canvas, "--c-accent", "76 211 234");

    let width = 0;
    let height = 0;
    let gap = 26;
    let cols = 0;
    let rows = 0;
    let pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    // A signal starts somewhere along its row (inFrame) or just off the left edge
    const newPulse = (inFrame = false): Pulse => ({
      row: Math.floor(Math.random() * Math.max(rows * 0.7, 1)),
      x: inFrame ? width * (0.15 + Math.random() * 0.75) : -Math.random() * width * 0.4,
      speed: 90 + Math.random() * 140,
      length: 220 + Math.random() * 300,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = width < 640 ? 22 : 26;
      cols = Math.ceil(width / gap) + 1;
      rows = Math.ceil(height / gap) + 1;
      // Signals already on the field when it first draws, so it reads as live at rest and in the reduced-motion still
      pulses = Array.from({ length: width < 640 ? 4 : 8 }, (_, k) => newPulse(k % 2 === 0));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const offsetX = (width - (cols - 1) * gap) / 2;
      for (let j = 0; j < rows; j++) {
        const y = j * gap + gap / 2;
        // Fade out towards the bottom
        const fadeY = Math.max(0, 1 - y / (height * 0.92));
        if (fadeY <= 0) continue;
        for (let i = 0; i < cols; i++) {
          const x = offsetX + i * gap;
          // Fade out towards the sides
          const fadeX = 1 - Math.min(1, Math.abs(x - cx) / (width * 0.62)) ** 2;
          // Slow interfering waves
          const wave =
            Math.sin(x * 0.011 + t * 0.00042) * Math.cos(y * 0.014 - t * 0.0003) +
            0.6 * Math.sin((x + y) * 0.0065 - t * 0.00055);
          const level = Math.max(0, wave);
          // Nothing under the navbar (the top 64px) and a soft start below it
          const fadeTop = Math.min(1, Math.max(0, (y - 72) / 90));
          // Much quieter behind the headline and lead, so reading text sits on calm ground: a wide band on phones,
          // where the text runs edge to edge, and a centred oval from 640px
          const narrow = width < 640;
          const tx = (x - cx) / (width * (narrow ? 1.2 : 0.36));
          const ty = (y - (narrow ? 300 : 400)) / (narrow ? 230 : 240);
          const shield = 1 - (narrow ? 0.88 : 0.78) * Math.exp(-(tx * tx + ty * ty));
          let alpha = (0.12 + level * 0.42) * fadeY * fadeX * fadeTop * shield;
          let size = 1.2 + level * 1.4;
          let lit = 0;

          // Signals running along their rows
          for (const p of pulses) {
            if (p.row !== j) continue;
            const d = p.x - x;
            if (d >= 0 && d < p.length) lit = Math.max(lit, 1 - d / p.length);
          }
          // The pointer's lens
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              const k = 1 - dist / 150;
              alpha += k * 0.35 * fadeX;
              size += k * 1.2;
            }
          }

          if (lit > 0 && fadeTop > 0 && shield > 0.5) {
            ctx.fillStyle = `rgba(${accent},${(0.35 + lit * 0.65) * Math.max(fadeY, 0.35)})`;
            const s = size + lit * 1.6;
            ctx.fillRect(x - s / 2, y - s / 2, s, s);
          } else if (alpha > 0.01) {
            ctx.fillStyle = `rgba(${ink},${Math.min(alpha, 0.7)})`;
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
          }
        }
      }
    };

    resize();

    if (reduce) {
      draw(12000);
      const onResize = () => {
        resize();
        draw(12000);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let frame = 0;
    let last = 0;
    let visible = true;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // About 40 frames a second is plenty for a slow field, and kinder to batteries
      if (now - last < 24) return;
      const dt = last ? Math.min(now - last, 64) / 1000 : 0;
      last = now;
      for (let k = 0; k < pulses.length; k++) {
        const p = pulses[k];
        p.x += p.speed * dt;
        if (p.x - p.length > width) pulses[k] = { ...newPulse(), x: -Math.random() * width * 0.3 };
      }
      draw(now);
    };
    const start = () => {
      if (!frame && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    // The pointer is tracked on the section the field sits in, so it still works over the content above the canvas
    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };
    window.addEventListener("resize", onResize);
    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
};

export default SignalField;
