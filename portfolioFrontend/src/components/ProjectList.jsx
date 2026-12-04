import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../api/projects';
import { useAuth } from '../auth/AuthContext';
import ProjectCard from './ProjectCard';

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

  let content;
  if (loading) {
    content = <p>Projecten laden...</p>;
  } else if (error) {
    content = <p role="alert">Er ging iets mis: {error}</p>;
  } else if (projects.length === 0) {
    content = <p>Er zijn nog geen projecten.</p>;
  } else {
    content = projects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ));
  }

  return (
    <section>
      <h1>Projecten</h1>
      {canEdit && <Link to="/projecten/nieuw">Nieuw project</Link>}
      {content}
    </section>
  );
}

export default ProjectList;