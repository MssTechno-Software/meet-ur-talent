import { useState } from 'react';
import { motion } from 'motion/react';
import { Avatar, Bar, Focus, Ring, SampleNote } from '../../components/ui';
import { Head, HeroCopy, Page, Stages, Strands, Swap, Tick, useAuto } from '../../components/lux';

const path = '/candidate-evaluation-reports/';
const axes = ['Skills analysis', 'Experience relevance', 'Qualification match', 'Interview performance', 'Communication insights'];
const people = [
  { name: 'Alex Morgan', v: [97, 95, 92, 91, 86], all: 93, note: 'Deep back-end experience and clear reasoning under pressure.' },
  { name: 'Jordan Lee', v: [88, 82, 90, 93, 95], all: 89, note: 'Strongest interview of the three, and explains ideas simply.' },
  { name: 'Mina Park', v: [92, 78, 96, 80, 83], all: 86, note: 'Excellent technical grounding, with less time in production roles.' },
];
const quality = [82, 86, 91, 84, 93, 88, 90, 95];

function Folio() {
  const auto = useAuto(4);
  const { phase, ref, active } = auto;
  const on = (k) => (phase >= k ? ' is-in' : '');
  return (
    <div className="rf" ref={ref}>
      <div className="rf-scene">
        <div className="rf-back" aria-hidden="true" />
        <article className="rf-sheet">
          <header><Avatar name="Alex Morgan" size={54} /><p><b>Alex Morgan</b><span>Candidate evaluation, Senior Software Engineer</span></p></header>
          <dl className="rf-facts">
            {[['Experience', '8 years'], ['Qualification', 'BSc Computer Science'], ['Last role', 'Lead Engineer']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="rf-cols">
            <section className={`rf-block${on(1)}`}>
              <h2>Skills evaluation</h2>
              {[['Back-end', 97], ['Cloud', 92], ['Reliability', 94]].map(([k, v]) => <div key={k} className="rf-skill"><span>{k}</span><b>{v}</b><Bar value={phase >= 1 ? v : 0} /></div>)}
            </section>
            <section className={`rf-block${on(1)}`}>
              <h2>Interview assessment</h2>
              <div className="rf-cols8" role="img" aria-label={`Response quality by question: ${quality.join(', ')}`}>{quality.map((q, i) => <i key={i} style={{ height: `${phase >= 1 ? q : 4}%`, transitionDelay: `${i * 60}ms` }} />)}</div>
              <p className="rf-cap">Response quality, questions 1 to 8</p>
            </section>
          </div>
          <section className={`rf-block rf-words${on(2)}`}>
            <h2>Structured feedback</h2>
            <p>Explains the order of work clearly and checks results against evidence.</p>
            <p>Ask more about leading larger teams in the next round.</p>
          </section>
          {phase === 2 && active && <span className="rf-scan" aria-hidden="true" />}
        </article>
        <aside className={`rf-sum lx-glass${phase === 3 ? ' is-on' : ''}`} aria-label="Evaluation summary">
          <Ring key={String(phase === 3)} value={phase === 3 ? 93 : 0} size={82} stroke={7}><b>93</b></Ring>
          <p><b>Evaluation summary</b><span>Strong match. Ready for your team to review.</span></p>
        </aside>
      </div>
      <Stages auto={auto} label="report demonstration" names={['Candidate data', 'Assessment', 'Report generation', 'Summary']} />
      <SampleNote>Illustrative report for a sample candidate.</SampleNote>
    </div>
  );
}

const point = (i, v) => {
  const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
  // Plotted from 60 to 100 so differences between strong candidates stay visible.
  const r = ((Math.max(v, 60) - 60) / 40) * 168 + 14;
  return [Math.cos(a) * r, Math.sin(a) * r];
};
const shape = (v) => `M${v.map((n, i) => point(i, n).map((c) => c.toFixed(1)).join(' ')).join('L')}Z`;
const tells = ['Which of the skills the role needs are present, and how strongly.', 'How closely past work relates to this position.', 'Whether education and credentials meet your requirements.', 'How well the candidate answered across the interview.', 'How clearly the candidate explains their thinking.'];
function Overview() {
  const auto = useAuto(axes.length);
  const { phase, ref, goTo } = auto;
  const [cur, setCur] = useState(0);
  const p = people[cur];
  return (
    <div className="ro" ref={ref}>
      <div className="ro-people" role="group" aria-label="Choose a candidate">
        {people.map((c, i) => <button key={c.name} type="button" aria-pressed={i === cur} onClick={() => setCur(i)}><Avatar name={c.name} size={44} /><span><b>{c.name}</b>{c.all} overall</span></button>)}
        <p>{p.note}</p>
      </div>
      <svg viewBox="-260 -225 520 420" role="img" aria-label={`${p.name}: ${axes.map((a, i) => `${a} ${p.v[i]}`).join(', ')}. Scale runs from 60 to 100.`}>
        {[70, 80, 90, 100].map((r) => <path key={r} className="ro-grid" d={shape(axes.map(() => r))} />)}
        {axes.map((a, i) => { const [x, y] = point(i, 100); return <line key={a} className={`ro-grid${i === phase ? ' is-on' : ''}`} x2={x} y2={y} />; })}
        <motion.path className="ro-me" initial={false} animate={{ d: shape(p.v) }} transition={{ type: 'spring', stiffness: 80, damping: 18 }} />
        {axes.map((a, i) => {
          const [x, y] = point(i, p.v[i]);
          const [tx, ty] = point(i, 105);
          return (
            <g key={a} className={i === phase ? 'is-on' : ''}>
              <circle cx={x} cy={y} r={i === phase ? 8 : 4} />
              <text x={tx} y={ty + [-4, -10, 12, 12, -10][i]} textAnchor="middle">{a.split(' ')[0]}</text>
            </g>
          );
        })}
      </svg>
      <div className="ro-read">
        <ul>{axes.map((a, i) => <li key={a}><button type="button" aria-pressed={i === phase} onClick={() => goTo(i)}><span>{a}</span><b>{p.v[i]}</b></button></li>)}</ul>
        <Swap at={phase}>{tells.map((t) => <p key={t}>{t}</p>)}</Swap>
        <Stages quiet auto={auto} label="evaluation overview" names={axes} />
      </div>
    </div>
  );
}

const skills = [
  ['Service design', 4, 5, 'Rebuilt a billing service and explained each trade-off.'],
  ['Cloud infrastructure', 4, 4, 'Moved one service a week to AWS, each with a way back.'],
  ['Incident response', 3, 5, 'Two years as on-call lead, with specific examples.'],
  ['Team leadership', 4, 3, 'Led five engineers. Larger teams were not discussed.'],
];
function SkillDots() {
  const auto = useAuto(skills.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="rs" ref={ref}>
      <div className="rs-key"><span><i className="full" />Shown by the candidate</span><span><i className="need" />Needed for the role</span></div>
      <ul>
        {skills.map(([n, need, has, d], i) => (
          <li key={n} className={i === phase ? 'is-on' : ''}>
            <button type="button" onClick={() => goTo(i)} aria-pressed={i === phase} aria-label={`${n}: shown at ${has} of 5, needed at ${need} of 5. ${d}`}>
              <b>{n}</b>
              <span className="rs-dots" aria-hidden="true">{[1, 2, 3, 4, 5].map((k) => <i key={k} className={`${k <= has ? 'full' : ''}${k === need ? ' need' : ''}`} />)}</span>
              <span className="rs-why">{d}</span>
            </button>
          </li>
        ))}
      </ul>
      <Stages quiet auto={auto} label="skills assessment" names={skills.map((s) => s[0])} />
      <SampleNote>Illustrative levels for Alex Morgan.</SampleNote>
    </div>
  );
}

const moments = [
  [1, 'Tell me about your current role.', 'Sets out responsibilities in order, with little prompting.'],
  [3, 'Why did you start with the queue?', 'Gives the cause before the fix, then the result.'],
  [4, 'What went wrong along the way?', 'Honest but brief. One of the less detailed answers.'],
  [5, 'How did you know it had worked?', 'Cites a comparison made every week after the change.'],
  [8, 'What would you do differently today?', 'Names one concrete change and who it would help.'],
];
const W = 1200;
const H = 300;
const pt = (i) => [(i + 0.5) * (W / 8), H - 30 - ((quality[i] - 70) / 30) * (H - 70)];
const curve = quality.map((_, i) => {
  const [x, y] = pt(i);
  if (!i) return `M${x} ${y}`;
  const [px, py] = pt(i - 1);
  return `C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}`;
}).join('');
function Performance() {
  const auto = useAuto(moments.length);
  const { phase, ref, goTo } = auto;
  const at = moments[phase][0] - 1;
  const [cx, cy] = pt(at);
  return (
    <div className="rp" ref={ref}>
      <div className="rp-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Response quality by question, on a scale from 70 to 100: ${quality.map((q, i) => `question ${i + 1}, ${q}`).join('; ')}`}>
          <defs><linearGradient id="rp-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4d82ff" stopOpacity=".38" /><stop offset="1" stopColor="#4d82ff" stopOpacity="0" /></linearGradient></defs>
          {[80, 90, 100].map((g) => { const y = H - 30 - ((g - 70) / 30) * (H - 70); return <line key={g} x1="0" x2={W} y1={y} y2={y} />; })}
          <path d={`${curve}L${pt(7)[0]} ${H}L${pt(0)[0]} ${H}Z`} fill="url(#rp-fill)" /><path d={curve} className="rp-line" />
        </svg>
        <span className="rp-pin" style={{ left: `${(cx / W) * 100}%`, top: `${(cy / H) * 100}%` }}><b>{quality[at]}</b><i /></span>
      </div>
      <ol className="rp-axis">
        {quality.map((q, i) => {
          const m = moments.findIndex((o) => o[0] === i + 1);
          return <li key={i} className={m === phase ? 'is-on' : ''}>{m < 0 ? <span title={`Response quality ${q}`}>{i + 1}</span> : <button type="button" onClick={() => goTo(m)} title={`Response quality ${q}`} aria-label={`Question ${i + 1}, response quality ${q}`}>{i + 1}</button>}</li>;
        })}
      </ol>
      <p className="rp-axis-name">Question number. Response quality is shown from 70 to 100.</p>
      <Swap at={phase} className="rp-read">{moments.map(([n, q, d]) => <div key={n}><blockquote>{q}</blockquote><p>{d}</p></div>)}</Swap>
      <Stages quiet auto={auto} label="interview performance" names={moments.map((m) => `Question ${m[0]}`)} />
      <SampleNote>Illustrative figures for a sample interview.</SampleNote>
    </div>
  );
}

const leaves = [
  ['Skill analysis', 'Which skills the role needs, and how this person measures up.'],
  ['Interview insights', 'What stood out in the conversation, and what to ask next.'],
  ['Response quality', 'How well each answer addressed the question.'],
  ['Performance scores', 'Structured data that makes two candidates comparable.'],
];
const art = [
  <span className="rl-bars">{[92, 78, 88, 64, 81].map((w) => <i key={w} style={{ width: `${w}%` }} />)}</span>,
  <span className="rl-quote"><em>“Once the queue was steady, everything behind it got quieter.”</em><i /><i /><i /></span>,
  <span className="rl-cols">{quality.map((q, k) => <i key={k} style={{ height: `${(q - 60) * 2.6}%` }} />)}</span>,
  <span className="rl-score">93</span>,
];
function Leaves() {
  const auto = useAuto(leaves.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="rl-wrap" ref={ref}>
      <div className="rl-deck">
        {leaves.map(([t], i) => (
          // Positions run 0 (front), 1 (right), 2 (behind), 3 (left)
          <button key={t} type="button" className="rl-leaf" data-at={(i - phase + 4) % 4} onClick={() => goTo(i)} aria-pressed={i === phase} aria-label={`Show the ${t.toLowerCase()} page`}>
            <span className="rl-title">{t}</span>{art[i]}
          </button>
        ))}
      </div>
      <Swap at={phase} className="rl-text">{leaves.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</Swap>
      <Stages quiet auto={auto} label="report pages" names={leaves.map((l) => l[0])} />
    </div>
  );
}

const px = (i) => 60 + i * 220;
const py = (v) => 330 - ((v - 70) / 30) * 290;
function Parallel() {
  const auto = useAuto(people.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="rc" ref={ref}>
      <div className="rc-names" role="group" aria-label="Highlight a candidate">
        {people.map((p, i) => <button key={p.name} type="button" aria-pressed={i === phase} onClick={() => goTo(i)}><b>{p.name}</b><span>{p.note}</span></button>)}
        <Stages quiet auto={auto} label="report comparison" names={people.map((p) => p.name)} />
      </div>
      <div className="rc-plot">
        <svg viewBox="0 0 1000 390" role="img" aria-label={people.map((p) => `${p.name}: ${axes.map((a, i) => `${a} ${p.v[i]}`).join(', ')}`).join('. ')}>
          {axes.map((a, i) => <g key={a}><line x1={px(i)} x2={px(i)} y1="40" y2="330" /><text className={i % 2 ? 'alt' : undefined} x={px(i)} y="366" textAnchor={i === 4 ? 'end' : i ? 'middle' : 'start'}>{a.split(' ')[0]}</text></g>)}
          {[0, 1, 2].sort((a, b) => (a === phase) - (b === phase)).map((k) => (
            <g key={k} className={k === phase ? 'is-on' : ''}>
              <path d={`M${people[k].v.map((v, i) => `${px(i)} ${py(v)}`).join('L')}`} />
              {people[k].v.map((v, i) => <g key={i}><circle cx={px(i)} cy={py(v)} r={k === phase ? 8 : 5}><title>{`${people[k].name}, ${axes[i]}: ${v}`}</title></circle>{k === phase && <text className="val" x={px(i) + (i === 4 ? -14 : 14)} textAnchor={i === 4 ? 'end' : 'start'} y={py(v) - 14}>{v}</text>}</g>)}
            </g>
          ))}
        </svg>
        <SampleNote>Sample candidates. Each axis runs from 70 to 100.</SampleNote>
      </div>
    </div>
  );
}

const agenda = ['Confirm experience leading larger teams', 'Ask for an example of a decision that was reversed', 'Discuss how the candidate works with customer support'];
function Meeting() {
  const [done, setDone] = useState([true, false, false]);
  const [call, setCall] = useState(null);
  return (
    <div className="rm">
      <div className="rm-card lx-glass">
        <div className="sp-person"><Avatar name="Alex Morgan" size={48} /><p><b>Alex Morgan</b><span>For the next conversation</span></p></div>
        <ul>
          {agenda.map((a, i) => <li key={a}><label><input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))} /><i><Tick /></i><span>{a}</span></label></li>)}
        </ul>
        <div className="rm-call">
          <p role="status">{call ? `You marked Alex as “${call}”.` : 'Your team makes the call.'}</p>
          <div className="choice" role="group" aria-label="Your decision on Alex Morgan">{['Hold', 'Discuss', 'Advance'].map((o) => <button key={o} type="button" aria-pressed={call === o} onClick={() => setCall(call === o ? null : o)}>{o}</button>)}</div>
        </div>
      </div>
      <SampleNote>Sample discussion points. Choices on this page are not saved.</SampleNote>
    </div>
  );
}

