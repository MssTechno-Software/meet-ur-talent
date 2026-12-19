import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { Avatar, Bar } from '../components/ui';

// `at` is how far down the page (in percent) the lens must travel to find each item.
const findings = [
  { at: 10, label: 'Current role', value: 'Senior Software Engineer' },
  { at: 48, label: 'Experience', value: '8 years, 2 as team lead' },
  { at: 66, label: 'Skills', value: 'React, Node.js, AWS, PostgreSQL' },
  { at: 88, label: 'Qualification', value: 'BSc Computer Science' },
];
const ranking = [['Alex Morgan', 96], ['Jordan Lee', 89], ['Mina Park', 86], ['Ravi Menon', 74]];

const Page = () => (
  <div className="rl-page">
    <p className="rl-name">Alex Morgan</p>
    <p><mark>Senior Software Engineer</mark> in Toronto</p>
    <p className="rl-sub">Experience</p>
    <p><b>Lead Engineer, Northline</b> 2021 to now</p>
    <p>Rebuilt the billing service and <mark>led a team of five</mark> through the move to AWS.</p>
    <p><b>Software Engineer, Harbour Labs</b> 2018 to 2021</p>
    <p>Shipped the customer dashboard used by support and sales. <mark>8 years</mark> in web products overall.</p>
    <p className="rl-sub">Skills</p>
    <p><mark>React</mark>, <mark>Node.js</mark>, TypeScript, <mark>AWS</mark>, <mark>PostgreSQL</mark>, Docker, incident response, technical writing</p>
    <p className="rl-sub">Education</p>
    <p><mark>BSc Computer Science</mark>, with coursework in distributed systems and statistics</p>
  </div>
);

export default function ResumeLens() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(0);
  const [reached, setReached] = useState(0);
  const anim = useRef(null);

  const move = (v) => {
    setPos(v);
    setReached((r) => Math.max(r, v));
  };
  useEffect(() => {
    if (!seen) return undefined;
    if (reduced) {
      setPos(50);
      setReached(100);
      return undefined;
    }
    // Read the whole page, then settle back on the skills.
    let stopped = false;
    anim.current = animate(0, 100, { duration: 5, delay: 0.3, ease: [0.45, 0.1, 0.5, 0.95], onUpdate: move });
    const first = anim.current;
    first.then(() => {
      if (!stopped && anim.current === first) anim.current = animate(100, 67, { duration: 1.4, ease: [0.4, 0, 0.2, 1], onUpdate: move });
    });
    return () => {
      stopped = true;
      anim.current?.stop();
    };
  }, [seen, reduced]);

  const take = (v) => {
    anim.current?.stop();
    anim.current = null;
    move(Math.max(0, Math.min(100, v)));
  };
  const onPointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    take(((e.clientY - r.top) / r.height) * 100);
  };
  const done = reached > 94;

  return (
    <div className="rl" ref={ref} style={{ '--y': pos / 100 }}>
      <div className="rl-stack">
        <span className="rl-behind" aria-hidden="true" /><span className="rl-behind" aria-hidden="true" />
        <div
          className="rl-sheet" onPointerDown={onPointer}
          onPointerMove={(e) => { if (e.pointerType === 'mouse' || e.buttons) onPointer(e); }}
        >
          <div className="rl-blur" aria-hidden="true"><Page /></div>
          <div className="rl-clear"><Page /></div>
          <div className="rl-lens" aria-hidden="true" />
          <input
            type="range" min="0" max="100" value={Math.round(pos)} aria-label="Move the lens down the sample resume"
            onChange={(e) => take(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="rl-out">
        <h3>What the AI found</h3>
        <dl>
          {findings.map((f) => (
            <div key={f.label} className={reached >= f.at ? 'is-found' : ''}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <div className="rl-rank">
          <h3>Shortlist</h3>
          <ol>
            {ranking.map(([n, s], i) => (
              <motion.li
                key={n} initial={false}
                animate={done ? { opacity: i === 3 ? 0.55 : 1, filter: 'blur(0px)' } : { opacity: 0.3, filter: 'blur(5px)' }}
                transition={{ delay: done ? i * 0.12 : 0 }}
              >
                <Avatar name={n} size={30} /><span>{n}</span><Bar value={done ? s : 0} /><b>{s}%</b>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
