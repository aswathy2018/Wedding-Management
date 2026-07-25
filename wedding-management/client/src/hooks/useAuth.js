import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    if (token) {
      // Simulate/Parse token or load user
      const role = localStorage.getItem('role') || 'customer';
      setUser({ token, role });
    }
  }, [token]);

  const login = (newToken, role = 'customer') => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', role);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken(null);
    setUser(null);
  };

  return { user, token, login, logout };
};
