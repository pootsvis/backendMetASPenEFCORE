const jsonHeaders = { 'Content-Type': 'application/json' };

export async function getCurrentUser() {
  const response = await fetch('/api/auth/me');
  if (response.status === 401) return null; // niet ingelogd
  if (!response.ok) throw new Error('Aanmeldstatus ophalen mislukt.');
  return response.json(); // { email, roles }
}

export async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ email, password }),
  });
  if (response.status === 401) throw new Error('E-mailadres of wachtwoord klopt niet.');
  if (!response.ok) throw new Error('Inloggen mislukt. Probeer het later opnieuw.');
}

export async function register(email, password) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const errors = await response.json().catch(() => null);
    const message = Array.isArray(errors)
      ? errors.map((e) => e.description).join(' ')
      : 'Registreren mislukt.';
    throw new Error(message);
  }
}

export async function logout() {
  await fetch('/api/auth/logout', { method: 'POST' });
}