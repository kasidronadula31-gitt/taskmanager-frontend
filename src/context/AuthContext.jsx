import { createContext, useContext, useState } from 'react';

const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const role  = localStorage.getItem('role');
    const name  = localStorage.getItem('name');
    const userId = localStorage.getItem('userId');
    return token ? { token, role, name, userId } : null;
  });

  const login = (token, role, name, userId) => {
    localStorage.setItem('token',  token);
    localStorage.setItem('role',   role);
    localStorage.setItem('name',   name);
    localStorage.setItem('userId', userId);
    setUser({ token, role, name, userId });
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthCtx.Provider value={{ user, login, logout, isAdmin }}>
      {children}
    </AuthCtx.Provider>
  );
}