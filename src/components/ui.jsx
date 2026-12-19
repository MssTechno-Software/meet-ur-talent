import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function Logo() {
  return (
    <span className="logo">
      <img src="/favicon.svg" alt="" width="34" height="32" />
      <span>Meet Ur Talent</span>
    </span>
  );
}

export function Button({ to, kind = 'primary', children, ...rest }) {
  const cls = `btn btn-${kind}`;
  if (!to) return <button type="button" className={cls} {...rest}>{children}</button>;
  if (/^https?:/.test(to)) return <a className={cls} href={to} {...rest}>{children}</a>;
  return <Link className={cls} to={to} {...rest}>{children}</Link>;
}

/** Content comes into focus, as if a lens had settled on it. */
export function Focus({ as = 'div', delay = 0, children, ...rest }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, filter: 'blur(14px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </M>
  );
}

export function Lines({ text }) {
  return text.split('\n').map((l) => <span className="line" key={l}>{l} </span>);
}

export function Heading({ title, children, align = 'left', as = 'h2' }) {
  const H = as;
  return (
    <Focus className={`heading heading-${align}`}>
      <H><Lines text={title} /></H>
      {children && <p>{children}</p>}
    </Focus>
  );
}

export const SampleNote = ({ children = 'Illustrative interface with sample data.' }) => (
  <p className="sample-note">{children}</p>
);

export const Avatar = ({ name, size = 36 }) => (
  <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
    {name.split(' ').map((w) => w[0]).join('')}
  </span>
);

export function PlayToggle({ playing, onClick, label = 'demo' }) {
  return (
    <button type="button" className="play-toggle" onClick={onClick} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.8v10.4L13 8z" />}
      </svg>
    </button>
  );
}

export function Ring({ value, size = 120, stroke = 9, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        <motion.circle
          className="ring-fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke}
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }}
          transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

export const Bar = ({ value, mark }) => (
  <span className="bar" aria-hidden="true">
    <span style={{ transform: `scaleX(${value / 100})` }} />
    {mark != null && <i style={{ left: `${mark}%` }} />}
  </span>
);
