import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser, login, logout } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Na elke (her)start: vraag de API wie er is ingelogd
  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

async function signIn(email, password) {
  await login(email, password);
  const me = await getCurrentUser();
  setUser(me);
  return me;
}

  async function signOut() {
    await logout();
    setUser(null);
  }

  const canEdit = user?.roles?.some((r) => r === 'Editor' || r === 'Admin') ?? false;

  return (
    <AuthContext.Provider value={{ user, loading, canEdit, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}