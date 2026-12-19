import { useState } from 'react';
import { Avatar, Bar, Focus, SampleNote } from '../../components/ui';
import { Head, HeroCopy, Page, Stages, Strands, Swap, Tick, useAuto } from '../../components/lux';
import ScoreBoard from '../../demos/ScoreBoard';

const path = '/ai-candidate-scoring/';
const people = [
  { name: 'Alex Morgan', years: 8, degree: 'BSc Computer Science', last: 'Lead Engineer', skills: ['React', 'Node.js', 'AWS'], v: [97, 95, 92, 96], all: 96, status: 'Highly recommended' },
  { name: 'Jordan Lee', years: 6, degree: 'BEng Software', last: 'Software Engineer', skills: ['React', 'Testing'], miss: ['AWS'], v: [88, 82, 90, 94], all: 89, status: 'Recommended' },
  { name: 'Mina Park', years: 4, degree: 'MSc Data Systems', last: 'Back-end Engineer', skills: ['Node.js', 'Databases'], miss: ['AWS'], v: [92, 78, 96, 84], all: 86, status: 'Recommended' },
];
const criteria = ['Skills', 'Experience', 'Qualifications', 'Role compatibility'];

/** Literal liquid in glass: each vessel fills to the figure being discussed. */
function Vessels() {
  const auto = useAuto(4);
  const { phase, ref, active } = auto;
  return (
    <div className="cv" ref={ref}>
      <div className={`cv-row${active ? ' is-live' : ''}`}>
        {people.map((p) => {
          const level = [7, p.v[0], p.v[1], p.all][phase];
          return (
            <article key={p.name} className="cv-vessel">
              <div className="cv-liquid" style={{ transform: `translateY(${100 - level}%)` }} aria-hidden="true">
                <svg viewBox="0 0 800 40" preserveAspectRatio="none"><path d="M0 20Q50 4 100 20T200 20T300 20T400 20T500 20T600 20T700 20T800 20V40H0Z" /></svg>
              </div>
              <header><Avatar name={p.name} size={48} /><p><b>{p.name}</b><span>{p.last}</span></p></header>
              <Swap at={phase}>
                <dl className="cv-facts"><div><dt>Experience</dt><dd>{p.years} years</dd></div><div><dt>Qualification</dt><dd>{p.degree}</dd></div></dl>
                <ul className="cv-skills">{p.skills.map((s) => <li key={s}><Tick />{s}</li>)}{p.miss?.map((s) => <li key={s} className="miss">{s}, not shown</li>)}</ul>
                <div className="cv-bars">{criteria.map((c, i) => <div key={c}><span>{c}</span><b>{p.v[i]}</b><Bar value={phase === 2 ? p.v[i] : 0} /></div>)}</div>
                <p className="cv-status">{p.status}</p>
              </Swap>
              <footer><Swap at={phase}>
                <span className="cv-wait">Profile read</span>
                <span><strong>{p.v[0]}</strong>Skills match</span>
                <span><strong>{p.v[1]}</strong>Experience relevance</span>
                <span><strong>{p.all}</strong>Overall match</span>
              </Swap></footer>
            </article>
          );
        })}
      </div>
      <Stages auto={auto} label="candidate scoring demonstration" names={['Candidate profiles', 'Skills matching', 'Comparison', 'Evaluation']} />
      <SampleNote>Illustrative scores for sample candidates.</SampleNote>
    </div>
  );
}

const match = [
  ['Five or more years in back-end engineering', '8 years, most recently as Lead Engineer', 'Shown'],
  ['Hands-on work with AWS', 'Led a cloud migration to AWS at Northline', 'Shown'],
  ['Degree in a related field', 'BSc Computer Science', 'Shown'],
  ['Experience managing a large team', 'Led a team of five engineers', 'Partly shown'],
];
function Docking() {
  const auto = useAuto(match.length);
  const { phase, ref } = auto;
  return (
    <div className="cd" ref={ref}>
      <div className="cd-labels" aria-hidden="true"><span>What the role asks for</span><span>What the resume shows</span></div>
      <ol>
        {match.map(([a, b, r], i) => (
          <li key={a} className={`${i <= phase ? 'is-in' : ''}${i === phase ? ' is-on' : ''}`}>
            <p>{a}</p><p>{b}</p><span className={r === 'Shown' ? '' : 'part'}>{r === 'Shown' ? <Tick /> : <i />}{r}</span>
          </li>
        ))}
      </ol>
      <Stages quiet auto={auto} label="requirement matching" names={match.map((m) => m[0])} />
      <SampleNote>Sample role and resume for Alex Morgan.</SampleNote>
    </div>
  );
}

