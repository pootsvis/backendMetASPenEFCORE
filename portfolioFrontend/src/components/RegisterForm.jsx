import { useState } from 'react';
import { Link } from 'react-router-dom';
import { register } from '../api/auth';

function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await register(email, password);
      setSuccess(true);
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (success) {
    return (
      <section>
        <h1>Account aangemaakt</h1>
        <p role="status">
          Je account is aangemaakt met de rol Gast. Je kunt nu inloggen.
        </p>
        <Link to="/login">Naar inloggen</Link>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Registreren</h1>
      {error && <p role="alert">{error}</p>}

      <label htmlFor="email">E-mailadres</label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="username"
      />

      <label htmlFor="password">Wachtwoord</label>
      <input
        id="password"
        type="password"
        required
        minLength={8}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="new-password"
      />
      <p>Minimaal 8 tekens, met een hoofdletter, kleine letter, cijfer en speciaal teken.</p>

      <button type="submit" disabled={busy}>
        {busy ? 'Bezig...' : 'Registreren'}
      </button>
    </form>
  );
}

export default RegisterForm;