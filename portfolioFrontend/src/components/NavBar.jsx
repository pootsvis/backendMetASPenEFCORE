import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function NavBar() {
  const { user, loading, signOut } = useAuth();

  return (
    <nav aria-label="Hoofdmenu">
      <Link to="/projecten">Projecten</Link>
      <Link to="/blog">Blog</Link>

      {loading ? null : user ? (
        <>
          <span>Ingelogd als {user.email} ({user.roles.join(', ')})</span>
          <button type="button" onClick={signOut}>Uitloggen</button>
        </>
      ) : (
        <>
          <Link to="/login">Inloggen</Link>
          <Link to="/registreren">Registreren</Link>
        </>
      )}
    </nav>
  );
}

export default NavBar;