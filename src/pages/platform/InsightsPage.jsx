import { useEffect, useState } from 'react';
import { Avatar, Focus, SampleNote } from '../../components/ui';
import { Head, HeroCopy, Page, Stages, Strands, Swap, useAuto } from '../../components/lux';
import { rand } from '../../lib/hooks';
import InsightSearch from '../../demos/InsightSearch';

const path = '/searchable-interview-insights/';

/** Types `text` while `run` is true; shows it whole when resting. */
function useTyped(text, run, rest) {
  const [n, setN] = useState(rest ? text.length : 0);
  useEffect(() => {
    if (!run) { setN(rest ? text.length : 0); return undefined; }
    let k = 0;
    setN(0);
    const id = setInterval(() => { k += 1; setN(k); if (k >= text.length) clearInterval(id); }, 130);
    return () => clearInterval(id);
  }, [text, run, rest]);
  return text.slice(0, n);
}

const lines = [
  ['q', 'Tell me about a project you are proud of.'],
  ['a', ['I led five engineers through a cloud ', 'migration', '. We moved one service a week.']],
  ['q', 'What made it work?'],
  ['a', ['Every step of the ', 'migration', ' had a way back, so nobody was afraid to move.']],
];
const found = [
  ['Alex Morgan', 'Every step of the migration had a way back.', 'Cloud, planning'],
  ['Jordan Lee', 'I wrote the tests that let the migration go ahead.', 'Testing, quality'],
  ['Mina Park', 'The migration started with one slow query.', 'Databases, performance'],
];
function HeroSearch() {
  const auto = useAuto(4);
  const { phase, ref } = auto;
  const typed = useTyped('migration', phase === 1, phase > 1);
  return (
    <div className={`ih ih-${phase}`} ref={ref}>
      <div className="ih-bar lx-glass" role="img" aria-label="Sample search for the word migration">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        <p>{typed || <span>Search skills or answers</span>}{phase === 1 && <i />}</p><em>{phase > 1 ? '3 answers' : ''}</em>
      </div>
      <div className="ih-body">
        <aside className="ih-who lx-glass">
          <Avatar name="Alex Morgan" size={64} /><b>Alex Morgan</b><span>Senior Software Engineer</span>
          <ul>{['Opening', 'Experience', 'Problem solving', 'Teamwork'].map((s, i) => <li key={s} className={i === 1 ? 'is-on' : ''}>{s}</li>)}</ul>
        </aside>
        <div className="ih-script">
          <h2>First-round interview transcript</h2>
          {lines.map(([k, t], i) => (
            <p key={i} className={k}>{k === 'q' ? t : <>{t[0]}<mark>{t[1]}</mark>{t[2]}</>}</p>
          ))}
        </div>
        <div className="ih-found">
          {found.map(([n, t, s], i) => (
            <article key={n} className="lx-glass" style={{ transitionDelay: phase > 1 ? `${i * 140}ms` : '0ms' }}><b>{n}</b><p>{t}</p><span>{s}</span></article>
          ))}
        </div>
      </div>
      <Stages auto={auto} label="interview search demonstration" names={['Transcript', 'Search', 'Highlighted results', 'Relevant insights']} />
      <SampleNote>Illustrative search over sample interviews.</SampleNote>
    </div>
  );
}

const terms = ['teamwork', 'customers', 'reliability', 'leadership'];
const COLS = 12;
const ROWS = 34;
/** Twelve interviews side by side. One term lights up wherever it was spoken. */
function Archive() {
  const auto = useAuto(terms.length);
  const { phase, ref, goTo } = auto;
  const hits = Array.from({ length: COLS }, (_, c) => Array.from({ length: ROWS }, (_, r) => rand(c * 91 + r * 7 + phase * 331) > 0.945));
  const total = hits.flat().filter(Boolean).length;
  const inN = hits.filter((c) => c.some(Boolean)).length;
  return (
    <div className="ia" ref={ref}>
      <div className="ia-terms" role="group" aria-label="Choose a term">
        {terms.map((t, i) => <button key={t} type="button" aria-pressed={i === phase} onClick={() => goTo(i)}>{t}</button>)}
      </div>
      <div className="ia-field" role="img" aria-label={`${terms[phase]} appears ${total} times across ${inN} of ${COLS} sample interviews`}>
        {hits.map((col, c) => (
          <div key={c}>{col.map((h, r) => <i key={r} className={h ? 'hit' : ''} style={{ width: `${34 + rand(c * 13 + r) * 66}%`, transitionDelay: `${c * 45}ms` }} />)}</div>
        ))}
      </div>
      <div className="ia-foot">
        <p><b>{total}</b> mentions in <b>{inN}</b> of {COLS} interviews</p>
        <Stages quiet auto={auto} label="archive search" names={terms} />
      </div>
      <SampleNote>Sample data. Each column stands for one interview, each line for one passage.</SampleNote>
    </div>
  );
}

