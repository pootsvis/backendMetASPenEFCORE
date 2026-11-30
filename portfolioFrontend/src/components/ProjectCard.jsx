import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  return (
    <article>
      <h2>{project.titel}</h2>
      <p>{project.beschrijving}</p>
      <p>Categorie: {project.categorie}</p>
      <Link to={`/projecten/${project.id}`}>Bekijk details</Link>
    </article>
  );
}

export default ProjectCard;