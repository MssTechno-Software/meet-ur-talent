import { useState } from 'react';
import { motion } from 'motion/react';
import { Avatar, Bar, Ring } from '../components/ui';

const pop = (i, base = 0.15) => ({
  initial: { opacity: 0, filter: 'blur(8px)' },
  animate: { opacity: 1, filter: 'blur(0px)' },
  transition: { delay: base + i * 0.12, duration: 0.5 },
});

function Upload() {
  return (
    <div className="sp-upload">
      <div className="sp-drop" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i} className="sheet" initial={{ opacity: 0, y: -90, rotate: 0, x: 0 }}
            animate={{ opacity: 1, y: Math.abs(i - 2) * 9, rotate: (i - 2) * 9, x: (i - 2) * 52 }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 120, damping: 17 }}
          ><i /><i /><i /><i /></motion.span>
        ))}
      </div>
      <motion.p {...pop(5)}><b>48 resumes added</b> to Senior Software Engineer</motion.p>
    </div>
  );
}

const found = [['Skills', 'React, Node.js, AWS'], ['Experience', '8 years'], ['Qualification', 'BSc Computer Science'], ['Last role', 'Lead Engineer']];
function Screening() {
  return (
    <div className="sp-split">
      <div className="sheet sheet-lg" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => <i key={i} className={[1, 3, 6].includes(i) ? 'hit' : ''} />)}
        <motion.span className="sp-beam" initial={{ top: '0%' }} animate={{ top: '84%' }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
      </div>
      <dl className="sp-list">
        {found.map(([k, v], i) => <motion.div key={k} {...pop(i, 0.5)}><dt>{k}</dt><dd>{v}</dd></motion.div>)}
      </dl>
    </div>
  );
}

function Scoring() {
  return (
    <div className="sp-split sp-split-center">
      <Ring value={96} size={168} stroke={12}><b>96</b><span>match</span></Ring>
      <div className="sp-bars">
        {[['Skills', 97], ['Experience', 95], ['Qualifications', 92], ['Role compatibility', 96]].map(([k, v], i) => (
          <motion.div key={k} {...pop(i)}><span>{k}</span><b>{v}</b><Bar value={v} /></motion.div>
        ))}
      </div>
    </div>
  );
}

function Interview() {
  return (
    <div className="sp-voice">
      <motion.p {...pop(0)}>“What did you try first when the queue started backing up?”</motion.p>
      <div className="sp-wave" aria-hidden="true">
        {Array.from({ length: 41 }, (_, i) => (
          <i
            key={i} style={{
              height: `${14 + 86 * Math.exp(-(((i - 20) / 10) ** 2)) * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.9)))}%`,
              animationDelay: `${-((i * 137) % 900)}ms`,
            }}
          />
        ))}
      </div>
      <motion.span {...pop(2)}>Listening to Alex Morgan</motion.span>
    </div>
  );
}

function Report() {
  return (
    <div className="sp-report">
      <div className="sp-person"><Avatar name="Alex Morgan" size={44} /><p><b>Alex Morgan</b><span>Evaluation report</span></p></div>
      {[['Skill analysis', 94], ['Interview insights', 90], ['Response quality', 88], ['Performance', 91]].map(([k, v], i) => (
        <motion.div key={k} className="sp-report-row" {...pop(i)}><span>{k}</span><Bar value={v} /><b>{v}</b></motion.div>
      ))}
      <motion.p className="sp-report-note" {...pop(4)}>Explains trade-offs clearly. Ask more about team leadership in the next round.</motion.p>
    </div>
  );
}

function Decide() {
  const [pick, setPick] = useState({});
  return (
    <div className="sp-decide">
      {[['Alex Morgan', 96], ['Jordan Lee', 89], ['Mina Park', 86]].map(([n, s], i) => (
        <motion.div key={n} className="sp-person" {...pop(i)}>
          <Avatar name={n} size={40} />
          <p><b>{n}</b><span>{s}% match</span></p>
          <div className="choice" role="group" aria-label={`Decision for ${n}`}>
            {['Hold', 'Advance'].map((o) => (
              <button key={o} type="button" aria-pressed={pick[n] === o} onClick={() => setPick((p) => ({ ...p, [n]: p[n] === o ? null : o }))}>{o}</button>
            ))}
          </div>
        </motion.div>
      ))}
      <motion.p {...pop(3)}>The final call always belongs to your hiring team.</motion.p>
    </div>
  );
}

const map = { upload: Upload, screening: Screening, scoring: Scoring, interview: Interview, report: Report, decide: Decide };

export default function StepPreview({ id }) {
  const Preview = map[id];
  return <div className="sp"><Preview /></div>;
}
