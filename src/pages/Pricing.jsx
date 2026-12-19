import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { links } from '../lib/site';
import { Avatar, Bar, Button, Focus, Ring, SampleNote } from '../components/ui';
import { Orb, Tick, Wave } from '../components/lux';
import FinalCta from '../components/FinalCta';
import Ribbons from '../components/Ribbons';
import Seo from '../components/Seo';
import { comparison, faqs, plans } from './pricingData';

const ease = [0.22, 0.8, 0.24, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 26, filter: 'blur(12px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 1, delay, ease },
});

/** The question splits into two answers, and the line lights up towards the plan being considered. */
function Plans() {
  const [near, setNear] = useState(null);
  const watch = (i) => ({
    onPointerEnter: () => setNear(i), onPointerLeave: () => setNear(null),
    onFocus: () => setNear(i), onBlur: () => setNear(null),
  });
  return (
    <div className="pz-plans">
      <Focus className="pz-ask"><h2>Who runs your first interviews?</h2></Focus>
      <svg className="pz-fork" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M500 0V20Q500 32 488 32H262Q250 32 250 44V64" className={near === 0 ? 'is-on' : ''} />
        <path d="M500 0V20Q500 32 512 32H738Q750 32 750 44V64" className={near === 1 ? 'is-on' : ''} />
      </svg>
      <div className="pz-cards">
        {plans.map((p, i) => (
          <motion.article
            key={p.id} className={`pz-card pz-${p.id}`} aria-labelledby={`plan-${p.id}`} {...watch(i)}
            initial={{ opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1, delay: i * 0.12, ease }}
          >
            <p className="pz-answer">{p.answer}</p>
            <div className="pz-body">
              <div className="pz-top">
                <div><h3 id={`plan-${p.id}`}>{p.name}</h3><p className="pz-line">{p.line}</p></div>
                <div className="pz-art" aria-hidden="true">
                  {p.id === 'screening' ? <div className="pz-stack"><i /><i /><i><s /><s /><s /></i></div> : <Orb active={near === i} />}
                </div>
              </div>
              <p className="pz-text">{p.text}</p>
              <p className="pz-price"><strong className="pz-amount">{p.price}</strong> <span>{p.unit}</span></p>
              <Button to={links.start}>{p.cta}</Button>
              <h4>What is included</h4>
              <ul>
                {p.includes.map(([name, detail, to]) => (
                  <li key={name}><i><Tick /></i><p><Link to={to}>{name}</Link><span>{detail}</span></p></li>
                ))}
              </ul>
              <div className="pz-suits"><h4>Best for</h4><p>{p.suits}</p></div>
            </div>
          </motion.article>
        ))}
      </div>
      <Focus className="pz-custom lx-glass">
        <div><h3>Custom Enterprise</h3><p>For hiring across many roles, teams or locations. Tell us the scope and we will quote for it.</p></div>
        <p className="pz-custom-price">Custom pricing</p>
        <Button to="/contact-us/" kind="lux">Contact Sales</Button>
      </Focus>
    </div>
  );
}

function Compare() {
  const cell = (yes) => (yes
    ? <span className="pz-yes"><Tick /><span className="pz-sr">Included</span></span>
    : <span className="pz-no"><span className="pz-sr">Not included</span></span>);
  return (
    <div className="pz-scroll" tabIndex={0} role="region" aria-label="Plan comparison">
      <table className="pz-table">
        <caption className="pz-sr">What each Meet Ur Talent option includes</caption>
        <thead>
          <tr><td />{plans.map((p) => <th key={p.id} scope="col"><b>{p.name}</b><span>{p.price} {p.unit}</span></th>)}</tr>
        </thead>
        {comparison.map(([group, rows]) => (
          <tbody key={group}>
            <tr className="pz-group"><th colSpan={3} scope="rowgroup">{group}</th></tr>
            {rows.map(([name, a, b]) => <tr key={name}><th scope="row">{name}</th><td>{cell(a)}</td><td>{cell(b)}</td></tr>)}
          </tbody>
        ))}
      </table>
    </div>
  );
}

