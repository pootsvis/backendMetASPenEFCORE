import { Link } from 'react-router-dom';
import { formatDate } from '../utils/datetime';

function BlogPostCard({ post, headingLevel: Heading = 'h2' }) {
  const excerpt = post.inhoud?.length > 140 ? `${post.inhoud.slice(0, 140)}…` : post.inhoud;

  return (
    <article className="card">
      {post.publicatieDatum && (
        <p className="card-meta">
          <time dateTime={post.publicatieDatum}>{formatDate(post.publicatieDatum)}</time>
        </p>
      )}
      <Heading className="card-title">{post.titel}</Heading>
      <p>{excerpt}</p>
      <div className="card-actions">
        <Link className="btn btn-primary" to={`/blog/${post.id}`}>Lees verder</Link>
      </div>
    </article>
  );
}

export default BlogPostCard;