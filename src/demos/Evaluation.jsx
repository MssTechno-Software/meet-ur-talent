import { useState } from 'react';
import { motion } from 'motion/react';
import { Avatar, Bar, Ring, SampleNote } from '../components/ui';

const axes = ['Skills analysis', 'Experience relevance', 'Qualification match', 'Interview performance', 'Communication insights'];
const people = [
  { name: 'Alex Morgan', v: [97, 95, 92, 91, 86], all: 93, note: 'Deep back-end experience and clear reasoning under pressure. Worth asking about: leading larger teams.' },
  { name: 'Jordan Lee', v: [88, 82, 90, 93, 95], all: 89, note: 'Strongest interview of the three, and explains ideas simply. Worth asking about: hands-on cloud work.' },
  { name: 'Mina Park', v: [92, 78, 96, 80, 83], all: 86, note: 'Excellent technical grounding, with less time in production roles. Worth asking about: recent shipped projects.' },
];
const S = 360;
const point = (i, v) => {
  const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
  // Plotted from 60 to 100 so differences between strong candidates stay visible.
  const r = ((Math.max(v, 60) - 60) / 40) * 130 + 10;
  return [S / 2 + Math.cos(a) * r, S / 2 + 10 + Math.sin(a) * r];
};
const shape = (v) => `M${v.map((x, i) => point(i, x).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;
const spring = { type: 'spring', stiffness: 90, damping: 18 };

export default function Evaluation() {
  const [cur, setCur] = useState(0);
  const [vs, setVs] = useState(1);
  const [calls, setCalls] = useState({});
  const p = people[cur];
  const q = vs === null ? null : people[vs];

  const choose = (i) => {
    if (vs === i) setVs(cur);
    setCur(i);
  };

  return (
    <div className="ev">
      <div className="ev-people" role="group" aria-label="Choose a candidate">
        {people.map((c, i) => (
          <button key={c.name} type="button" aria-pressed={cur === i} onClick={() => choose(i)}>
            <Avatar name={c.name} size={44} /><span><strong>{c.name}</strong>Senior Software Engineer</span>
          </button>
        ))}
      </div>

      <div className="ev-board glass-light">
        <div className="ev-radar">
          <svg viewBox={`-82 0 ${S + 164} ${S}`} role="img" aria-label={`${p.name}: ${axes.map((a, i) => `${a} ${p.v[i]}`).join(', ')}`}>
            {[73, 86, 100].map((r) => <path key={r} className="ev-grid" d={shape(axes.map(() => r))} />)}
            {axes.map((a, i) => {
              const [x, y] = point(i, 100);
              return <line key={a} className="ev-grid" x1={S / 2} y1={S / 2 + 10} x2={x} y2={y} />;
            })}
            {q && <motion.path className="ev-vs" initial={false} animate={{ d: shape(q.v) }} transition={spring} />}
            <motion.path className="ev-me" initial={false} animate={{ d: shape(p.v) }} transition={spring} />
            {axes.map((a, i) => {
              const [x, y] = point(i, 106);
              const side = Math.abs(x - S / 2) < 8 ? 'middle' : x > S / 2 ? 'start' : 'end';
              return <text key={a} x={x} y={y + (i === 0 ? -2 : 8)} textAnchor={side}>{a.split(' ')[0]}</text>;
            })}
          </svg>
          <div className="ev-legend">
            <span><i className="me" />{p.name}</span>
            <label>
              <i className="vs" />Compare with
              <select value={vs ?? ''} onChange={(e) => setVs(e.target.value === '' ? null : Number(e.target.value))}>
                <option value="">Nobody</option>
                {people.map((c, i) => i !== cur && <option key={c.name} value={i}>{c.name}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="ev-detail">
          <div className="ev-sum">
            <Ring key={cur} value={p.all} size={124} stroke={10}><b>{p.all}</b><span>overall</span></Ring>
            <p>{p.note}</p>
          </div>
          <dl>
            {axes.map((a, i) => <div key={a}><dt>{a}</dt><Bar value={p.v[i]} mark={q?.v[i]} /><dd>{p.v[i]}</dd></div>)}
          </dl>
          <div className="ev-call">
            <p role="status">{calls[cur] ? `You marked ${p.name.split(' ')[0]} as “${calls[cur]}”.` : 'Scores inform the decision. Your team makes it.'}</p>
            <div className="choice" role="group" aria-label={`Your decision on ${p.name}`}>
              {['Hold', 'Discuss', 'Advance'].map((o) => (
                <button key={o} type="button" aria-pressed={calls[cur] === o} onClick={() => setCalls((c) => ({ ...c, [cur]: c[cur] === o ? null : o }))}>{o}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SampleNote />
    </div>
  );
}
