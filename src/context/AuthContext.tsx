'use client';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type User = { id: string; name?: string; email?: string; role?: string } | null;

type AuthContextType = {
  user: User;
  token: string | null;
  hydrated: boolean;
  login: (token: string, user: any) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  hydrated: false,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User>(null);
  const [hydrated, setHydrated] = useState(false);

  // Só no cliente lemos o localStorage
  useEffect(() => {
    const t = localStorage.getItem('access_token');
    const u = localStorage.getItem('user');
    setToken(t);
    setUser(u ? JSON.parse(u) : null);
    setHydrated(true);
  }, []);

  const login = useCallback((t: string, u: any) => {
    setToken(t);
    setUser(u);
    localStorage.setItem('access_token', t);
    localStorage.setItem('user', JSON.stringify(u));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }, []);

  const value = useMemo(() => ({ user, token, hydrated, login, logout }), [user, token, hydrated, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
