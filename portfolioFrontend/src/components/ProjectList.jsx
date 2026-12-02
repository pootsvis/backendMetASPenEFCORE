import { useEffect, useState } from 'react';
import { getProjects } from '../api/projects';
import ProjectCard from './ProjectCard';
import { useAuth } from '../auth/AuthContext';

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { canEdit } = useAuth();

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Projecten laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;
  if (projects.length === 0) return <p>Er zijn nog geen projecten.</p>;

  return (
    <section>
      <h1>Projecten</h1>
      {canEdit && <Link to="/projecten/nieuw">Nieuw project</Link>}
      <h1>Projecten</h1>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}

export default ProjectList;