const roles = [
  { t: 'Software Engineer', at: 'Harbor', from: 2018, to: 2020.5, text: 'First production role. Builds the front-end and service foundations this job asks for.' },
  { t: 'Back-end Engineer', at: 'Kestrel', from: 2020.5, to: 2023, text: 'Moves into services at scale. The closest match to the day-to-day work of the role.' },
  { t: 'Lead Engineer', at: 'Northline', from: 2023, to: 2026, text: 'Adds cloud and team leadership, the most senior requirements on the job description.' },
];
const lanes = [['React', 2018, 2022], ['Node.js', 2019, 2026], ['AWS', 2021.5, 2026], ['Leadership', 2023, 2026]];
const x = (y) => ((y - 2018) / 8) * 100;
function Career() {
  const auto = useAuto(roles.length);
  const { phase, ref, goTo } = auto;
  const r = roles[phase];
  return (
    <div className="ct" ref={ref}>
      <div className="ct-plot">
        <div className="ct-window" style={{ left: `${x(r.from)}%`, width: `${x(r.to) - x(r.from)}%` }} aria-hidden="true" />
        <div className="ct-roles">
          {roles.map((o, i) => (
            <button key={o.t} type="button" aria-pressed={i === phase} onClick={() => goTo(i)} style={{ left: `${x(o.from)}%`, width: `${x(o.to) - x(o.from)}%` }}><b>{o.t}</b><span>{o.at}</span></button>
          ))}
        </div>
        {lanes.map(([n, a, b]) => {
          const s = Math.max(a, r.from);
          const e = Math.min(b, r.to);
          return (
            <div key={n} className={`ct-lane${e > s ? ' is-on' : ''}`}>
              <span style={{ left: `${x(a)}%` }}>{n}</span>
              <i style={{ left: `${x(a)}%`, width: `${x(b) - x(a)}%` }} />
              <i className="lit" style={{ left: `${x(s)}%`, width: `${Math.max(0, x(e) - x(s))}%` }} />
            </div>
          );
        })}
        <div className="ct-years" aria-hidden="true">{[2018, 2020, 2022, 2024, 2026].map((y) => <span key={y} style={{ left: `${x(y)}%` }}>{y}</span>)}</div>
      </div>
      <Swap at={phase} className="ct-text">{roles.map((o) => <p key={o.t}>{o.text}</p>)}</Swap>
      <Stages quiet auto={auto} label="career timeline" names={roles.map((o) => o.t)} />
      <SampleNote>Sample career history for Alex Morgan.</SampleNote>
    </div>
  );
}

const pairs = [[0, 1], [0, 2], [1, 2]];
const reads = ['Alex leads on experience. Jordan is close on role compatibility.', 'Mina has the stronger qualifications. Alex leads everywhere else.', 'Jordan fits the role more closely. Mina brings deeper skills and qualifications.'];
function Butterfly() {
  const auto = useAuto(pairs.length);
  const { phase, ref, goTo } = auto;
  const [a, b] = pairs[phase].map((i) => people[i]);
  return (
    <div className="cb" ref={ref}>
      <div className="cb-panel lx-glass">
        <div className="cb-heads" key={phase}>
          <div><Avatar name={a.name} size={56} /><p><b>{a.name}</b><span>{a.all}% overall</span></p></div>
          <div><p><b>{b.name}</b><span>{b.all}% overall</span></p><Avatar name={b.name} size={56} /></div>
        </div>
        {criteria.map((c, i) => (
          <div key={c} className="cb-row">
            <b>{a.v[i]}</b><span className={`cb-bar l${a.v[i] >= b.v[i] ? ' win' : ''}`}><i style={{ transform: `scaleX(${a.v[i] / 100})` }} /></span>
            <em>{c}</em>
            <span className={`cb-bar${b.v[i] >= a.v[i] ? ' win' : ''}`}><i style={{ transform: `scaleX(${b.v[i] / 100})` }} /></span><b>{b.v[i]}</b>
          </div>
        ))}
        <Swap at={phase} className="cb-read">{reads.map((t) => <p key={t}>{t}</p>)}</Swap>
      </div>
      <div className="cb-foot">
        <div className="choice" role="group" aria-label="Choose a pair to compare">
          {pairs.map(([m, n], i) => <button key={i} type="button" aria-pressed={i === phase} onClick={() => goTo(i)}>{people[m].name.split(' ')[0]} and {people[n].name.split(' ')[0]}</button>)}
        </div>
        <Stages quiet auto={auto} label="candidate comparison" names={['Alex and Jordan', 'Alex and Mina', 'Jordan and Mina']} />
      </div>
      <SampleNote />
    </div>
  );
}

