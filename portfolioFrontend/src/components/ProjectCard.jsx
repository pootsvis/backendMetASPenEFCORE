import { Link } from 'react-router-dom';
import DeleteButton from './DeleteButton';

function ProjectCard({ project, onDelete, headingLevel: Heading = 'h2' }) {
  return (
    <article className="card">
      <p className="card-tag">{project.categorie}</p>
      <Heading className="card-title">{project.titel}</Heading>
      <p>{project.beschrijving}</p>
      <div className="card-actions">
        <Link className="btn btn-primary" to={`/projecten/${project.id}`}>Bekijk details</Link>
        {onDelete && <DeleteButton onConfirm={onDelete} />}
      </div>
    </article>
  );
}

export default ProjectCard;