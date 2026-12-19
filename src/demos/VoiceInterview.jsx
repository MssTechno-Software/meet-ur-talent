import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSequence } from '../lib/hooks';
import { Bar, PlayToggle, SampleNote } from '../components/ui';

const script = [
  { who: 'ai', text: 'You rebuilt the billing service at Northline. Why did you start with the queue?', note: 'Question drawn from the resume' },
  { who: 'me', text: 'Most failures came from retries piling up. Once the queue was steady, everything behind it got quieter.', note: 'Analyzing the response' },
  { who: 'ai', text: 'How did you know it had worked?', note: 'Follow-up adapted to the answer' },
  { who: 'me', text: 'We compared failed payments week over week, and I read the support tickets that were left.', note: 'Analyzing the response' },
  { who: 'ai', text: 'What would you do differently today?', note: 'Follow-up adapted to the answer' },
  { who: 'me', text: 'I would bring support in before the design was finished, not after.', note: 'Analyzing the response' },
];
const durations = [3600, 5200, 2600, 5000, 2800, 5600];
const signals = [
  { name: 'Technical knowledge', by: [0, 72, 72, 84, 84, 88] },
  { name: 'Problem solving', by: [0, 78, 78, 88, 88, 91] },
  { name: 'Communication', by: [0, 70, 70, 79, 79, 86] },
];

/** Full-width waveform. Blue while the AI speaks, silver while the candidate does. */
function Waveform({ speaker, active }) {
  const ref = useRef(null);
  const live = useRef({ speaker, active });
  live.current = { speaker, active };
  const kick = useRef(() => {});

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let raf = 0;
    let prev = 0;
    let t = 1.3;
    let mix = live.current.speaker === 'ai' ? 0 : 1;
    let dpr = 1;
    const tone = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * mix)).join(',');

    const draw = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const gap = w < 700 ? 9 : 13;
      ctx.lineWidth = w < 700 ? 4 : 5.5;
      ctx.lineCap = 'round';
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, `rgba(${tone([80, 140, 255], [190, 202, 226])},0)`);
      g.addColorStop(0.25, `rgba(${tone([62, 120, 255], [190, 202, 226])},.9)`);
      g.addColorStop(0.5, `rgba(${tone([140, 190, 255], [255, 255, 255])},1)`);
      g.addColorStop(0.75, `rgba(${tone([110, 96, 255], [190, 202, 226])},.9)`);
      g.addColorStop(1, `rgba(${tone([110, 96, 255], [190, 202, 226])},0)`);
      ctx.strokeStyle = g;
      ctx.beginPath();
      const sp = 3.1 + mix * 1.5;
      const breath = 0.6 + 0.4 * Math.abs(Math.sin(t * 1.7) * Math.cos(t * 0.9 + 1));
      for (let i = 0; i * gap < w; i++) {
        const x = i * gap + gap / 2;
        const u = (x / w - 0.5) * 2;
        const env = Math.exp(-u * u * 2.6);
        const v = Math.abs(Math.sin(i * 0.42 + t * sp) * 0.5 + Math.sin(i * 0.19 - t * sp * 0.7) * 0.35 + Math.sin(i * 1.31 + t * 5) * 0.25);
        const a = Math.max(1, env * v * breath * h * 0.46);
        ctx.moveTo(x, h / 2 - a);
        ctx.lineTo(x, h / 2 + a);
      }
      ctx.stroke();
    };
    const loop = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      t += dt;
      mix += ((live.current.speaker === 'ai' ? 0 : 1) - mix) * Math.min(1, dt * 5);
      draw();
      raf = live.current.active ? requestAnimationFrame(loop) : 0;
    };
    kick.current = () => {
      if (live.current.active) {
        if (!raf) {
          prev = performance.now();
          raf = requestAnimationFrame(loop);
        }
      } else {
        mix = live.current.speaker === 'ai' ? 0 : 1;
        draw();
      }
    };
    const ro = new ResizeObserver(() => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = cv.clientWidth * dpr;
      cv.height = cv.clientHeight * dpr;
      draw();
    });
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  useEffect(() => { kick.current(); }, [speaker, active]);
  return <canvas ref={ref} className="vi-wave" aria-hidden="true" />;
}

export default function VoiceInterview() {
  const ref = useRef(null);
  const list = useRef(null);
  const { phase, goTo, playing, toggle, active } = useSequence(ref, durations);
  const [shift, setShift] = useState(0);
  const turn = script[phase];
  const question = Math.floor(phase / 2) + 3;

  useLayoutEffect(() => {
    const place = () => {
      const el = list.current?.children[phase];
      if (el) setShift(el.offsetTop);
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [phase]);

  return (
    <div className="vi" ref={ref}>
      <Waveform speaker={turn.who} active={active} />
      <div className="wrap vi-grid">
        <div className="vi-lyrics">
          <ol ref={list} style={{ transform: `translateY(${-shift}px)` }}>
            {script.map((l, i) => (
              <li key={l.text} className={i === phase ? 'is-on' : i < phase ? 'is-past' : ''}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === phase ? 'true' : undefined}>
                  <span>{l.who === 'ai' ? 'AI interviewer' : 'Alex Morgan'}</span>
                  <strong>
                    {l.text.split(' ').map((w, k, all) => (
                      <i key={k} style={{ transitionDelay: i === phase && active ? `${(k / all.length) * durations[i] * 0.7}ms` : '0ms' }}>{w} </i>
                    ))}
                  </strong>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <aside className="vi-panel glass" aria-label="Interview progress">
          <div className="vi-top">
            <div><strong>First-round interview</strong><span>Senior Software Engineer</span></div>
            <PlayToggle playing={playing} onClick={toggle} label="interview demo" />
          </div>
          <div className="vi-q"><span>Question {question} of 8</span><Bar value={(question / 8) * 100} /></div>
          <p className="vi-note"><i className={active ? 'is-live' : ''} />{turn.note}</p>
          <dl>
            {signals.map((s) => (
              <div key={s.name}><dt>{s.name}</dt><dd>{s.by[phase] || 'Waiting'}</dd><Bar value={s.by[phase]} /></div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="wrap"><SampleNote>Illustrative interview with a sample candidate. Select any line to jump to it.</SampleNote></div>
    </div>
  );
}
