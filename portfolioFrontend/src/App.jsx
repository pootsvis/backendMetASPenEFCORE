import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';

import NavBar from './components/NavBar';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import BlogList from './components/BlogPostList';
import BlogDetail from './components/BlogPostDetail';
import ProjectCreate from './components/ProjectCreate';
import ProjectEdit from './components/ProjectEdit';
import BlogPostCreate from './components/BlogPostCreate';
import BlogPostEdit from './components/BlogPostEdit';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/registreren" element={<RegisterForm />} />

          <Route path="/projecten" element={<ProjectList />} />
          <Route path="/projecten/nieuw" element={<ProjectCreate />} />
          <Route path="/projecten/:id" element={<ProjectDetail />} />
          <Route path="/projecten/:id/bewerken" element={<ProjectEdit />} />

          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/nieuw" element={<BlogPostCreate />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/blog/:id/bewerken" element={<BlogPostEdit />} />

          <Route path="*" element={<p>Pagina niet gevonden.</p>} />

          <Route path="/projecten/nieuw" element={<ProjectCreate />} />
          <Route path="/projecten/:id/bewerken" element={<ProjectEdit />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;