const asks = [
  ['How do they handle disagreement?', [['Jordan Lee', 'I ask what they are worried about first. Usually we are protecting against different risks.'], ['Alex Morgan', 'I write down both options and what each one would cost us to undo.'], ['Mina Park', 'I look for the number we both trust and start there.']]],
  ['How do they learn something new?', [['Mina Park', 'I fix something small in the first week, then write the guide I wish I had.'], ['Jordan Lee', 'I read the tests before the code. They tell you what people cared about.'], ['Alex Morgan', 'I sit with support for a day. You learn the product from its problems.']]],
  ['How do they define good work?', [['Alex Morgan', 'It is quiet. Nobody has to think about it after you ship.'], ['Mina Park', 'Somebody else can change it without asking me first.'], ['Jordan Lee', 'Tests that fail for one reason, and customers who never see them fail.']]],
];
function Answers() {
  const auto = useAuto(asks.length, 5000);
  const { phase, ref } = auto;
  return (
    <div className="iq" ref={ref}>
      <div className="iq-left">
        <Head title={'One question.\nEvery answer.'}>Bring related responses together and read how each candidate approached the same subject.</Head>
        <Stages quiet auto={auto} label="candidate responses" names={asks.map((a) => a[0])} />
        <SampleNote>Sample candidates and responses.</SampleNote>
      </div>
      <Swap at={phase}>
        {asks.map(([q, list]) => (
          <div key={q} className="iq-set"><h3>{q}</h3>{list.map(([n, t]) => <blockquote key={n}><p>{t}</p><footer><Avatar name={n} size={30} />{n}</footer></blockquote>)}</div>
        ))}
      </Swap>
    </div>
  );
}

const chapters = [
  ['Opening', 'Tell me about your current role.', 'I lead the platform team at Northline. Five of us look after billing and payments.'],
  ['Experience', 'Tell me about leading the cloud migration.', 'We moved one service a week to AWS, and every move had a way back.'],
  ['Problem solving', 'Why did you start with the queue?', 'Most failures came from retries piling up. Once the queue was steady, everything behind it got quieter.'],
  ['Teamwork', 'What would you do differently today?', 'I would bring support in before the design was finished, not after.'],
];
function Reader() {
  const auto = useAuto(chapters.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="ir" ref={ref}>
      <ol className="ir-index" aria-label="Transcript sections">
        {chapters.map(([c], i) => <li key={c}><button type="button" aria-pressed={i === phase} onClick={() => goTo(i)}>{c}</button></li>)}
      </ol>
      <div className="ir-page lx-glass">
        <div className="ir-roll" style={{ '--at': phase }}>
          {chapters.map(([c, q, a], i) => (
            <section key={c} className={i === phase ? 'is-on' : ''}><h3>{c}</h3><p className="q">{q}</p><p className="a">{a}</p></section>
          ))}
        </div>
      </div>
      <Stages quiet auto={auto} label="transcript sections" names={chapters.map((c) => c[0])} />
      <SampleNote>Sample transcript for Alex Morgan.</SampleNote>
    </div>
  );
}

