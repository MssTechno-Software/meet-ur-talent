import { useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import { rand, useSequence } from '../lib/hooks';
import { Avatar, PlayToggle, SampleNote } from '../components/ui';

const COLS = 13;
const N = 52;
const groups = [
  { name: 'Shortlist', count: 8, col: 0, cols: 2 },
  { name: 'Review', count: 16, col: 3, cols: 4 },
  { name: 'Lower match', count: 28, col: 8, cols: 5 },
];
const phases = [
  { name: 'Upload', text: '52 resumes, one upload' },
  { name: 'Process', text: 'Every resume read in parallel' },
  { name: 'Group', text: 'Sorted by fit with the role' },
  { name: 'Rank', text: 'Shortlist ready to review' },
];
const durations = [2200, 3600, 3000, 6500];
const best = [['Alex Morgan', 96], ['Jordan Lee', 89], ['Mina Park', 86], ['Elena Rossi', 85]];

export default function BulkField() {
  const ref = useRef(null);
  const { phase, goTo, playing, toggle, run } = useSequence(ref, durations);
  const tiles = useMemo(() => {
    const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => rand(a + 40) - rand(b + 40));
    const out = [];
    let k = 0;
    groups.forEach((g, gi) => {
      for (let j = 0; j < g.count; j++, k++) {
        const i = order[k];
        out[i] = { i, g: gi, qc: i % COLS, qr: Math.floor(i / COLS) + 1, gc: g.col + (j % g.cols), gr: Math.floor(j / g.cols) };
      }
    });
    return out;
  }, []);
  const sorted = phase >= 2;

  return (
    <div className="bf" ref={ref}>
      <div className="bf-bar">
        <div className="seg" role="group" aria-label="Batch stages">
          {phases.map((p, i) => <button key={p.name} type="button" aria-pressed={phase === i} onClick={() => goTo(i)}>{p.name}</button>)}
        </div>
        <p>{phases[phase].text}</p>
        <PlayToggle playing={playing} onClick={toggle} label="batch demo" />
      </div>
      <div className={`bf-field phase-${phase}`} key={run} aria-hidden="true">
        {groups.map((g) => (
          <span key={g.name} className="bf-label" style={{ left: `${(g.col / COLS) * 100}%`, opacity: sorted ? 1 : 0 }}><b>{g.count}</b> {g.name}</span>
        ))}
        {tiles.map((t) => (
          <span
            key={t.i} className={`bf-tile g${t.g}`}
            style={{
              '--x': sorted ? t.gc : t.qc,
              '--yy': sorted ? t.gr : t.qr,
              '--d': `${Math.round(rand(t.i) * (phase === 1 ? 2300 : 500))}ms`,
              '--in': `${t.qc * 40 + t.qr * 60}ms`,
            }}
          ><span><i /><i /><i /><i /></span></span>
        ))}
      </div>
      <ol className="bf-top">
        {best.map(([n, s], i) => (
          <motion.li
            key={n} className="glass" initial={false}
            animate={phase === 3 ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0.14, filter: 'blur(7px)' }}
            transition={{ duration: 0.6, delay: phase === 3 ? i * 0.14 : 0 }}
          >
            <Avatar name={n} size={38} /><p><b>{n}</b><span>Ranked {i + 1} of 52</span></p><strong>{s}%</strong>
          </motion.li>
        ))}
      </ol>
      <SampleNote />
    </div>
  );
}
