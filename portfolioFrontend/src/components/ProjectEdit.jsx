import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProject, updateProject } from '../api/projects';
import ProjectForm from './ProjectForm';

function ProjectEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();
    getProject(id, controller.signal)
      .then((data) => {
        if (data === null) setStatus('notFound');
        else { setProject(data); setStatus('success'); }
      })
      .catch((err) => { if (err.name !== 'AbortError') setStatus('error'); });
    return () => controller.abort();
  }, [id]);

  async function handleSubmit(values) {
    await updateProject(id, values);
    navigate(`/projecten/${id}`);
  }

  if (status === 'loading') return <p>Project laden...</p>;
  if (status === 'notFound') return <p>Er bestaat geen project met id {id}.</p>;
  if (status === 'error') return <p role="alert">Het project kon niet worden geladen.</p>;

  return (
    <section>
      <h1>Project wijzigen</h1>
      <ProjectForm
        initialValues={{
          titel: project.titel,
          beschrijving: project.beschrijving,
          categorie: project.categorie,
          githubUrl: project.githubUrl,
        }}
        submitLabel="Wijzigingen opslaan"
        onSubmit={handleSubmit}
      />
    </section>
  );
}

export default ProjectEdit;