import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { NotificationProvider } from './notifications/NotificationContext';

import Layout from './components/Layout';
import Home from './components/Home';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import ProjectCreate from './components/ProjectCreate';
import ProjectEdit from './components/ProjectEdit';
import BlogList from './components/BlogPostList';
import BlogDetail from './components/BlogPostDetail';
import BlogPostCreate from './components/BlogPostCreate';
import BlogPostEdit from './components/BlogPostEdit';

function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AuthProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<LoginForm />} />
              <Route path="registreren" element={<RegisterForm />} />

              <Route path="projecten" element={<ProjectList />} />
              <Route path="projecten/nieuw" element={<ProjectCreate />} />
              <Route path="projecten/:id" element={<ProjectDetail />} />
              <Route path="projecten/:id/bewerken" element={<ProjectEdit />} />

              <Route path="blog" element={<BlogList />} />
              <Route path="blog/nieuw" element={<BlogPostCreate />} />
              <Route path="blog/:id" element={<BlogDetail />} />
              <Route path="blog/:id/bewerken" element={<BlogPostEdit />} />

              <Route
                path="*"
                element={
                  <section>
                    <h1>Pagina niet gevonden</h1>
                    <p>Deze pagina bestaat niet. Ga terug naar de <a href="/">homepagina</a>.</p>
                  </section>
                }
              />
            </Route>
          </Routes>
        </AuthProvider>
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;