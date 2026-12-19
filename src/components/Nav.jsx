import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { links, services } from '../lib/site';
import { Button, Logo } from './ui';

/** Reads the tone of whichever section sits under the bar, so its text stays legible. */
function useTone(pathname) {
  const [tone, setTone] = useState('dark');
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      // Last match wins, so a nested tone overrides its section.
      const hit = [...document.querySelectorAll('[data-tone]')].reverse().find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 48 && r.bottom > 48;
      });
      if (hit) setTone(hit.dataset.tone);
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    queue();
    const mo = new MutationObserver(queue); // lazy pages mount after the route changes
    mo.observe(document.getElementById('main'), { childList: true });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [pathname]);
  return tone;
}

const SignIn = ({ className }) =>
  /^https?:/.test(links.signIn)
    ? <a className={className} href={links.signIn}>Sign In</a>
    : <Link className={className} to={links.signIn}>Sign In</Link>;

const icons = {
  '/ai-resume-screening/': 'M6 3h8l4 4v14H6zM9 11h6M9 15h6',
  '/ai-candidate-scoring/': 'M5 20v-6M12 20V4M19 20v-9',
  '/ai-voice-interviews/': 'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',
  '/candidate-evaluation-reports/': 'M5 3h14v18H5zM9 16l2.5-4 2 2L16 9',
  '/bulk-candidate-processing/': 'M4 8h16v12H4zM6 5h12M8 2h8',
  '/searchable-interview-insights/': 'M16 16l5 5M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13',
};

export default function Nav() {
  const loc = useLocation();
  // The refined glass bar applies to the service and pricing pages only. Home keeps its own.
  const lux = ['/pricing/', ...services.map((s) => s.path)].includes(loc.pathname.replace(/\/?$/, '/'));
  const tone = useTone(loc.pathname);
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState(false);
  const wrap = useRef(null);
  const burger = useRef(null);

  useEffect(() => { setOpen(false); setPlatform(false); }, [loc]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const key = (e) => {
      if (e.key !== 'Escape') return;
      if (open) burger.current?.focus();
      setOpen(false);
      setPlatform(false);
    };
    const away = (e) => { if (!wrap.current?.contains(e.target)) setPlatform(false); };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', away);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', away);
    };
  }, [open]);

  return (
    <header className={`nav nav-${open ? 'dark' : tone}${lux ? ' nav-lux' : ''}`}>
      <div className="nav-bar">
        <Link to="/" className="nav-logo" aria-label="Meet Ur Talent, home"><Logo /></Link>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <div className="nav-drop" ref={wrap}>
            <button type="button" aria-expanded={platform} aria-controls="platform-menu" onClick={() => setPlatform((p) => !p)}>
              Platform
              <svg viewBox="0 0 10 6" width="9" height="6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
            </button>
            <AnimatePresence>
              {platform && (
                <motion.div
                  id="platform-menu" className="nav-panel"
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {services.map((s) => (
                    <NavLink key={s.path} to={s.path}>
                      {lux && <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[s.path]} /></svg>}
                      <strong>{s.name}</strong><span>{s.short}</span>
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link to="/#process">How It Works</Link>
          <NavLink to="/pricing/">Pricing</NavLink>
          <NavLink to="/contact-us/">Contact Us</NavLink>
        </nav>
        <div className="nav-end">
          <SignIn className="nav-signin" />
          <Button to={links.demo}>Book a Demo</Button>
          <button
            type="button" ref={burger} className={`burger ${open ? 'is-open' : ''}`} aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}
          ><i /><i /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu" className="mobile-menu"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          >
            <motion.nav
              aria-label="Mobile" initial="hide" animate="show"
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
            >
              {[{ path: '/', name: 'Home' }, ...services, { path: '/#process', name: 'How It Works' }, { path: '/pricing/', name: 'Pricing' }, { path: '/contact-us/', name: 'Contact Us' }].map((s) => (
                <motion.div key={s.path} variants={{ hide: { opacity: 0, filter: 'blur(8px)' }, show: { opacity: 1, filter: 'blur(0px)' } }}>
                  <Link to={s.path} onClick={() => setOpen(false)}>{s.name}</Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="mobile-actions">
              <Button to={links.demo}>Book a Demo</Button>
              <SignIn className="btn btn-glass" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
