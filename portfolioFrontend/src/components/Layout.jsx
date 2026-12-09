import { Link, Outlet } from 'react-router-dom';
import NavBar from './NavBar';

function Layout() {
  return (
    <>
      <a className="skip-link" href="#inhoud">Ga naar de inhoud</a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">Nick Poots</Link>
          <NavBar />
        </div>
      </header>

      <main id="inhoud" className="container" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Nick Poots · Portfolio voor WPFW</p>
          <p>Gebouwd met React, Vite en ASP.NET Core.</p>
        </div>
      </footer>
    </>
  );
}

export default Layout;