import { ArrowUpRight, Check } from 'lucide-react';
import { labs } from '../../../data/labs';
import { useDemo } from '../../../app/DemoProvider';
import { IconPicker } from '../../../components/ui/IconPicker';
import { PageHeader, Tag } from '../../../components/ui/Primitives';

export function CareerMissions() {
  const { doneLabs, toggleLab } = useDemo();

  return (
    <>
      <PageHeader eyebrow="LEARN BY DOING" title="Career Missions" description="Try a challenge and discover what you enjoy." />
      <div className="labs-banner">
        <b>{doneLabs.length} of {labs.length} missions tried</b>
        <Tag variant="gold">Demo participation</Tag>
      </div>
      <div className="labs-grid">
        {labs.map((lab, i) => (
          <article className={`lab-card lab-card--${lab.accent}`} key={lab.id}>
            <div className="lab-card-head">
              <span className="lab-number">LAB / {String(i + 1).padStart(2, '0')}</span>
              <span className="lab-icon"><IconPicker name={lab.icon} size={30} /></span>
            </div>
            <div className="lab-card-info">
              <Tag>{lab.tag}</Tag>
              <h3>{lab.title}</h3>
              <p>{lab.description}</p>
            </div>
            <div className="lab-card-skills">
              {lab.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
            <div className="lab-card-footer">
              <small>{lab.duration} · {lab.difficulty}</small>
              <button
                onClick={() => toggleLab(lab.id)}
                className={`lab-button ${doneLabs.includes(lab.id) ? 'done' : ''}`}
                aria-pressed={doneLabs.includes(lab.id)}
              >
                {doneLabs.includes(lab.id) ? <><Check size={17} /> Tried it</> : <>Mark as tried <ArrowUpRight size={17} /></>}
              </button>
            </div>
          </article>
        ))}
      </div>
      <p className="fine-print">Sample missions, not live AI-generated assessments. Participation contributes to your existing roadmap and badges.</p>
    </>
  );
}
