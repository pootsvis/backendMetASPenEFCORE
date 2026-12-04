import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteBlogPost, getBlogPost } from '../api/blogpost';
import { useAuth } from '../auth/AuthContext';
import DeleteButton from './DeleteButton';
import ErrorMessage from './ErrorMessage';

function BlogPostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { canEdit } = useAuth();

  const [blogPost, setBlogPost] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | notFound | error
  const [actionError, setActionError] = useState(null);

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

  async function handleDelete() {
    setActionError(null);
    try {
      await deleteBlogPost(id);
      navigate('/blogposts');
    } catch (err) {
      setActionError(err);
    }
  }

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
      <p>{blogPost.inhoud}</p>
      <p>datum: {blogPost.publicatieDatum}</p>

      {canEdit && (
        <p>
          <Link to={`/blog/${id}/bewerken`}>Wijzigen</Link>{' '}
          <DeleteButton onConfirm={handleDelete} />
        </p>
      )}
      <ErrorMessage error={actionError} />

      <Link to="/blog">Terug naar alle blogposts</Link>
    </article>
  );
}

export default BlogPostDetail;