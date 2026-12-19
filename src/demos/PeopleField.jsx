import { useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { rand } from '../lib/hooks';

const COLS = 16;
const ROWS = 6;
const N = COLS * ROWS;
const views = [
  { id: 'screen', name: 'Faster candidate screening', text: 'Every resume gets read, without your team opening them one by one.' },
  { id: 'evaluate', name: 'Intelligent evaluation', text: 'Skills, experience, qualifications and role fit, weighed for each person.' },
  { id: 'interview', name: 'Automated first rounds', text: 'Voice interviews run at any hour, so nobody waits on a calendar.' },
  { id: 'insight', name: 'Better hiring insights', text: 'The strongest matches come forward, with the reasons written down.' },
];

/** A crowd of applicants drawn with the figure from the logo. Each view regroups the same people. */
export default function PeopleField() {
  const [view, setView] = useState(0);
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const people = useMemo(() => {
    const list = Array.from({ length: N }, (_, i) => ({ i, fit: rand(i + 3) }));
    [...list].sort((a, b) => b.fit - a.fit).forEach((p, rank) => { p.rank = rank; });
    return list;
  }, []);
  const sorted = view === 3;

  return (
    <div className="pf" ref={ref}>
      <div className={`pf-field pf-${seen ? views[view].id : 'idle'}`} style={{ '--cols': COLS, '--rows': ROWS }} aria-hidden="true">
        {people.map(({ i, fit, rank }) => {
          // Sorted people fill columns, so the best group sits at the left edge.
          const c = sorted ? Math.floor(rank / ROWS) : i % COLS;
          const r = sorted ? rank % ROWS : Math.floor(i / COLS);
          return (
            <span
              key={i} className={rank < 12 ? 'is-top' : ''}
              style={{ '--c': c, '--r': r, '--fit': (0.1 + fit * fit * 0.9).toFixed(3), '--d': `${c * 45 + r * 18}ms`, '--w': `${(rand(i) * -1.2).toFixed(2)}s` }}
            >
              <svg viewBox="0 0 44 64"><circle cx="22" cy="9" r="8" /><path d="M9.5 56V38a12.5 12.5 0 0 1 25 0v18" /></svg>
            </span>
          );
        })}
      </div>
      <div className="pf-views" role="group" aria-label="What changes">
        {views.map((v, i) => (
          <button key={v.id} type="button" aria-pressed={view === i} onClick={() => setView(i)} onMouseEnter={() => setView(i)}>
            <strong>{v.name}</strong><span>{v.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
