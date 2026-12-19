import { Button } from '../components/ui';
import GlassMark from '../components/GlassMark';
import Seo from '../components/Seo';

const place = (w, h) => (w < 760 ? { x: w * 0.5, y: h * 0.28, scale: 0.3 } : { x: w * 0.74, y: h * 0.52, scale: 0.62 });

export default function NotFound() {
  return (
    <section className="not-found" data-tone="dark">
      <Seo title="Page not found | Meet Ur Talent" description="This page does not exist." />
      <GlassMark place={place} />
      <div className="wrap">
        <h1>No match for this page.</h1>
        <p>The address may have changed. The home page is a good place to start again.</p>
        <Button to="/">Go to the home page</Button>
      </div>
    </section>
  );
}
