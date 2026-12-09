import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useNotify } from '../notifications/NotificationContext';

function LoginForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const { notify } = useNotify();

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const me = await signIn(email, password);
      notify(`Welkom terug, ${me?.email}. Je bent ingelogd als ${me?.roles.join(', ')}.`);
      navigate('/projecten');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Inloggen</h1>
      {error && <p role="alert">{error}</p>}

      <label htmlFor="email">E-mailadres</label>
      <input id="email" type="email" required value={email}
             onChange={(e) => setEmail(e.target.value)} autoComplete="username" />

      <label htmlFor="password">Wachtwoord</label>
      <input id="password" type="password" required value={password}
             onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />

      <button type="submit" disabled={busy}>
        {busy ? 'Bezig...' : 'Inloggen'}
      </button>
    </form>
  );
}

export default LoginForm;