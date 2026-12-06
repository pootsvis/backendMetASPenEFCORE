import { useNavigate } from 'react-router-dom';
import { createBlogPost } from '../api/blogpost';
import BlogPostForm from './BlogPostForm';

function BlogPostCreate() {
  const navigate = useNavigate();

  const initialValues = {
    titel: '',
    inhoud: '',
    publicatieDatum: new Date().toLocaleDateString('sv-SE'), // vandaag, JJJJ-MM-DD
  };

  async function handleSubmit(values) {
    const created = await createBlogPost(values);
    navigate(created?.id ? `/blog/${created.id}` : '/blog');
  }

  return (
    <section>
      <h1>Nieuwe blogpost</h1>
      <BlogPostForm
        initialValues={initialValues}
        submitLabel="Blogpost toevoegen"
        onSubmit={handleSubmit}
      />
    </section>
  );
}

export default BlogPostCreate;