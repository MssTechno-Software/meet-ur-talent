import { useState } from 'react';
import { Link } from 'react-router-dom';
import { company, links, services, socials } from '../lib/site';
import { isEmail, submitForm } from '../lib/submit';
import { Logo } from './ui';

function Subscribe() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setStatus({ error: true, text: 'Enter an email address like name@company.com.' });
    try {
      const how = await submitForm(import.meta.env.VITE_SUBSCRIBE_ENDPOINT, { email }, {
        subject: 'Subscribe me to Meet Ur Talent updates',
        body: `Please add ${email} to your updates list.`,
      });
      setStatus({ text: how === 'sent' ? 'You are subscribed.' : 'The request is ready in your email. Press Send there to subscribe.' });
    } catch {
      setStatus({ error: true, text: `That did not go through. Try again, or write to ${company.email}.` });
    }
  };
  return (
    <form className="subscribe" onSubmit={onSubmit} noValidate>
      <label htmlFor="subscribe-email">Get updates by email</label>
      <div>
        <input
          id="subscribe-email" type="email" autoComplete="email" placeholder="name@company.com" value={email}
          onChange={(e) => setEmail(e.target.value)} aria-invalid={!!status?.error} aria-describedby="subscribe-status"
        />
        <button type="submit">Subscribe</button>
      </div>
      <p id="subscribe-status" role="status" className={status?.error ? 'is-error' : ''}>{status?.text}</p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="footer" data-tone="dark">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>AI resume screening and first-round voice interviews, for any role across any industry.</p>
          <Subscribe />
        </div>
        <nav aria-label="Platform">
          <h2>Platform</h2>
          {services.map((s) => <Link key={s.path} to={s.path}>{s.name}</Link>)}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link to="/">Home</Link>
          <Link to="/#process">How It Works</Link>
          <Link to="/pricing/">Pricing</Link>
          <Link to="/contact-us/">Contact Us</Link>
          <Link to={links.demo}>Book a Demo</Link>
        </nav>
        <address>
          <h2>Contact</h2>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={company.mapHref} target="_blank" rel="noreferrer">{company.address}</a>
          {socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
        </address>
      </div>
      <div className="wrap footer-base">© {new Date().getFullYear()} Meet Ur Talent. All rights reserved.</div>
    </footer>
  );
}
