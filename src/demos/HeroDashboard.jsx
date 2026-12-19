import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSequence } from '../lib/hooks';
import { Avatar, PlayToggle, Ring } from '../components/ui';

const people = [
  { name: 'Daniel Okafor', role: 'Data Analyst', years: 5, score: 84, skills: ['SQL', 'Python', 'Tableau'] },
  { name: 'Alex Morgan', role: 'Senior Software Engineer', years: 8, score: 96, status: 'Highly Recommended', skills: ['React', 'Node.js', 'AWS'] },
  { name: 'Tom Becker', role: 'QA Engineer', years: 3, score: 61, skills: ['Cypress', 'Jira'] },
  { name: 'Sarah Williams', role: 'Product Designer', years: 6, score: 92, status: 'Recommended', skills: ['Figma', 'Research', 'Systems'] },
  { name: 'Priya Nair', role: 'Marketing Manager', years: 4, score: 78, skills: ['SEO', 'Lifecycle'] },
];
const ranked = [...people].sort((a, b) => b.score - a.score);
const phases = [
  { name: 'Upload', status: 'Receiving resumes' },
  { name: 'Scan', status: 'Reading skills and experience' },
  { name: 'Score', status: 'Matching each person to the role' },
  { name: 'Shortlist', status: 'Shortlist ready for your team' },
];
const durations = [2600, 3400, 2800, 6500];
const ease = [0.2, 0.7, 0.2, 1];

export default function HeroDashboard() {
  const ref = useRef(null);
  const { phase, goTo, playing, toggle, run, active } = useSequence(ref, durations);
  const rows = phase === 3 ? ranked : people;

  return (
    <div className="hd" ref={ref} role="group" aria-label="Sample recruitment dashboard">
      <div className="hd-panel glass">
        <div className="hd-head">
          <div>
            <strong>Candidates</strong>
            <span key={phase} className="fade-in">{phases[phase].status}</span>
          </div>
          <PlayToggle playing={playing} onClick={toggle} label="dashboard demo" />
        </div>

        <ul className={`hd-rows phase-${phase}`} key={run}>
          {rows.map((p) => {
            const i = people.indexOf(p);
            const rank = ranked.indexOf(p);
            return (
              <motion.li
                key={p.name} layout="position"
                className={phase === 3 && rank > 1 ? 'is-dim' : ''}
                initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: phase === 0 ? i * 0.22 : 0, ease, layout: { duration: 0.9, ease } }}
              >
                {phase === 0
                  ? <span className="hd-doc" aria-hidden="true"><i /><i /><i /></span>
                  : <span className="hd-av" style={{ animationDelay: phase === 1 ? `${i * 450 + 150}ms` : '0ms' }}><Avatar name={p.name} /></span>}
                <div className="hd-who">
                  {phase === 0 ? (
                    <>
                      <b>{p.name.toLowerCase().replace(' ', '-')}.pdf</b>
                      <span className="hd-up"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.4 + i * 0.22 }} /></span>
                    </>
                  ) : (
                    <><b>{p.name}</b><span>{p.role}, {p.years} years</span></>
                  )}
                </div>
                <div className="hd-skills">
                  {phase > 0 && p.skills.map((s, k) => (
                    <motion.span
                      key={s} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }}
                      transition={{ delay: phase === 1 ? i * 0.45 + 0.4 + k * 0.1 : 0, duration: 0.4 }}
                    >{s}</motion.span>
                  ))}
                </div>
                <div className="hd-score">
                  {phase > 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: phase === 2 ? i * 0.15 : 0 }}>
                      <span className="bar">
                        <motion.span
                          initial={{ scaleX: phase === 2 ? 0 : p.score / 100 }} animate={{ scaleX: p.score / 100 }}
                          transition={{ duration: 1.2, delay: i * 0.15, ease }}
                        />
                      </span>
                      <b>{p.score}%</b>
                    </motion.div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
        {phase === 1 && active && <div className="hd-scan" aria-hidden="true"><i /></div>}

        <div className="hd-steps">
          {phases.map((p, i) => (
            <button key={p.name} type="button" onClick={() => goTo(i)} aria-current={phase === i ? 'step' : undefined}>
              <span>
                <i
                  key={`${phase}-${run}-${active}`}
                  className={i < phase || (i === phase && !active) ? 'done' : i === phase ? 'run' : ''}
                  style={{ animationDuration: `${durations[i]}ms` }}
                />
              </span>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {phase === 3 && ranked.slice(0, 2).map((p, i) => (
          <motion.article
            key={p.name} className={`hd-card hd-card-${i}`}
            initial={{ opacity: 0, scale: 0.86, filter: 'blur(16px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }} transition={{ duration: 0.8, delay: 0.7 + i * 0.25, ease }}
          >
            <Ring value={p.score} size={72} stroke={6}><b>{p.score}%</b></Ring>
            <div>
              <h2>{p.name}</h2>
              <p>{p.role}</p>
              <p className="hd-status">{p.status}</p>
            </div>
            <dl>
              <div><dt>Skills match</dt><dd>{p.score}%</dd></div>
              <div><dt>Experience</dt><dd>{p.years} years</dd></div>
            </dl>
          </motion.article>
        ))}
      </AnimatePresence>
    </div>
  );
}