const why = [
  ['Skills', 97, 'React, Node.js and AWS all appear in recent, shipped work.'],
  ['Experience', 95, 'Eight years in related roles, the last three leading engineers.'],
  ['Qualifications', 92, 'A computer science degree that meets the stated requirement.'],
  ['Role compatibility', 96, 'The profile as a whole lines up closely with the job description.'],
];
function Behind() {
  const auto = useAuto(why.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="cw" ref={ref}>
      <div className="cw-num" aria-hidden="true"><Swap at={phase}>{why.map(([k, v]) => <strong key={k}>{v}</strong>)}</Swap></div>
      <div>
        <Head title={'Look behind\nthe number'}>An overall match is only useful when you can see what produced it.</Head>
        <ul>
          {why.map(([k, v, d], i) => (
            <li key={k} className={i === phase ? 'is-on' : ''}>
              <button type="button" aria-expanded={i === phase} onClick={() => goTo(i)}><b>{k}</b><span>{v}</span></button>
              <div><p>{d}</p></div>
            </li>
          ))}
        </ul>
        <Stages quiet auto={auto} label="scoring insights" names={why.map((w) => w[0])} />
        <SampleNote />
      </div>
    </div>
  );
}

const brief = [
  ['Alex Morgan', 'Relevant experience at senior level', 'Leading larger teams'],
  ['Jordan Lee', 'Close overall fit with the role', 'Hands-on cloud work'],
  ['Mina Park', 'Strong skills and qualifications', 'Recent shipped projects'],
];
function Decide() {
  const [pick, setPick] = useState({});
  const n = (o) => brief.filter(([p]) => pick[p] === o).length;
  const made = ['Advance', 'Discuss', 'Hold'].filter(n).map((o) => `${n(o)} to ${o.toLowerCase()}`).join(', ');
  return (
    <div className="cs">
      {brief.map(([name, good, ask]) => (
        <div key={name} className={`cs-row${pick[name] ? ` is-${pick[name].toLowerCase()}` : ''}`}>
          <div className="cs-who"><Avatar name={name} size={48} /><b>{name}</b></div>
          <p><span>Strongest signal</span>{good}</p>
          <p><span>Worth asking about</span>{ask}</p>
          <div className="choice" role="group" aria-label={`Your decision on ${name}`}>
            {['Hold', 'Discuss', 'Advance'].map((o) => <button key={o} type="button" aria-pressed={pick[name] === o} onClick={() => setPick((p) => ({ ...p, [name]: p[name] === o ? null : o }))}>{o}</button>)}
          </div>
        </div>
      ))}
      <p className="cs-sum" role="status">{made ? `Your shortlist so far: ${made}.` : 'Try it. The choice is always yours to make.'}</p>
      <SampleNote>Sample candidates. Choices on this page are not saved.</SampleNote>
    </div>
  );
}

export default function ScoringPage() {
  return (
    <Page
      path={path} next="/ai-voice-interviews/" className="lx-scoring"
      seo="AI candidate scoring across skills, experience, qualifications and role compatibility, with a ranked shortlist for your hiring team."
      cta={{ title: 'Start with the people\nwho fit the role.', text: 'See how candidate scoring works with your own job requirements.' }}
    >
      <section className="lx-hero lx-crystal cv-hero" data-tone="light">
        <Strands from={[300, 320, 120, 500, 620, 420, 1100, 120, 260]} to={[820, 280, 700, 540, 900, 760, 1160, 420, 700]} n={54} />
        <div className="wrap">
          <HeroCopy path={path} title={'See the Fit\nBeyond the Resume.'}>
            Evaluate and compare every candidate on skills, experience, qualifications and role compatibility, measured against your job requirements.
          </HeroCopy>
          <Vessels />
        </div>
      </section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head kind="split" title={'Matched to the role,\nline by line'}>Scoring starts from your job requirements, so the same person can rank differently for a different job.</Head>
        <Docking />
      </div></section>

      <section className="lx-sec lx-char" data-tone="dark"><div className="wrap">
        <Head title={'Skills make sense\nin context'}>See where each skill was used, for how long, and how relevant that work is to this role.</Head>
        <Career />
      </div></section>

      <section className="lx-sec lx-mist" data-tone="light"><div className="wrap">
        <Head kind="center" title={'Two strong candidates.\nOne clear view.'} />
        <Focus><Butterfly /></Focus>
      </div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap"><Behind /></div></section>

      <section className="lx-sec lx-night" data-tone="dark"><div className="wrap">
        <Head kind="split" title={'Change the question.\nWatch the order move.'}>A ranked shortlist for the role, viewed through whichever criterion matters most to you.</Head>
        <ScoreBoard />
      </div></section>

      <section className="lx-sec lx-crystal" data-tone="light"><div className="wrap">
        <Head title={'Scores inform.\nPeople decide.'}>A score shows your team where to look first. Who moves forward is a human decision.</Head>
        <Decide />
      </div></section>
    </Page>
  );
}
