import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../api/projects';
import { getBlogPosts } from '../api/blogpost';
import ProjectCard from './ProjectCard';
import BlogPostCard from './BlogPostCard';

const newest = (items) => [...items].sort((a, b) => b.id - a.id).slice(0, 3);

function Home() {
  const [projects, setProjects] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([getProjects(), getBlogPosts()])
      .then(([p, b]) => {
        setProjects(newest(p));
        setPosts(newest(b));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero" aria-labelledby="hero-titel">
        <h1 id="hero-titel">Hallo, ik ben Nick</h1>
        <p>Ik Studeer Software Engineering bij de Haagse Hoge School</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/projecten">Bekijk mijn projecten</Link>
          <Link className="btn" to="/blog">Lees mijn blog</Link>
        </div>
      </section>

      <section aria-labelledby="over-titel">
        <h2 id="over-titel">Waar ik aan werk</h2>
        <div className="card-grid">
          <article className="card">
            <h3 className="card-title">Frontend</h3>
            <p>React, React Router en toegankelijke formulieren.</p>
          </article>
          <article className="card">
            <h3 className="card-title">Backend</h3>
            <p>ASP.NET Core, Entity Framework Core en een database.</p>
          </article>
          <article className="card">
            <h3 className="card-title">Beveiliging en tests</h3>
            <p>Identity met rollen en geautomatiseerde tests met xUnit.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="recent-projecten">
        <div className="page-header">
          <h2 id="recent-projecten">Recente projecten</h2>
          <Link to="/projecten">Alle projecten</Link>
        </div>
        {loading && <p>Laden...</p>}
        {error && <p className="alert alert-error" role="alert">De gegevens konden niet worden geladen.</p>}
        {!loading && !error && projects.length === 0 && <p>Er zijn nog geen projecten.</p>}
        <div className="card-grid">
          {projects.map((p) => <ProjectCard key={p.id} project={p} headingLevel="h3" />)}
        </div>
      </section>

      <section aria-labelledby="recent-blog">
        <div className="page-header">
          <h2 id="recent-blog">Recente blogposts</h2>
          <Link to="/blog">Alle blogposts</Link>
        </div>
        {!loading && !error && posts.length === 0 && <p>Er zijn nog geen blogposts.</p>}
        <div className="card-grid">
          {posts.map((p) => <BlogPostCard key={p.id} post={p} headingLevel="h3" />)}
        </div>
      </section>
    </>
  );
}

export default Home;