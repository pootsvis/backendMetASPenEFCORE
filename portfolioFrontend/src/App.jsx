import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProjectList from './components/ProjectList';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/registreren" element={<RegisterForm />} />
          <Route path="/projecten" element={<ProjectList />} />
          <Route path="/projecten/:id" element={<ProjectDetail />} />
          <Route path="*" element={<p>Pagina niet gevonden.</p>} />
          <Route path="/blogposts" element={<BlogPostList />} />
          <Route path="/blogposts/:id" element={<BlogPostDetail />} />
          <Route path="*" element={<p>Pagina niet gevonden.</p>} />
        </Routes>
  </BrowserRouter>
</AuthProvider>
  );
}

export default App;