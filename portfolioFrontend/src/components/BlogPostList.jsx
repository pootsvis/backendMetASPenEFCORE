import { useEffect, useState } from 'react';
import { getBlogPosts } from '../api/blogpost';
import BlogPostCard from './BlogPostCard';

function BlogPostList() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getBlogPosts()
      .then(setBlogPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Blogposts laden...</p>;
  if (error) return <p role="alert">Er ging iets mis: {error}</p>;
  if (blogPosts.length === 0) return <p>Er zijn nog geen blogposts.</p>;

  return (
    <section>
      <h1>Blogposts</h1>
      {blogPosts.map((blogPost) => (
        <BlogPostCard key={blogPost.id} blogPost={blogPost} />
      ))}
    </section>
  );
}

export default BlogPostList;