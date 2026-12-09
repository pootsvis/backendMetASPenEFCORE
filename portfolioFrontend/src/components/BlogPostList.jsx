import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteBlogPost, getBlogPosts } from '../api/blogpost';
import { useAuth } from '../auth/AuthContext';
import { useNotify } from '../notifications/NotificationContext';
import BlogPostCard from './BlogPostCard';

function BlogPostList() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { canEdit } = useAuth();
  const { notify } = useNotify();

  useEffect(() => {
    getBlogPosts()
      .then(setBlogPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(blogPost) {
    try {
      await deleteBlogPost(blogPost.id);
      // UI bijwerken: het verwijderde item uit de state halen
      setBlogPosts((current) => current.filter((p) => p.id !== blogPost.id));
      notify(`Blogpost "${blogPost.titel}" is verwijderd.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  let content;
  if (loading) {
    content = <p>Blogposts laden...</p>;
  } else if (error) {
    content = <p className="alert alert-error" role="alert">Er ging iets mis: {error}</p>;
  } else if (blogPosts.length === 0) {
    content = <p>Er zijn nog geen blogposts.</p>;
  } else {
    content = (
      <div className="card-grid">
        {blogPosts.map((blogPost) => (
          <BlogPostCard key={blogPost.id} post={blogPost} />
        ))}
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>Blogposts</h1>
        {canEdit && <Link className="btn btn-primary" to="/blog/nieuw">Nieuwe blogpost</Link>}
      </div>
      {content}
    </section>
  );
}

export default BlogPostList;