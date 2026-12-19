import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSequence } from '../lib/hooks';
import { links, services } from '../lib/site';
import { Button, Focus, Lines } from './ui';
import FinalCta from './FinalCta';
import Seo from './Seo';

/* Shared pieces of the four redesigned platform pages. All styles live in styles/lux.css under .lx */

/** Advances through n stages while on screen, 4.6s each, and loops. */
export function useAuto(n, ms = 4600) {
  const ref = useRef(null);
  return { ...useSequence(ref, Array(n).fill(ms)), ref, n, ms };
}

/** Stage names with progress, plus Pause / Play. `quiet` keeps the ticks and hides the names. */
export function Stages({ auto, names, label, quiet = false }) {
  const { phase, goTo, playing, toggle, active, run, ms } = auto;
  return (
    <div className={`lx-stages${quiet ? ' is-quiet' : ''}`} role="group" aria-label={`${label} stages`}>
      <ol>
        {names.map((n, i) => (
          <li key={n} className={i === phase ? 'is-on' : ''}>
            <button type="button" onClick={() => goTo(i)} aria-current={i === phase ? 'step' : undefined}>
              <span className="lx-tick">
                <i
                  key={`${phase}-${run}-${active}`} style={{ animationDuration: `${ms}ms` }}
                  className={i < phase || (i === phase && !active) ? 'done' : i === phase ? 'run' : ''}
                />
              </span>
              <span className="lx-tick-name">{n}</span>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="lx-toggle" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
        <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.8v10.4L13 8z" />}
        </svg>
        <span>{playing ? 'Pause' : 'Play'}</span>
      </button>
    </div>
  );
}

/** Every child shares one grid cell, so changing stage never moves the layout. */
export function Swap({ at, children, className = '' }) {
  return (
    <div className={`lx-swap ${className}`}>
      {children.map((c, i) => <div key={i} className={i === at ? 'is-on' : ''} inert={i !== at}>{c}</div>)}
    </div>
  );
}

export function Head({ title, children, kind = 'left' }) {
  return (
    <Focus className={`lx-head lx-head-${kind}`}>
      <h2><Lines text={title} /></h2>
      {children && <p>{children}</p>}
    </Focus>
  );
}

export function HeroCopy({ path, title, children }) {
  return (
    <div className="lx-copy">
      <p className="lx-page">{services.find((s) => s.path === path).name}</p>
      <h1><Lines text={title} /></h1>
      <p className="lx-lead">{children}</p>
      <div className="btn-row">
        <Button to={links.demo}>Book a Demo</Button>
        <Button to="/#process" kind="lux">Explore the Platform</Button>
      </div>
    </div>
  );
}

export function Page({ path, seo, next, cta, className, children }) {
  const { name } = services.find((s) => s.path === path);
  const after = services.find((s) => s.path === next);
  return (
    <div className={`lx ${className}`}>
      <Seo title={`${name} | Meet Ur Talent`} description={seo} />
      {children}
      <Link className="lx-next" to={after.path} data-tone="light">
        <span className="wrap"><span>Continue to</span><strong>{after.name}</strong></span>
      </Link>
      <FinalCta title={cta.title} text={cta.text} />
    </div>
  );
}

/** A folded sheet of fine strands. It gives the glass something to bend and blur. */
export function Strands({ from, to, n = 46 }) {
  const id = useId();
  return (
    <svg className="lx-strands" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="1440" y1="0" y2="0">
          <stop offset="0" className="s0" /><stop offset=".45" className="s1" /><stop offset=".75" className="s2" /><stop offset="1" className="s0" />
        </linearGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const p = from.map((v, k) => (v + (to[k] - v) * t).toFixed(1));
        return (
          <path
            key={i} stroke={`url(#${id})`} opacity={0.2 + 0.8 * Math.sin(t * Math.PI)}
            d={`M-40 ${p[0]}C${p[1]} ${p[2]} ${p[3]} ${p[4]} 760 ${p[5]}S${p[6]} ${p[7]} 1480 ${p[8]}`}
          />
        );
      })}
    </svg>
  );
}

const inks = {
  dark: { ai: [[72, 128, 255], [205, 222, 255]], me: [[150, 162, 186], [255, 255, 255]] },
  light: { ai: [[36, 99, 255], [36, 99, 255]], me: [[150, 160, 178], [40, 46, 58]] },
};

/** Live-looking voice waveform. mode: 'ai', 'me' or 'idle'. Draws only while active. */
export function Wave({ mode, active, tone = 'dark', gap = 9, bar = 3.5 }) {
  const ref = useRef(null);
  const live = useRef({});
  live.current = { mode, active };
  const wake = useRef(() => {});

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let raf = 0;
    let prev = 0;
    let t = 2.1;
    let mix = live.current.mode === 'me' ? 1 : 0;
    let amp = live.current.mode === 'idle' ? 0.12 : 1;
    const { ai, me } = inks[tone];
    const ink = (k, a) => `rgba(${ai[k].map((v, i) => Math.round(v + (me[k][i] - v) * mix)).join()},${a})`;
    const draw = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, ink(0, 0));
      g.addColorStop(0.22, ink(0, 0.75));
      g.addColorStop(0.5, ink(1, 1));
      g.addColorStop(0.78, ink(0, 0.75));
      g.addColorStop(1, ink(0, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = bar;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const breath = 0.62 + 0.38 * Math.abs(Math.sin(t * 1.7) * Math.cos(t * 0.9 + 1));
      const n = Math.floor(w / gap);
      for (let i = 0; i <= n; i++) {
        const u = (i / n - 0.5) * 2;
        const v = Math.abs(Math.sin(i * 0.42 + t * 3.3) * 0.5 + Math.sin(i * 0.19 - t * 2.4) * 0.35 + Math.sin(i * 1.31 + t * 5) * 0.25);
        const a = Math.max(0.8, Math.exp(-u * u * 2.1) * v * breath * amp * h * 0.46);
        const x = i * gap + (w - n * gap) / 2;
        ctx.moveTo(x, h / 2 - a);
        ctx.lineTo(x, h / 2 + a);
      }
      ctx.stroke();
    };
    const target = () => [live.current.mode === 'me' ? 1 : 0, live.current.mode === 'idle' ? 0.12 : 1];
    const loop = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      t += dt;
      const [m, a] = target();
      mix += (m - mix) * Math.min(1, dt * 5);
      amp += (a - amp) * Math.min(1, dt * 5);
      draw();
      raf = live.current.active ? requestAnimationFrame(loop) : 0;
    };
    wake.current = () => {
      if (live.current.active) {
        if (!raf) { prev = performance.now(); raf = requestAnimationFrame(loop); }
      } else {
        [mix, amp] = target();
        draw();
      }
    };
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = cv.clientWidth * dpr;
      cv.height = cv.clientHeight * dpr;
      draw();
    });
    ro.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [tone, gap, bar]);

  useEffect(() => { wake.current(); }, [mode, active]);
  return <canvas ref={ref} className="lx-wave" aria-hidden="true" />;
}

/** The AI interviewer: a drop of glass with light moving inside it. */
export const Orb = ({ mode = 'ai', active }) => (
  <span className={`lx-orb orb-${mode}${active ? ' is-live' : ''}`} aria-hidden="true"><i /><b /></span>
);

export const Tick = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.8" /></svg>
);
