import { useNavigate } from 'react-router-dom';
import { createBlogPost } from '../api/blogpost';
import BlogPostForm from './BlogPostForm';
import { useNotify } from '../notifications/NotificationContext';

const empty = { titel: '', inhoud: '', publicatieDatum: new Date().toLocaleDateString('sv-SE') };

function BlogPostCreate() {
  const navigate = useNavigate();
  const { notify } = useNotify();
  async function handleSubmit(values) {
  const created = await createBlogPost(values);
  notify(`Blogpost "${created.titel}" is toegevoegd.`);
  navigate(`/blog/${created.id}`);
}

  return (
    <section>
      <h1>Nieuw blogpost</h1>
      <BlogPostForm initialValues={empty} submitLabel="Blogpost toevoegen" onSubmit={handleSubmit} />
    </section>
  );
}

export default BlogPostCreate;