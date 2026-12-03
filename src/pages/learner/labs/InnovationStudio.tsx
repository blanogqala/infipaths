import { useState } from 'react';
import { useProjects } from '../../../features/learning/projects';
import { PageHeader, Tag } from '../../../components/ui/Primitives';

export function InnovationStudio() {
  const [projects, setProjects] = useProjects();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  return (
    <>
      <PageHeader eyebrow="YOUR COMMUNITY · YOUR IDEAS" title="Innovation Studio" description="Spot a problem. Plan a solution. Document your progress." />
      <button className="button button--red" onClick={() => { setCreating(!creating); setError(''); }}>
        {creating ? 'Close form' : '+ Create innovative idea'}
      </button>
      {creating && (
        <form className="surface-card innovation-form" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const title = String(data.get('title') || '').trim();
          const problem = String(data.get('problem') || '').trim();
          const solution = String(data.get('solution') || '').trim();
          const steps = String(data.get('steps') || '').trim();
          if (!title || !problem || !solution || !steps) {
            setError('Please complete all four project fields.');
            return;
          }
          const files = data.getAll('evidence').filter((file): file is File => file instanceof File && Boolean(file.name));
          setProjects([...projects, {
            id: crypto.randomUUID(), title, problem, solution, steps,
            attachments: files.map((file) => file.name), submitted: false,
          }]);
          setCreating(false);
          setError('');
        }}>
          <label className="field-label">Project title<input name="title" className="form-input" required maxLength={100} /></label>
          <label className="field-label">Community problem<textarea name="problem" className="form-input" required maxLength={1000} /></label>
          <label className="field-label">Proposed solution<textarea name="solution" className="form-input" required maxLength={2000} /></label>
          <label className="field-label">Steps to complete your project<textarea name="steps" className="form-input" required maxLength={2000} /></label>
          <label className="field-label">Evidence or documentation<input name="evidence" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.txt" className="form-input" /></label>
          <p className="fine-print">Only selected filenames are saved locally in this demo; file contents are not uploaded. Avoid personal information.</p>
          {error && <p role="alert">{error}</p>}
          <button className="button button--red" type="submit">Save idea</button>
        </form>
      )}
      <section className="content-section">
        <h2>My innovations</h2>
        {!projects.length && <p>No projects yet. Create your first idea above.</p>}
        <div className="labs-grid innovation-projects">
          {projects.map((project) => (
            <article className="surface-card innovation-project" key={project.id}>
              <Tag variant="gold">{project.submitted ? 'Submitted · awaiting review' : 'Private draft'}</Tag>
              <h3>{project.title}</h3>
              <h4>Problem</h4><p>{project.problem}</p>
              <h4>Solution</h4><p>{project.solution}</p>
              {project.steps && <><h4>Action plan</h4><p className="innovation-steps">{project.steps}</p></>}
              {!!project.attachments?.length && <><h4>Evidence filenames</h4><ul>{project.attachments.map((name, index) => <li key={index}>{name}</li>)}</ul></>}
              <button className="button button--red" disabled={project.submitted} onClick={() => setProjects(projects.map((item) => item.id === project.id ? { ...item, submitted: true } : item))}>
                {project.submitted ? 'Awaiting review' : 'Submit for review'}
              </button>
            </article>
          ))}
        </div>
      </section>
      <p className="fine-print">Projects are private local demonstrations. Real uploads, review and sharing require a secure backend.</p>
    </>
  );
}
