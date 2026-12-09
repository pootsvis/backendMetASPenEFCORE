import { useNavigate } from 'react-router-dom';
import { createProject } from '../api/projects';
import ProjectForm from './ProjectForm';
import { useNotify } from '../notifications/NotificationContext';

const empty = { titel: '', beschrijving: '', categorie: '', githubUrl: '' };

function ProjectCreate() {
  const navigate = useNavigate();
  const { notify } = useNotify();
  async function handleSubmit(values) {
  const created = await createProject(values);
  notify(`Project "${created.titel}" is toegevoegd.`);
  navigate(`/projecten/${created.id}`);
}

  return (
    <section>
      <h1>Nieuw project</h1>
      <ProjectForm initialValues={empty} submitLabel="Project toevoegen" onSubmit={handleSubmit} />
    </section>
  );
}

export default ProjectCreate;