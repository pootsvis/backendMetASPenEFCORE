import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useNotify } from '../notifications/NotificationContext';

function NavBar() {
  const { user, loading, signOut } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    notify('Je bent uitgelogd.');
    navigate('/');
  }

  return (
    <nav aria-label="Hoofdmenu" className="main-nav">
      <ul>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/projecten">Projecten</NavLink></li>
        <li><NavLink to="/blog">Blog</NavLink></li>
      </ul>

      <div className="nav-user">
        {loading ? null : user ? (
          <>
            <span>
              {user.email} <span className="role">{user.roles.join(', ')}</span>
            </span>
            <button type="button" className="btn btn-small" onClick={handleSignOut}>
              Uitloggen
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Inloggen</NavLink>
            <NavLink to="/registreren" className="btn btn-primary btn-small">Registreren</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;