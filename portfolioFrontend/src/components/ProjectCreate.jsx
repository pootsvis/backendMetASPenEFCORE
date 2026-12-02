import { useNavigate } from 'react-router-dom';
import { createProject } from '../api/projects';
import ProjectForm from './ProjectForm';

const empty = { titel: '', beschrijving: '', categorie: '', githubUrl: '' };

function ProjectCreate() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const created = await createProject(values);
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