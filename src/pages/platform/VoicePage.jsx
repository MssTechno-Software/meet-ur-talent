import { Link } from 'react-router-dom';
import { Focus, Avatar, Bar, SampleNote } from '../../components/ui';
import { Head, HeroCopy, Orb, Page, Stages, Strands, Swap, useAuto, Wave } from '../../components/lux';
import VoiceInterview from '../../demos/VoiceInterview';

const path = '/ai-voice-interviews/';
const answer = 'Most failures came from retries piling up. Once the queue was steady, everything behind it got quieter.';

function HeroInterview() {
  const auto = useAuto(4);
  const { phase, active, ref } = auto;
  return (
    <div className="vh" ref={ref}>
      <div className="vh-window lx-glass">
        <div className="vh-top">
          <p><b>First-round interview</b><span>Senior Software Engineer</span></p>
          <div className="vh-count"><span>Question 3 of 8</span><i aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <s key={i} className={i < 2 ? 'done' : i === 2 ? 'on' : ''} />)}</i></div>
        </div>
        <div className="vh-stage">
          <Wave mode={['ai', 'me', 'me', 'idle'][phase]} active={active} gap={10} bar={4} />
          <Orb mode={phase === 0 ? 'ai' : 'me'} active={active} />
        </div>
        <div className="vh-question">
          <span>AI interviewer</span>
          <p>You rebuilt the billing service at Northline. Why did you start with the queue?</p>
        </div>
        <Swap at={phase} className="vh-reply">
          <p className="vh-hint">Question drawn from the candidate’s resume</p>
          <p className="vh-hint"><i className="lx-live" />Alex Morgan is answering</p>
          <div className="vh-script">
            <span>Live transcript</span>
            <p>{answer.split(' ').map((w, i) => <i key={i} style={{ transitionDelay: phase === 2 ? `${i * 130}ms` : '0ms' }}>{w} </i>)}</p>
          </div>
          <dl className="vh-signals">
            {[['Technical knowledge', 84], ['Problem solving', 88], ['Communication', 79]].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd><Bar value={phase === 3 ? v : 0} /></div>
            ))}
          </dl>
        </Swap>
      </div>
      <div className={`vh-person lx-glass${phase === 1 || phase === 2 ? ' is-on' : ''}`}>
        <Avatar name="Alex Morgan" size={44} />
        <p><b>Alex Morgan</b><span>{['Listening', 'Speaking', 'Being transcribed', 'Answer evaluated'][phase]}</span></p>
      </div>
      <Stages auto={auto} label="interview demonstration" names={['Question', 'Audio response', 'Transcript', 'Insights']} />
    </div>
  );
}

const steps = [
  ['Share the role', 'Start with the job description and the candidate’s resume.'],
  ['Questions are prepared', 'AI generates personalized questions from both documents.'],
  ['The candidate is interviewed', 'A spoken conversation that adapts to each answer, at any hour.'],
  ['Your team reviews', 'Evaluated responses and a complete transcript, ready to read.'],
];
const N = 148;
function Thread() {
  const auto = useAuto(steps.length);
  const { phase, ref, active } = auto;
  return (
    <div className="vt" ref={ref}>
      <div className="vt-wave" aria-hidden="true">
        {Array.from({ length: N }, (_, i) => {
          const part = Math.floor((i / N) * 4);
          // Flat for documents, small for drafts, full for speech, even again for the written record.
          const h = [10, 18 + 16 * Math.abs(Math.sin(i * 0.8)), 24 + 76 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11 + 1)), 22 + (i % 5 === 0 ? 0 : 12)][part];
          return <i key={i} className={`${part === phase ? 'on' : part < phase ? 'past' : ''}${part === phase && active ? ' live' : ''}`} style={{ height: `${h}%`, animationDelay: `${-(i * 137) % 1100}ms` }} />;
        })}
      </div>
      <ol>
        {steps.map(([t, d], i) => <li key={t} className={i === phase ? 'is-on' : ''}><h3>{t}</h3><p>{d}</p></li>)}
      </ol>
      <Stages quiet auto={auto} label="how interviews work" names={steps.map((s) => s[0])} />
    </div>
  );
}