export default function ReportsPage() {
  return (
    <Page
      path={path} next="/bulk-candidate-processing/" className="lx-reports"
      seo="AI-generated candidate evaluation reports with skill analysis, interview insights, response quality and performance scores."
      cta={{ title: 'Give every decision\nbetter evidence.', text: 'See a complete evaluation report, from first answer to final summary.' }}
    >
      <section className="lx-hero lx-silver rf-hero" data-tone="light">
        <Strands from={[120, 260, 360, 460, -60, 160, 1100, 420, 120]} to={[620, 300, 900, 500, 420, 660, 1100, 880, 620]} />
        <div className="wrap rf-grid">
          <HeroCopy path={path} title="Turn Candidate Insights Into Clearer Decisions.">
            One structured report for every candidate, bringing their resume, interview and evaluation together in a form your team can discuss.
          </HeroCopy>
          <Folio />
        </div>
      </section>

      <section className="lx-sec lx-char" data-tone="dark"><div className="wrap">
        <Head kind="split" title={'The whole candidate,\nat a glance'}>Five measures from the resume and the interview, drawn as one profile.</Head>
        <Overview />
        <SampleNote>Illustrative profiles of sample candidates. The chart runs from 60 to 100.</SampleNote>
      </div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head title={'Skills, measured against\nwhat the role needs'} />
        <SkillDots />
      </div></section>

      <section className="lx-sec lx-night" data-tone="dark"><div className="wrap">
        <Head kind="split" title={'See how the interview\nunfolded'}>Response quality across the conversation shows where a candidate was strongest, and where to ask more.</Head>
        <Performance />
      </div></section>

      <section className="lx-sec lx-mist" data-tone="light"><div className="wrap">
        <Head kind="center" title={'The same structure,\nevery time'}>Four parts, in the same order, for every candidate.</Head>
        <Leaves />
        <SampleNote />
      </div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head title={'Comparable reports.\nBetter conversations.'} />
        <Parallel />
      </div></section>

      <section className="lx-sec lx-silver" data-tone="light"><div className="wrap rm-grid">
        <Head title={'Walk into the meeting\nprepared'}>Reports support the decision. They give your hiring team the same facts to discuss and the right questions to ask next.</Head>
        <Focus><Meeting /></Focus>
      </div></section>
    </Page>
  );
}
