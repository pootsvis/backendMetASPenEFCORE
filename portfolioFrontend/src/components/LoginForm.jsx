import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function LoginForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signIn(email, password);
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