const slots = [
  { h: 21.5, time: '9:30 pm', name: 'Alex, after a late shift', q: 'Why did you start with the queue?' },
  { h: 6.25, time: '6:15 am', name: 'Mina, before the commute', q: 'Describe a hard database problem.' },
  { h: 13, time: '1:00 pm', name: 'Jordan, over a lunch break', q: 'What does good testing look like to you?' },
];
function AnyHour() {
  const auto = useAuto(slots.length);
  const { phase, ref, active, goTo } = auto;
  return (
    <div className="va" ref={ref}>
      <div className="va-copy">
        <Head title={'An interview\nthat fits their day'}>Candidates interview when it suits them. There is no calendar to match and no timezone to work around.</Head>
        <ul>
          {slots.map((s, i) => (
            <li key={s.time}><button type="button" aria-pressed={i === phase} onClick={() => goTo(i)}><b>{s.time}</b><span>{s.name}</span></button></li>
          ))}
        </ul>
        <Stages quiet auto={auto} label="interview times" names={slots.map((s) => s.time)} />
      </div>
      <div className="va-dial">
        <svg viewBox="-300 -300 600 600" aria-hidden="true">
          {Array.from({ length: 96 }, (_, i) => (
            <line key={i} y1={i % 4 ? -276 : -268} y2="-288" transform={`rotate(${i * 3.75})`} className={i % 4 ? '' : 'hour'} />
          ))}
          {[['12 am', 0, -240], ['6 am', 244, 5], ['12 pm', 0, 252], ['6 pm', -244, 5]].map(([t, x, y]) => <text key={t} x={x} y={y}>{t}</text>)}
          <g className="va-hand" style={{ transform: `rotate(${(slots[phase].h / 24) * 360}deg)` }}><line y1="-200" y2="-290" /><circle cy="-282" r="9" /></g>
        </svg>
        <div className="va-phone">
          <div>
            <p className="va-clock">{slots[phase].time}</p>
            <Orb active={active} />
            <Swap at={phase}>{slots.map((s) => <p key={s.q} className="va-q">{s.q}</p>)}</Swap>
            <div className="va-mic"><Wave mode="me" active={active} gap={6} bar={2.6} /></div>
            <p className="va-state">Listening</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const origin = [
  { job: 'Own services that handle payments', cv: 'Rebuilt the billing service at Northline', q: 'You rebuilt the billing service at Northline. Why did you start with the queue?' },
  { job: 'Keep systems reliable through change', cv: 'Led a five-person cloud migration', q: 'You led five people through a cloud migration. How did you keep every move reversible?' },
  { job: 'Work closely with customer support', cv: 'On-call lead for two years', q: 'As on-call lead, what did support teach you that the dashboards could not?' },
];
function Origins() {
  const auto = useAuto(origin.length);
  const { phase, ref } = auto;
  const y = [50, 150, 250];
  return (
    <div className="vq" ref={ref}>
      <div className="vq-grid">
        <div className="vq-doc"><h3>Job description</h3><ul>{origin.map((o, i) => <li key={o.job} className={i === phase ? 'is-on' : ''}><span>{o.job}</span></li>)}</ul></div>
        <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">{y.map((v, i) => <path key={v} className={i === phase ? 'is-on' : ''} pathLength="1" d={`M0 ${v}C60 ${v} 40 150 100 150`} />)}</svg>
        <div className="vq-mid" aria-live="off"><Swap at={phase}>{origin.map((o) => <p key={o.q}>{o.q}</p>)}</Swap></div>
        <svg className="flip" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">{y.map((v, i) => <path key={v} className={i === phase ? 'is-on' : ''} pathLength="1" d={`M0 ${v}C60 ${v} 40 150 100 150`} />)}</svg>
        <div className="vq-doc"><h3>Resume</h3><ul>{origin.map((o, i) => <li key={o.cv} className={i === phase ? 'is-on' : ''}><span>{o.cv}</span></li>)}</ul></div>
      </div>
      <Stages quiet auto={auto} label="question examples" names={['Billing question', 'Migration question', 'Support question']} />
      <SampleNote>Sample job description, resume and questions.</SampleNote>
    </div>
  );
}

const notes = [
  ['Finds the cause first', 'Names the source of the problem before describing the fix.', 'Problem solving'],
  ['Checks the result', 'Describes a specific comparison made after the change.', 'Technical knowledge'],
  ['Keeps people in view', 'Looks past the numbers to what customers were still reporting.', 'Communication'],
];
function Annotated() {
  const auto = useAuto(notes.length);
  const { phase, ref, goTo } = auto;
  const P = ({ i, children }) => <span className={`vn-mark${i === phase ? ' is-on' : ''}`}>{children}</span>;
  return (
    <div className="vn" ref={ref}>
      <blockquote>
        “Most failures came from <P i={0}>retries piling up.</P> Once the queue was steady, everything got quieter. <P i={1}>We compared failed payments week over week,</P> and <P i={2}>I read the support tickets that were left.</P>”
      </blockquote>
      <div>
        <ul>
          {notes.map(([t, d, s], i) => (
            <li key={t} className={i === phase ? 'is-on' : ''}><button type="button" onClick={() => goTo(i)} aria-pressed={i === phase}><span>{s}</span><b>{t}</b><p>{d}</p></button></li>
          ))}
        </ul>
        <Stages quiet auto={auto} label="interview insights" names={notes.map((n) => n[0])} />
      </div>
    </div>
  );
}

const parts = [['Skill analysis', 94, 'Back-end depth, shown in shipped work'], ['Interview insights', 90, 'Explains trade-offs without being asked'], ['Response quality', 88, 'Answers the question, then adds detail'], ['Performance score', 91, 'Consistent across all eight questions']];
function Lifted() {
  const auto = useAuto(parts.length);
  const { phase, ref } = auto;
  return (
    <div className="vr" ref={ref}>
      <div className="vr-scene">
        <div className="vr-page">
          <div className="sp-person"><Avatar name="Alex Morgan" size={46} /><p><b>Alex Morgan</b><span>Interview evaluation</span></p></div>
          {parts.map(([k, v, d], i) => (
            <div key={k} className={`vr-strip${i === phase ? ' is-on' : ''}`}><p><b>{k}</b><span>{d}</span></p><strong>{v}</strong></div>
          ))}
        </div>
      </div>
      <div className="vr-copy">
        <Head title={'The conversation ends.\nThe report begins.'}>
          Every interview becomes a structured evaluation with skill analysis, interview insights, response quality and performance scores. <Link to="/candidate-evaluation-reports/">See evaluation reports</Link>
        </Head>
        <Stages quiet auto={auto} label="report sections" names={parts.map((p) => p[0])} />
        <SampleNote />
      </div>
    </div>
  );
}

export default function VoicePage() {
  return (
    <Page
      path={path} next="/candidate-evaluation-reports/" className="lx-voice"
      seo="AI voice interviews with personalized questions that adapt to each candidate in real time, evaluated responses and complete transcripts."
      cta={{ title: 'Hear more\nfrom every candidate.', text: 'See how an AI voice interview runs for one of your own roles.' }}
    >
      <section className="lx-hero lx-night vh-hero" data-tone="dark">
        <Strands from={[300, 420, 640, 560, 60, 180, 1120, 420, 60]} to={[620, 420, 980, 560, 420, 560, 1120, 860, 480]} />
        <div className="wrap vh-grid">
          <HeroCopy path={path} title="Meet the Conversation Behind Every Candidate.">
            Discover how AI-powered voice interviews help hiring teams understand candidate responses and gain structured interview insights.
          </HeroCopy>
          <HeroInterview />
        </div>
        <div className="wrap"><SampleNote>Illustrative interview with a sample candidate.</SampleNote></div>
      </section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head title={'How a voice interview\ntakes shape'} />
        <Thread />
      </div></section>

      <section className="lx-sec lx-mist" data-tone="light"><div className="wrap"><AnyHour /></div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Head kind="center" title={'Every question\nhas a reason'}>Questions come from what the role needs and what the candidate has done. Follow-ups adapt to each answer.</Head>
        <Origins />
      </div></section>

      <section className="lx-sec lx-night vx" data-tone="dark">
        <div className="wrap"><Head kind="split" title={'Hear the answer.\nKeep the words.'}>Each response is transcribed in full, so your team can go back to exactly what was said.</Head></div>
        <VoiceInterview />
      </section>

      <section className="lx-sec lx-crystal" data-tone="light"><div className="wrap">
        <Head title={'What one answer\ncan show you'} />
        <Focus><Annotated /></Focus>
        <SampleNote>Sample answer with illustrative notes.</SampleNote>
      </div></section>

      <section className="lx-sec lx-char" data-tone="dark"><div className="wrap"><Lifted /></div></section>
    </Page>
  );
}
