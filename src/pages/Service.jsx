import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useInView } from 'motion/react';
import { links, services } from '../lib/site';
import { Button, Focus, Lines, SampleNote } from '../components/ui';
import FinalCta from '../components/FinalCta';
import Seo from '../components/Seo';
import ResumeLens from '../demos/ResumeLens';
import BulkField from '../demos/BulkField';
import StepPreview from '../demos/StepPreview';
import { pages } from './serviceData';

const demos = { lens: ResumeLens, bulk: BulkField };

export default function Service({ path }) {
  const page = pages[path];
  const service = services.find((s) => s.path === path);
  const next = services.find((s) => s.path === page.next);
  const Demo = demos[page.demo];
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });

  return (
    <>
      <Seo title={`${service.name} | Meet Ur Talent`} description={page.seo} />
      <section className={`sv-hero sv-${page.layout} sv-${page.tone} sv-${page.demo}`} data-tone={page.tone}>
        <div className="wrap sv-head">
          <p className="sv-name">{service.name}</p>
          <h1><Lines text={page.title} /></h1>
          <p className="sv-lead">{page.lead}</p>
          <div className="btn-row">
            <Button to={links.demo}>Book a Demo</Button>
            <Button to="/#process" kind={page.tone === 'dark' ? 'glass' : 'quiet'}>See the full process</Button>
          </div>
        </div>
        <div className="wrap sv-demo">
          <Demo />
          {page.demo === 'lens' && <SampleNote />}
        </div>
      </section>

      <section className="sec sv-features" data-tone="light">
        <div className="wrap">
          <Focus><h2>{page.featuresTitle}</h2></Focus>
          <dl>
            {page.features.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="sec sv-step" data-tone="light">
        <div className="wrap sv-step-grid">
          <Focus><h2>{page.stepTitle}</h2><p>{page.stepText}</p></Focus>
          <div ref={ref}>
            <div className="sv-arch"><div className="pr-glass glass-light">{seen && <StepPreview id={page.step} />}</div></div>
            <SampleNote />
          </div>
        </div>
      </section>

      <Link className="sv-next" to={next.path} data-tone="light">
        <span className="wrap"><span>Next</span><strong>{next.name}</strong></span>
      </Link>
      <FinalCta />
    </>
  );
}
