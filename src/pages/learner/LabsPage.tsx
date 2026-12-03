import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FlaskConical, Lightbulb } from 'lucide-react';
import { PageHeader } from '../../components/ui/Primitives';
import { CareerMissions } from './labs/CareerMissions';
import { InnovationStudio } from './labs/InnovationStudio';

type LabsSection = 'hub' | 'missions' | 'innovation';

export function LabsPage({ section = 'hub' }: { section?: LabsSection }) {
  if (section !== 'hub') {
    return (
      <>
        <Link className="subtle-link labs-back" to="/app/labs">
          <ArrowLeft size={17} /> Back to Labs
        </Link>
        {section === 'missions' ? <CareerMissions /> : <InnovationStudio />}
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="THE EXPERIMENT ZONE"
        title="What will you build today?"
        description="Choose a challenge or bring your own idea to life."
      />
      <div className="lab-choice-grid">
        <Link to="/app/missions" className="lab-choice">
          <img src="/images/career-missions.svg" alt="" />
          <div className="lab-choice-copy">
            <FlaskConical size={28} />
            <h2>Career Missions</h2>
            <p>Explore careers through guided practical challenges.</p>
            <span>Explore missions <ArrowUpRight size={18} /></span>
          </div>
        </Link>
        <Link to="/app/innovation" className="lab-choice">
          <img src="/images/innovation-studio.svg" alt="" />
          <div className="lab-choice-copy">
            <Lightbulb size={28} />
            <h2>Innovation Studio</h2>
            <p>Find a community problem and build your own solution.</p>
            <span>Start creating <ArrowUpRight size={18} /></span>
          </div>
        </Link>
      </div>
    </>
  );
}
