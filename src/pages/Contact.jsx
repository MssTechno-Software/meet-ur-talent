import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { company, services, socials } from '../lib/site';
import { isEmail, mailtoLink, submitForm } from '../lib/submit';
import Ribbons from '../components/Ribbons';
import Seo from '../components/Seo';

const topics = {
  demo: { title: 'Book a demo', text: 'Tell us what you are hiring for, and we will show you how it would run.', message: 'I would like to book a demo. We are hiring for ', action: 'Request a demo' },
  start: { title: 'Get started', text: 'Share a little about your team and the roles you want to fill.', message: 'I would like to get started with Meet Ur Talent. ', action: 'Send request' },
  'sign-in': { title: 'Account access', text: 'Tell us the email on your account and we will help you sign in.', message: 'I need access to my Meet Ur Talent account. ', action: 'Request access' },
};
const general = { title: 'Contact us', text: 'Questions about screening, interviews or your hiring process? Ask away.', message: '', action: 'Send message' };

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function ContactForm({ topic, t }) {
  const [v, setV] = useState({ name: '', email: '', message: t.message });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const message = { subject: `${t.title}: ${v.name}`, body: `${v.message}\n\n${v.name}\n${v.email}` };

  const onSubmit = async (e) => {
    e.preventDefault();
    const bad = {};
    if (!v.name.trim()) bad.name = 'Enter your name.';
    if (!isEmail(v.email)) bad.email = 'Enter an email address like name@company.com.';
    if (!v.message.trim()) bad.message = 'Add a short message.';
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      document.getElementById(`c-${first}`).focus();
      return;
    }
    setStatus('busy');
    try {
      setStatus(await submitForm(import.meta.env.VITE_CONTACT_ENDPOINT, { ...v, topic: topic || 'general' }, message));
    } catch {
      setStatus('error');
    }
  };

  const props = (k) => ({
    id: `c-${k}`, name: k, value: v[k], required: true,
    'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `c-${k}-err` : undefined,
    onChange: (e) => {
      setV((s) => ({ ...s, [k]: e.target.value }));
      setErrors((s) => ({ ...s, [k]: null }));
    },
  });
  const error = (k) => errors[k] && <p id={`c-${k}-err`} className="field-error">{errors[k]}</p>;
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field"><label htmlFor="c-name">Name</label><input type="text" autoComplete="name" {...props('name')} />{error('name')}</div>
      <div className="field"><label htmlFor="c-email">Email Address</label><input type="email" autoComplete="email" {...props('email')} />{error('email')}</div>
      <div className="field"><label htmlFor="c-message">Message</label><textarea rows="5" {...props('message')} />{error('message')}</div>
      <button type="submit" className="btn btn-primary" disabled={status === 'busy'}>{status === 'busy' ? 'Sending' : t.action}</button>
      <p role="status" className={`form-status ${status === 'error' ? 'is-error' : ''}`}>
        {status === 'sent' && 'Message sent. We will reply by email.'}
        {status === 'email' && <>Your message is ready in your email. Press Send there to reach us. Not using Gmail? <a href={mailtoLink(message)}>Open your email app</a> or write to {mail}.</>}
        {status === 'error' && <>The message did not go through. Try again, or write to {mail}.</>}
      </p>
    </form>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get('topic') ?? '';
  const t = Object.hasOwn(topics, topic) ? topics[topic] : general;
  return (
    <section className="contact" data-tone="light">
      <Seo title={`${t.title} | Meet Ur Talent`} description="Talk to Meet Ur Talent about AI resume screening and voice interviews. Call (416) 399-2622 or write to info@meeturtalent.com." />
      <Ribbons />
      <div className="wrap contact-grid">
        <div className="contact-info">
          <h1>{t.title}</h1>
          <p>{t.text}</p>
          {topic === 'demo' && (
            <div className="contact-tour">
              <h2>What you can ask to see</h2>
              <ul>{services.map((s) => <li key={s.path}><Link to={s.path}>{s.name}</Link></li>)}</ul>
            </div>
          )}
          <address>
            <div><Icon d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1" /><span>Phone</span><a href={company.phoneHref}>{company.phone}</a></div>
            <div><Icon d="M3 6h18v12H3zM3 7l9 6 9-6" /><span>Email</span><a href={`mailto:${company.email}`}>{company.email}</a></div>
            <div><Icon d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11M12 12.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" /><span>Address</span><a href={company.mapHref} target="_blank" rel="noreferrer">{company.address}</a></div>
            {socials.length > 0 && <div><span>Social</span>{socials.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</div>}
          </address>
        </div>
        <div className="contact-card"><ContactForm key={topic} topic={topic} t={t} /></div>
      </div>
    </section>
  );
}
