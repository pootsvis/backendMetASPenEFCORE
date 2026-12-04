import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../api/blogpost';
import { useAuth } from '../auth/AuthContext';
import BlogPostCard from './BlogPostCard';

function BlogPostList() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { canEdit } = useAuth();

  useEffect(() => {
    getBlogPosts()
      .then(setBlogPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  let content;
  if (loading) {
    content = <p>Blogposts laden...</p>;
  } else if (error) {
    content = <p role="alert">Er ging iets mis: {error}</p>;
  } else if (blogPosts.length === 0) {
    content = <p>Er zijn nog geen blogposts.</p>;
  } else {
    content = blogPosts.map((blogPost) => (
      <BlogPostCard key={blogPost.id} blogPost={blogPost} />
    ));
  }

  return (
    <section>
      <h1>Blogposts</h1>
      {canEdit && <Link to="/blog/nieuw">Nieuwe blogpost</Link>}
      {content}
    </section>
  );
}

export default BlogPostList;