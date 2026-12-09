import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteProject, getProjects } from '../api/projects';
import { useAuth } from '../auth/AuthContext';
import { useNotify } from '../notifications/NotificationContext';
import ProjectCard from './ProjectCard';

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { canEdit } = useAuth();
  const { notify } = useNotify();

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(project) {
    try {
      await deleteProject(project.id);
      // UI bijwerken: het verwijderde item uit de state halen
      setProjects((current) => current.filter((p) => p.id !== project.id));
      notify(`Project "${project.titel}" is verwijderd.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  let content;
  if (loading) {
    content = <p>Projecten laden...</p>;
  } else if (error) {
    content = <p className="alert alert-error" role="alert">Er ging iets mis: {error}</p>;
  } else if (projects.length === 0) {
    content = <p>Er zijn nog geen projecten.</p>;
  } else {
    content = (
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={canEdit ? () => handleDelete(project) : undefined}
          />
        ))}
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>Projecten</h1>
        {canEdit && <Link className="btn btn-primary" to="/projecten/nieuw">Nieuw project</Link>}
      </div>
      {content}
    </section>
  );
}

export default ProjectList;