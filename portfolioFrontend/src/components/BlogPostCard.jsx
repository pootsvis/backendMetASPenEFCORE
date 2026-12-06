import { Link } from 'react-router-dom';

function BlogPostCard({ blogPost }) {
  return (
    <article>
      <h2>{blogPost.titel}</h2>
      <Link to={`/blog/${blogPost.id}`}>Bekijk details</Link>
    </article>
  );
}

export default BlogPostCard;