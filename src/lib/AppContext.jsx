import React, { createContext, useContext, useEffect, useState } from 'react';

const AppCtx = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('cb_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('cb_user', JSON.stringify(user));
    else localStorage.removeItem('cb_user');
  }, [user]);

  const login = (role, email) => {
    setUser({ role, email, name: email.split('@')[0] || 'You' });
  };

  const logout = () => setUser(null);

  return <AppCtx.Provider value={{ user, login, logout }}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
