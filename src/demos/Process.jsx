import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll } from 'motion/react';
import { Heading, SampleNote } from '../components/ui';
import StepPreview from './StepPreview';

const steps = [
  { id: 'upload', name: 'Upload Resumes', text: 'Add one resume or hundreds, along with the job requirements.' },
  { id: 'screening', name: 'AI Screening', text: 'Each resume is read for skills, experience and qualifications.' },
  { id: 'scoring', name: 'Candidate Scoring', text: 'People are scored on how well they fit this role, then ranked.' },
  { id: 'interview', name: 'AI Voice Interviews', text: 'Questions come from the job description and the resume, and adapt to each answer.' },
  { id: 'report', name: 'Evaluation Reports', text: 'Skills, responses and scores arrive in one structured report.' },
  { id: 'decide', name: 'Hiring Decisions', text: 'Your team reviews the evidence and chooses who to meet.' },
];
const title = 'From a pile of resumes\nto someone worth meeting.';
const num = (i) => String(i + 1).padStart(2, '0');
const query = '(min-width: 960px) and (min-height: 620px)';

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

function Pinned() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.max(0, Math.min(steps.length - 1, Math.floor(v * steps.length)))));
  const jump = (i) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / steps.length) });
  };
  return (
    <div className="pr-track" ref={ref}>
      <div className="pr-pin wrap">
        <div className="pr-left">
          <Heading title={title} />
          <ol className="pr-steps">
            {steps.map((s, i) => (
              <li key={s.id} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
                <button type="button" onClick={() => jump(i)} aria-current={i === step ? 'step' : undefined}>
                  <span>{num(i)}</span>
                  <div><strong>{s.name}</strong><div className="pr-text"><p>{s.text}</p></div></div>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="pr-stage">
          <div className="pr-box">
            <AnimatePresence initial={false}>
              <motion.div
                key={step} className="pr-glass glass-light"
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(18px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.03, filter: 'blur(18px)' }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <StepPreview id={steps[step].id} />
              </motion.div>
            </AnimatePresence>
          </div>
          <SampleNote />
        </div>
      </div>
    </div>
  );
}

function StackedStep({ s, i }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  return (
    <li ref={ref}>
      <span className="pr-num">{num(i)}</span><strong>{s.name}</strong><p>{s.text}</p>
      <div className="pr-glass glass-light">{seen && <StepPreview id={s.id} />}</div>
    </li>
  );
}

export default function Process() {
  const wide = useWide();
  return (
    <section id="process" className="process" data-tone="light">
      {wide ? <Pinned /> : (
        <div className="wrap pr-stack">
          <Heading title={title} />
          <ol>{steps.map((s, i) => <StackedStep key={s.id} s={s} i={i} />)}</ol>
          <SampleNote />
        </div>
      )}
    </section>
  );
}
