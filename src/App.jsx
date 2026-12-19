import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { services } from './lib/site';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';

const Service = lazy(() => import('./pages/Service'));
const platform = {
  '/ai-voice-interviews/': lazy(() => import('./pages/platform/VoicePage')),
  '/ai-candidate-scoring/': lazy(() => import('./pages/platform/ScoringPage')),
  '/candidate-evaluation-reports/': lazy(() => import('./pages/platform/ReportsPage')),
  '/searchable-interview-insights/': lazy(() => import('./pages/platform/InsightsPage')),
};
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  const tone = /^\/(contact-us|pricing)/.test(useLocation().pathname) ? 'light' : 'dark'; // matches the page about to appear
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-wait" data-tone={tone} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact-us" element={<Contact />} />
            {services.map((s) => {
              const Redesigned = platform[s.path];
              return <Route key={s.path} path={s.path} element={Redesigned ? <Redesigned /> : <Service key={s.path} path={s.path} />} />;
            })}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <ScrollManager />
      </main>
      <Footer />
    </MotionConfig>
  );
}
