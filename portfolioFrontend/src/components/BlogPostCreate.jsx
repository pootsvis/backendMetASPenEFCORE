import { useNavigate } from 'react-router-dom';
import { createBlogPost } from '../api/blogpost';
import BlogPostForm from './BlogPostForm';

const empty = { titel: '', inhoud: '', publicatieDatum: '' };

function BlogPostCreate() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
  const created = await createBlogPost(values);
  navigate(created?.id ? `/blog/${created.id}` : '/blog');
  }

  return (
    <section>
      <h1>Nieuwe blogpost maken</h1>
      <BlogPostForm initialValues={empty} submitLabel="Blogpost toevoegen" onSubmit={handleSubmit} />
    </section>
  );
}

export default BlogPostCreate;