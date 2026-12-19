import { useState } from 'react';
import { Avatar, Bar } from '../components/ui';

const manual = ['Repetitive resume reviews', 'Time-consuming shortlisting', 'Manual first-round interviews', 'Scattered evaluation notes'];
const assisted = ['Automated resume processing', 'AI-assisted candidate evaluation', 'Intelligent voice interviews', 'Structured insights'];
const notes = [
  { t: 'Call back Jordan? Or was it Jamie', x: 6, y: 8, r: -7 },
  { t: 'Strong on cloud, check dates', x: 54, y: 2, r: 5 },
  { t: 'Interview moved again', x: 32, y: 36, r: 3 },
  { t: 'Score 7/10? Ask Sam', x: 64, y: 50, r: -5 },
  { t: 'Resume 41 of 180', x: 4, y: 60, r: 6 },
];
const near = [
  { t: 'Read 14 of 180 so far', x: 0, y: 6, r: -4 },
  { t: 'Which one was the AWS person?', x: 30, y: 20, r: 5 },
  { t: 'Notes from call, page 2', x: 58, y: 0, r: -3 },
];
const order = [['Alex Morgan', 96], ['Jordan Lee', 89], ['Mina Park', 86], ['Elena Rossi', 85]];

const Mess = ({ items }) => (
  <div className="cp-mess" aria-hidden="true">
    {items.map((n, i) => <span key={n.t} className={i % 2 ? 'is-note' : ''} style={{ left: `${n.x}%`, top: `${n.y}%`, rotate: `${n.r}deg` }}>{n.t}</span>)}
  </div>
);
const Order = ({ items }) => (
  <div className="cp-order" aria-hidden="true">
    {items.map(([n, s]) => <span key={n} className="glass"><Avatar name={n} size={36} /><b>{n}</b><Bar value={s} /><em>{s}%</em></span>)}
  </div>
);

/** Drag the glass edge: the same hiring round, before and after. */
export default function Compare() {
  const [x, setX] = useState(50);
  return (
    <div className="cp" style={{ '--x': `${x}%` }}>
      <div className="cp-side cp-manual" data-tone="light">
        <div className="cp-copy"><h3>Manual process</h3><ul>{manual.map((m) => <li key={m}>{m}</li>)}</ul><Mess items={near} /></div>
        <Mess items={notes} />
      </div>
      <div className="cp-side cp-ai">
        <Order items={order} />
        <div className="cp-copy"><h3>Meet Ur Talent</h3><ul>{assisted.map((m) => <li key={m}>{m}</li>)}</ul><Order items={order.slice(0, 3)} /></div>
      </div>
      <div className="cp-edge" aria-hidden="true">
        <span><svg viewBox="0 0 24 14" width="24" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 2 2 7l5 5M17 2l5 5-5 5" /></svg></span>
      </div>
      <input
        type="range" min="0" max="100" value={x} onChange={(e) => setX(Number(e.target.value))}
        aria-label="Compare the manual process with Meet Ur Talent" aria-valuetext={`${100 - x}% Meet Ur Talent`}
      />
    </div>
  );
}