const film = [
  [9, 'Question 1', 'Five of us look after billing and payments.', 'Scope of role'],
  [34, 'Question 3', 'Once the queue was steady, everything behind it got quieter.', 'Root cause analysis'],
  [58, 'Question 5', 'We compared failed payments week over week.', 'Evidence of results'],
  [88, 'Question 8', 'I would bring support in before the design was finished.', 'Reflection'],
];
function Moments() {
  const auto = useAuto(film.length);
  const { phase, ref, goTo } = auto;
  return (
    <div className="im" ref={ref}>
      <Swap at={phase} className="im-quote">{film.map(([, w, t, s]) => <div key={w}><blockquote>{t}</blockquote><p><b>{s}</b>{w}</p></div>)}</Swap>
      <div className="im-track">
        <div aria-hidden="true">{Array.from({ length: 130 }, (_, i) => {
          const at = (i / 129) * 100;
          return <i key={i} className={Math.abs(at - film[phase][0]) < 4.5 ? 'is-on' : ''} style={{ height: `${12 + 88 * Math.abs(Math.sin(i * 0.41) * Math.cos(i * 0.13 + 0.6))}%` }} />;
        })}</div>
        {film.map(([x, w], i) => <button key={w} type="button" style={{ left: `${x}%` }} aria-pressed={i === phase} onClick={() => goTo(i)} aria-label={`Show the moment from ${w.toLowerCase()}`}><i /></button>)}
      </div>
      <Stages quiet auto={auto} label="interview moments" names={film.map((f) => f[1])} />
      <SampleNote>Illustrative moments from one sample interview.</SampleNote>
    </div>
  );
}

const fields = [
  ['Key skills', ['AWS', 'Leadership', 'Planning']],
  ['Communication depth', ['Explains the method, then the reason']],
  ['Evaluation summary', ['Plans change in small steps and builds a team that can run without them']],
];
function Structured() {
  const auto = useAuto(fields.length);
  const { phase, ref, goTo } = auto;
  const mark = (i) => `it-m${i === phase ? ' is-on' : ''}`;
  return (
    <div className="it" ref={ref}>
      <p className="it-raw">“<span className={mark(0)}>I led five engineers. We moved one service a week to AWS,</span> and <span className={mark(1)}>every move had a way back, because people work better when a mistake can be undone.</span> <span className={mark(2)}>By the end, the team was running the moves without me.</span>”</p>
      <dl>
        {fields.map(([k, v], i) => (
          <div key={k} className={i === phase ? 'is-on' : ''}><dt><button type="button" aria-pressed={i === phase} onClick={() => goTo(i)}>{k}</button></dt><dd>{v.map((t) => <span key={t}>{t}</span>)}</dd></div>
        ))}
      </dl>
      <Stages quiet auto={auto} label="structured information" names={fields.map((f) => f[0])} />
      <SampleNote>Sample answer with illustrative notes.</SampleNote>
    </div>
  );
}

export default function InsightsPage() {
  return (
    <Page
      path={path} next="/ai-resume-screening/" className="lx-insights"
      seo="Searchable interview insights: complete transcripts, key skills and evaluation summaries your hiring team can share."
      cta={{ title: 'Put every interview\nwithin reach.', text: 'See how your team can search what candidates actually said.' }}
    >
      <section className="lx-hero lx-crystal ih-hero" data-tone="light">
        <Strands from={[520, 260, 200, 460, 300, 420, 1120, 620, 300]} to={[640, 300, 900, 500, 760, 520, 1080, 160, 760]} n={50} />
        <div className="wrap">
          <HeroCopy path={path} title={'Every Interview Has\nSomething Worth Finding.'}>
            Complete interview transcripts, with candidate responses your hiring team can search.
          </HeroCopy>
          <HeroSearch />
        </div>
      </section>

      <section className="lx-sec lx-night" data-tone="dark"><div className="wrap">
        <Head kind="split" title={'Search across\nevery conversation'}>Look for a skill or a phrase, and see every interview where it came up.</Head>
        <Archive />
      </div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap"><Answers /></div></section>

      <section className="lx-sec lx-mist" data-tone="light"><div className="wrap">
        <Head kind="center" title={'Read it the way\nit was said'}>A complete record of what was asked and how each candidate replied.</Head>
        <Reader />
      </div></section>

      <section className="lx-sec lx-char" data-tone="dark"><div className="wrap">
        <Head title={'The moments\nworth repeating'} />
        <Moments />
      </div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head kind="split" title={'From a spoken answer\nto a clear record'}>Key skills, communication depth and a summary sit beside the words they came from.</Head>
        <Structured />
      </div></section>

      <section className="lx-sec lx-crystal ix" data-tone="light"><div className="wrap">
        <Head title="Try a search">Type a word or choose one below. This is a working search over six sample answers.</Head>
        <Focus><InsightSearch /></Focus>
      </div></section>
    </Page>
  );
}
