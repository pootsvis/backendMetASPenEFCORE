import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteProject, getProject } from '../api/projects';
import { useAuth } from '../auth/AuthContext';
import DeleteButton from './DeleteButton';
import ErrorMessage from './ErrorMessage';
import { useNotify } from '../notifications/NotificationContext';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit } = useAuth();
  const { notify } = useNotify();

  const [project, setProject] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | notFound | error
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    getProject(id, controller.signal)
      .then((data) => {
        if (data === null) {
          setStatus('notFound');
        } else {
          setProject(data);
          setStatus('success');
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [id]);

  async function handleDelete() {
    setActionError(null);
    try {
      await deleteProject(id);
      notify('Het project is verwijderd.');
      navigate('/projecten');
    } catch (err) {
      setActionError(err);
    }
  }

  if (status === 'loading') return <p>Project laden...</p>;
  if (status === 'notFound') {
    return (
      <section>
        <h1>Project niet gevonden</h1>
        <p>Er bestaat geen project met id {id}.</p>
        <Link to="/projecten">Terug naar alle projecten</Link>
      </section>
    );
  }
  if (status === 'error') {
    return <p role="alert">Het project kon niet worden geladen. Probeer het later opnieuw.</p>;
  }

  return (
    <article className="detail">
      <h1>{project.titel}</h1>
      <p>{project.beschrijving}</p>
      <p>Categorie: {project.categorie}</p>
      <p>
        <a href={project.githubUrl}>Bekijk op GitHub</a>
      </p>

      {canEdit && (
        <p>
          <Link to={`/projecten/${id}/bewerken`}>Wijzigen</Link>{' '}
          <DeleteButton onConfirm={handleDelete} />
        </p>
      )}
      <ErrorMessage error={actionError} />

      <Link to="/projecten">Terug naar alle projecten</Link>
    </article>
  );
}

export default ProjectDetail;