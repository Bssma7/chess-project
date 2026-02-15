import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      api.get('/auth/me').then(({ data }) => {
        if (data.success) setUser(data.user);
        else {
          // Invalid token, clear it
          localStorage.removeItem('token');
          delete api.defaults.headers.common['Authorization'];
        }
      }).catch((err) => {
        // Only clear token on 401 (unauthorized), keep it for network errors
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          delete api.defaults.headers.common['Authorization'];
        }
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser({
      ...userData,
      gems: userData.gems || 0,
      level: userData.level || 1,
      exp: userData.exp || 0,
      wins: userData.wins || 0,
      losses: userData.losses || 0,
      draws: userData.draws || 0,
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const updateUser = (userData) => {
    setUser({
      ...user,
      ...userData,
    });
  };

  const value = { user, loading, login, logout, updateUser };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