const ranked = [['Alex Morgan', 96], ['Jordan Lee', 89], ['Mina Park', 86]];
function Included() {
  const ref = useRef(null);
  const live = useInView(ref, { amount: 0.15 });
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div className="pz-bento" ref={ref}>
      <Focus as="article" className="pz-tile pz-voice lx-glass">
        <div className="pz-sound" aria-hidden="true"><Wave mode="ai" active={live} gap={10} bar={4} /><Orb active={live} /></div>
        <h3>Interviews at any hour</h3>
        <p>Candidates speak with the AI interviewer when it suits them. Questions adapt as they answer.</p>
      </Focus>
      <Focus as="article" className="pz-tile lx-glass" delay={0.08}>
        <div className="pz-rank" aria-hidden="true">
          {ranked.map(([n, v]) => <div key={n}><Avatar name={n} size={38} /><b>{n}</b><em>{v}</em><Bar value={seen ? v : 0} /></div>)}
        </div>
        <h3>A shortlist in order</h3>
        <p>Every applicant is measured against the same job requirements.</p>
      </Focus>
      <Focus as="article" className="pz-tile lx-glass">
        <div className="pz-report" aria-hidden="true">
          {seen && <Ring value={91} size={136} stroke={8}><b>91</b></Ring>}
          <ul><li>Skill analysis</li><li>Interview insights</li><li>Response quality</li><li>Performance score</li></ul>
        </div>
        <h3>One report per person</h3>
        <p>The same structure every time, so your team can compare like with like.</p>
      </Focus>
      <Focus as="article" className="pz-tile pz-words lx-glass" delay={0.08}>
        <blockquote aria-hidden="true">“We moved one service a week to <mark>AWS</mark>, and every move had a way back.”</blockquote>
        <h3>Every answer, on record</h3>
        <p>Complete transcripts your whole hiring team can search.</p>
      </Focus>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="pz-faq">
      {faqs.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className={on ? 'is-on' : ''}>
            <h3><button type="button" id={`${id}q${i}`} aria-expanded={on} aria-controls={`${id}a${i}`} onClick={() => setOpen(on ? -1 : i)}>{q}<i aria-hidden="true" /></button></h3>
            <div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`} className="pz-fold" inert={!on}><div><p>{a}</p></div></div>
          </div>
        );
      })}
      <p className="pz-more">Something else on your mind? <Link to="/contact-us/">Ask our team</Link></p>
    </div>
  );
}

export default function Pricing() {
  return (
    <div className="lx pz">
      <Seo title="Pricing | Meet Ur Talent" description="Meet Ur Talent pricing: AI resume screening per role, a full AI first round per hire, and custom pricing for enterprise hiring." />
      <section className="lx-hero lx-crystal pz-hero" data-tone="light">
        <Ribbons />
        <div className="wrap pz-hero-grid">
          <div>
          <motion.h1 {...rise(0.05)}><span className="line">The right hiring solution. </span><em className="line">A plan that fits.</em></motion.h1>
          <motion.p className="lx-lead" {...rise(0.18)}>Explore AI-powered hiring solutions designed to help your team evaluate candidates, uncover meaningful insights, and make more confident recruitment decisions.</motion.p>
          <motion.div className="btn-row" {...rise(0.3)}>
            <Button to="/contact-us/">Talk to Our Team</Button>
            <Button to="/pricing/#plans" kind="lux">Explore Our Solutions</Button>
          </motion.div>
          </div>
          <motion.div className="pz-panes" {...rise(0.35)}>
            {plans.map((p) => (
              <Link key={p.id} className="pz-pane lx-glass" to="/pricing/#plans">
                <b>{p.name}</b><small>{p.line}</small><strong className="pz-amount">{p.price}</strong><span>{p.unit}</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="lx-sec pz-choose" id="plans" data-tone="light"><div className="wrap"><Plans /></div></section>

      <section className="lx-sec lx-white" data-tone="light"><div className="wrap">
        <Focus className="lx-head"><h2>Compare the two, <em>side by side.</em></h2></Focus>
        <Compare />
      </div></section>

      <section className="lx-sec lx-night" data-tone="dark"><div className="wrap">
        <Focus className="lx-head lx-head-split"><h2>What your team <em>gets to work with.</em></h2><p>Each solution leaves you with something you can read, compare and discuss. Who moves forward is always your decision.</p></Focus>
        <Included />
        <SampleNote>Illustrative interface with sample candidates. Interviews, reports and transcripts are part of Full First Round.</SampleNote>
      </div></section>

      <section className="lx-sec lx-crystal" data-tone="light"><div className="wrap">
        <Focus className="lx-head lx-head-center"><h2>Good questions, <em>clear answers.</em></h2></Focus>
        <Faq />
      </div></section>

      <FinalCta
        title={'Make your next hiring\ndecision a smarter one.'}
        text="Discover how Meet Ur Talent can support your recruitment process with intelligent hiring solutions."
        actions={[['Talk to Our Team', '/contact-us/'], ['Request a Demo', links.demo]]}
      />
    </div>
  );
}
