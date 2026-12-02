import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBlogPost } from '../api/blogpost';

function BlogPostDetail() {
  const { id } = useParams();
  const [blogPost, setBlogPost] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | notFound | error

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    getBlogPost(id, controller.signal)
      .then((data) => {
        if (data === null) {
          setStatus('notFound');
        } else {
          setBlogPost(data);
          setStatus('success');
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [id]);

  if (status === 'loading') return <p>Blogpost laden...</p>;
  if (status === 'notFound') {
    return (
      <section>
        <h1>Blogpost niet gevonden</h1>
        <p>Er bestaat geen blogpost met id {id}.</p>
        <Link to="/blog">Terug naar alle blogposts</Link>
      </section>
    );
  }
  if (status === 'error') {
    return <p role="alert">De blogpost kon niet worden geladen. Probeer het later opnieuw.</p>;
  }

  return (
    <article>
      <h1>{blogPost.titel}</h1>
      {blogPost.publicatieDatum && (
        <p>
          Gepubliceerd op{' '}
          <time dateTime={blogPost.publicatieDatum}>
            {new Date(blogPost.publicatieDatum).toLocaleDateString('nl-NL')}
          </time>
        </p>
      )}
      <p>{blogPost.inhoud}</p>
      <Link to="/blog">Terug naar alle blogposts</Link>
    </article>
);
}

export default BlogPostDetail;