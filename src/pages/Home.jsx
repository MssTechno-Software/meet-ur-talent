import { Link } from 'react-router-dom';
import { links } from '../lib/site';
import { Button, Focus, Heading, Lines, SampleNote } from '../components/ui';
import Ribbons from '../components/Ribbons';
import FinalCta from '../components/FinalCta';
import Seo from '../components/Seo';
import HeroDashboard from '../demos/HeroDashboard';
import PeopleField from '../demos/PeopleField';
import Process from '../demos/Process';
import ResumeLens from '../demos/ResumeLens';
import VoiceInterview from '../demos/VoiceInterview';
import Evaluation from '../demos/Evaluation';
import BulkField from '../demos/BulkField';
import InsightSearch from '../demos/InsightSearch';
import Compare from '../demos/Compare';

export default function Home() {
  return (
    <>
      <Seo
        title="Meet Ur Talent | AI resume screening and voice interviews"
        description="Meet Ur Talent screens resumes, ranks candidates and runs first-round voice interviews with AI, so your hiring team meets the right people sooner."
      />
      <section className="hero" data-tone="light">
        <Ribbons />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1><Lines text={'Meet the\nRight Talent.\nBefore\nAnyone Else.'} /></h1>
            <p>Intelligent AI-powered hiring that transforms thousands of applications into meaningful hiring decisions.</p>
            <div className="btn-row">
              <Button to="/#process">Explore the Platform</Button>
              <Button to={links.demo} kind="crystal">Book a Demo</Button>
            </div>
          </div>
          <div className="hero-stage">
            <HeroDashboard />
            <SampleNote />
          </div>
        </div>
      </section>

      <section className="sec value" data-tone="light">
        <div className="wrap">
          <Heading title={'Less Manual Screening.\nMore Meaningful Hiring.'} />
          <PeopleField />
        </div>
      </section>

      <Process />

      <section className="sec resume" data-tone="light">
        <div className="wrap">
          <Heading title={'Thousands of Resumes.\nOne Intelligent Shortlist.'}>
            Each resume is analyzed for skills, experience, qualifications and role compatibility. Move the lens to read along. <Link to="/ai-resume-screening/">See resume screening</Link>
          </Heading>
          <ResumeLens />
          <SampleNote />
        </div>
      </section>

      <section className="sec voice" data-tone="dark">
        <div className="wrap">
          <Heading title={'Interviews That Understand\nMore Than Answers.'}>
            Questions are written from the job description and the resume, then adapt as each candidate speaks. <Link to="/ai-voice-interviews/">See voice interviews</Link>
          </Heading>
        </div>
        <VoiceInterview />
      </section>

      <section className="sec evaluation" data-tone="light">
        <div className="wrap">
          <Heading title={'Every Candidate.\nA Clearer Picture.'} align="center">
            One structured report per person, ready to compare. <Link to="/candidate-evaluation-reports/">See evaluation reports</Link>
          </Heading>
          <Evaluation />
        </div>
      </section>

      <section className="sec bulk" data-tone="dark">
        <div className="wrap">
          <Heading title={'A Full Inbox.\nSorted in One Pass.'}>
            Upload multiple resumes at once and get them back analyzed, grouped and ranked. <Link to="/bulk-candidate-processing/">See bulk processing</Link>
          </Heading>
          <BulkField />
        </div>
      </section>

      <section className="sec insights" data-tone="light">
        <div className="wrap">
          <Heading title={'Every Conversation.\nEasier to Understand.'}>
            Complete transcripts your whole team can search. Try it here. <Link to="/searchable-interview-insights/">See interview insights</Link>
          </Heading>
          <InsightSearch />
        </div>
      </section>

      <section className="compare" data-tone="dark">
        <div className="wrap"><Heading title={'The Same Hiring Round.\nTwo Ways to Run It.'} align="center">Drag the glass edge to compare.</Heading></div>
        <Focus><Compare /></Focus>
      </section>

      <FinalCta />
    </>
  );
}
