import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBlogPost, updateBlogPost } from '../api/blogpost';
import BlogPostForm from './BlogPostForm';
import { useNotify } from '../notifications/NotificationContext';

function BlogPostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blogPost, setBlogPost] = useState(null);
  const [status, setStatus] = useState('loading');
  const { notify } = useNotify();

  useEffect(() => {
    const controller = new AbortController();
    getBlogPost(id, controller.signal)
      .then((data) => {
        if (data === null) setStatus('notFound');
        else { setBlogPost(data); setStatus('success'); }
      })
      .catch((err) => { if (err.name !== 'AbortError') setStatus('error'); });
    return () => controller.abort();
  }, [id]);

  async function handleSubmit(values) {
  await updateBlogPost(id, values);
  notify('De wijzigingen zijn opgeslagen.');
  navigate(`/blog/${id}`);
}

  if (status === 'loading') return <p>Blogpost laden...</p>;
  if (status === 'notFound') return <p>Er bestaat geen blogpost met id {id}.</p>;
  if (status === 'error') return <p role="alert">De blogpost kon niet worden geladen.</p>;

  return (
    <section>
      <h1>Blogpost wijzigen</h1>
      <BlogPostForm
        initialValues={{
          titel: blogPost.titel,
          inhoud: blogPost.inhoud,
          publicatieDatum: blogPost.publicatieDatum
            ? blogPost.publicatieDatum.slice(0, 10)
            : '',
        }}
        submitLabel="Wijzigingen opslaan"
        onSubmit={handleSubmit}
      />
    </section>
  );
}

export default BlogPostEdit;