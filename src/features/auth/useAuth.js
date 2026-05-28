import { createContext, createElement, useContext, useMemo, useState } from 'react';
import { getSession, getUsers, saveUsers, setSession, signOut } from './authStorage';

const AuthContext = createContext(null);

function hash(str) {
  // Lightweight deterrent, not real security (local demo auth).
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return String(h);
}

export function AuthProvider({ children }) {
  const [session, setSessionState] = useState(() => getSession());

  const value = useMemo(() => {
    const user = session?.user ?? null;

    return {
      user,
      isAuthenticated: Boolean(user),
      register: ({ name, email, password }) => {
        const users = getUsers();
        const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) throw new Error('An account with that email already exists.');
        const newUser = {
          id:
            typeof crypto !== 'undefined' && crypto.randomUUID
              ? crypto.randomUUID()
              : String(Date.now() + Math.random()),
          name,
          email,
          passwordHash: hash(password),
          createdAt: Date.now(),
        };
        saveUsers([...users, newUser]);
        const next = { user: { id: newUser.id, name: newUser.name, email: newUser.email } };
        setSession(next);
        setSessionState(next);
      },
      login: ({ email, password }) => {
        const users = getUsers();
        const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!found || found.passwordHash !== hash(password)) {
          throw new Error('Invalid email or password.');
        }
        const next = { user: { id: found.id, name: found.name, email: found.email } };
        setSession(next);
        setSessionState(next);
      },
      logout: () => {
        signOut();
        setSessionState(null);
      },
    };
  }, [session]);

  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

