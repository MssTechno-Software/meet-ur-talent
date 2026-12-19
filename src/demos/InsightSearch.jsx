import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Avatar, SampleNote } from '../components/ui';

const data = [
  { who: 'Alex Morgan', q: 'Why did you start with the queue?', a: 'Most failures came from retries piling up. Once the queue was steady, everything behind it got quieter.', skills: ['Root cause analysis', 'Reliability'], sum: 'Looks for the cause before the fix, and explains the order of work clearly.' },
  { who: 'Alex Morgan', q: 'Tell me about leading the cloud migration.', a: 'I led five engineers. We moved one service a week to AWS, and every move had a way back.', skills: ['AWS', 'Leadership'], sum: 'Plans change in small, reversible steps and takes ownership of the team.' },
  { who: 'Jordan Lee', q: 'How do you handle disagreement in a review?', a: 'I ask what they are worried about first. Usually we are protecting against different risks, so we write both down.', skills: ['Communication', 'Teamwork'], sum: 'Turns conflict into a shared list of risks. Strong communication depth.' },
  { who: 'Jordan Lee', q: 'What does good testing look like to you?', a: 'Tests that fail for one reason. I keep testing close to what the customer sees, then add the edge cases.', skills: ['Testing', 'Quality'], sum: 'Practical view of quality, centred on the customer.' },
  { who: 'Mina Park', q: 'Describe a hard database problem.', a: 'A report took forty seconds. I read the query plan, added one index, and removed a join nobody needed.', skills: ['Databases', 'Performance'], sum: 'Methodical and evidence-led. Gives specific, checkable detail.' },
  { who: 'Mina Park', q: 'How do you learn a new codebase?', a: 'I fix something small in the first week. Then I write the guide I wish I had, and ask the team to correct it.', skills: ['Learning', 'Documentation'], sum: 'Learns by doing and leaves useful documentation behind.' },
];
const ideas = ['Team', 'AWS', 'Customer', 'Communication', 'Query'];

function Hit({ text, q }) {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'));
  return parts.map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : s));
}

export default function InsightSearch() {
  const [query, setQuery] = useState('Team');
  const [picked, setPicked] = useState(1);
  const q = query.trim();
  const found = useMemo(() => {
    const k = q.toLowerCase();
    return data.map((d, id) => ({ ...d, id })).filter((d) => [d.who, d.q, d.a, ...d.skills].join('\n').toLowerCase().includes(k));
  }, [q]);
  const open = found.find((d) => d.id === picked) || found[0];

  return (
    <div className="is">
      <label className="is-box">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search skills or answers" aria-label="Search sample interviews" />
        <span role="status">{found.length} {found.length === 1 ? 'answer' : 'answers'}</span>
      </label>
      <div className="is-ideas" role="group" aria-label="Try a search">
        {ideas.map((s) => <button key={s} type="button" aria-pressed={q.toLowerCase() === s.toLowerCase()} onClick={() => setQuery(s)}>{s}</button>)}
      </div>
      <div className="is-grid">
        {open && (
          <ul className="is-list">
            <AnimatePresence initial={false} mode="popLayout">
              {found.map((d) => (
                <motion.li key={d.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <button type="button" aria-pressed={open.id === d.id} onClick={() => setPicked(d.id)}>
                    <strong><Hit text={d.who} q={q} /></strong><span><Hit text={d.a} q={q} /></span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {open ? (
          <motion.article key={open.id} className="is-open" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.45 }}>
            <div className="sp-person"><Avatar name={open.who} size={40} /><p><b>{open.who}</b><span>First-round interview transcript</span></p></div>
            <p className="is-q"><Hit text={open.q} q={q} /></p>
            <blockquote><Hit text={open.a} q={q} /></blockquote>
            <div className="is-skills">{open.skills.map((s) => <span key={s}><Hit text={s} q={q} /></span>)}</div>
            <p className="is-sum"><b>Evaluation summary</b>{open.sum}</p>
          </motion.article>
        ) : (
          <p className="is-empty">Nobody in these sample interviews mentioned “{q}”. Try one of the searches above.</p>
        )}
      </div>
      <SampleNote>Working search over sample interviews. No real candidates are shown.</SampleNote>
    </div>
  );
}
