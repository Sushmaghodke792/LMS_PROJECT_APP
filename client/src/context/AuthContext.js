import { createContext, useContext, useMemo, useState } from 'react';
import { signIn as apiLogin, registerUser as apiRegister } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('lmsUser');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (userId, password) => {
    const result = await apiLogin(userId, password);
    localStorage.setItem('lmsUser', JSON.stringify(result.user));
    localStorage.setItem('authToken', result.token);
    setUser(result.user);
    return result.user;
  };

  const register = async (formData) => {
    const result = await apiRegister(formData);
    localStorage.setItem('lmsUser', JSON.stringify(result.user));
    localStorage.setItem('authToken', result.token);
    setUser(result.user);
    return result.user;
  };

  const logout = () => {
    localStorage.removeItem('lmsUser');
    localStorage.removeItem('authToken');
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, login, register, logout, isAuthenticated: Boolean(user) }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
