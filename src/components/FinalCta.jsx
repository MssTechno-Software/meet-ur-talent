import { links } from '../lib/site';
import GlassMark from './GlassMark';
import { Button, Focus, Lines } from './ui';

const place = (w, h) => (w < 760
  ? { x: w * 0.5, y: h * 0.23, scale: Math.min(w / 1150, 0.42) }
  : { x: w * 0.75, y: h * 0.5, scale: Math.min(h / 1150, w / 2100) });

export default function FinalCta({
  title = 'Your Next Great Hire\nStarts Here.',
  text = 'Transform your recruitment workflow with intelligent AI-powered hiring.',
  actions = [['Book a Demo', links.demo], ['Get Started', links.start]],
}) {
  return (
    <section className="final-cta" data-tone="dark">
      <GlassMark place={place} sheetOpacity={0.7} />
      <div className="wrap">
        <Focus className="cta-glass">
          <h2><Lines text={title} /></h2>
          <p>{text}</p>
          <div className="btn-row">
            {actions.map(([label, to], i) => <Button key={label} to={to} kind={i ? 'glass' : 'primary'}>{label}</Button>)}
          </div>
        </Focus>
      </div>
    </section>
  );
}
