import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

/*
 * Two silk ribbons in the logo's blue and violet, drifting in and crossing: employer and candidate.
 * Plain 2D canvas, so it appears at once and stays light on the graphics chip.
 */
const RIBBONS = [
  { from: 0.3, to: 0.72, wave: 0.15, turn: 0.4, rgb: [[126, 190, 235], [58, 120, 255], [92, 110, 240]] },
  { from: 0.84, to: 0.2, wave: 0.13, turn: 2.3, rgb: [[150, 170, 250], [124, 92, 235], [196, 120, 214]] },
];
const LINES = 30;
const STEPS = 44;

function paint(ctx, w, h, t, narrow) {
  ctx.clearRect(0, 0, w, h);
  const size = narrow ? Math.min(h, w * 1.25) : h; // on a tall phone page, keep the curves gentle
  for (const r of RIBBONS) {
    const tint = (a) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      // Quiet behind the text on the left, full colour on the right
      const stops = narrow ? [[0, 0.3], [0.5, 0.5], [1, 0.6]] : [[0, 0.12], [0.6, 1], [1, 0.85]];
      stops.forEach(([at, k], i) => g.addColorStop(at, `rgba(${r.rgb[i]},${a * k})`));
      return g;
    };
    const xs = [];
    const mid = [];
    const half = [];
    for (let i = 0; i <= STEPS; i++) {
      const s = i / STEPS;
      xs.push(-20 + s * (w + 40));
      mid.push(h / 2 + size * (r.from + (r.to - r.from) * s * s * (3 - 2 * s) + r.wave * Math.sin(s * 4.6 + r.turn + t * 0.16) - 0.5));
      // The width swings through zero, which reads as the silk turning over
      half.push(size * 0.17 * Math.sin(s * 3.9 + r.turn * 1.7 - t * 0.12));
    }
    const y = (i, k) => mid[i] + half[i] * k + size * 0.025 * Math.sin(k * 3 + i * 0.12 + t * 0.2);
    const edge = (k, back) => {
      for (let n = 0; n <= STEPS; n++) {
        const i = back ? STEPS - n : n;
        ctx.lineTo(xs[i], y(i, k));
      }
    };
    // Body: overlapping bands, denser towards one edge like a fold
    ctx.fillStyle = tint(0.1);
    for (const k of [-1, -0.45, 0.1, 0.55]) {
      ctx.beginPath();
      edge(k);
      edge(1, true);
      ctx.fill();
    }
    // Threads
    ctx.strokeStyle = tint(0.3);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let j = 0; j < LINES; j++) {
      const k = (j / (LINES - 1)) * 2 - 1;
      ctx.moveTo(xs[0], y(0, k));
      edge(k);
    }
    ctx.stroke();
  }
}

export default function Ribbons() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let visible = true;
    let time = 6;
    let prev = 0;
    let w = 0;
    let h = 0;
    const draw = () => { if (w && h) paint(ctx, w, h, time, w < 760); };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (now - prev < 30) return; // 30 frames a second is plenty for a slow drift
      time += Math.min((now - prev) / 1000, 0.05);
      prev = now;
      draw();
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !reduced) raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [reduced]);

  return <canvas ref={ref} className="ribbons" aria-hidden="true" />;
}
