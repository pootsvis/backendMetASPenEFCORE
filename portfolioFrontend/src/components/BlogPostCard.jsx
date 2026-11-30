import { Link } from 'react-router-dom';

function BlogPostCard({ blogPost }) {
  return (
    <article>
      <h2>{blogPost.titel}</h2>
      <p>{blogPost.beschrijving}</p>
      <p>Categorie: {blogPost.categorie}</p>
      <Link to={`/blogposts/${blogPost.id}`}>Bekijk details</Link>
    </article>
  );
}

export default BlogPostCard;