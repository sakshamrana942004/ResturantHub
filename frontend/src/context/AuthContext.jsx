import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [restaurant, setRestaurant] = useState(() => {
    const savedRest = localStorage.getItem('restaurant');
    return savedRest ? JSON.parse(savedRest) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  // Sync theme class to html element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Check current user profile on app load if token exists
  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.user);
            setRestaurant(res.data.restaurant);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            if (res.data.restaurant) {
              localStorage.setItem('restaurant', JSON.stringify(res.data.restaurant));
            }
          }
        } catch (err) {
          // If token is invalid or expired, clear state
          logout();
        }
      }
      setLoading(false);
    };

    verifyUser();
  }, [token]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Register Handler
  const register = async (formData) => {
    const res = await api.post('/auth/register', formData);
    if (res.data.success) {
      const { token: authToken, user: userData, restaurant: restData } = res.data;
      setToken(authToken);
      setUser(userData);
      setRestaurant(restData);
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      if (restData) {
        localStorage.setItem('restaurant', JSON.stringify(restData));
      }
    }
    return res.data;
  };

  // Login Handler
  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      const { token: authToken, user: userData, restaurant: restData } = res.data;
      setToken(authToken);
      setUser(userData);
      setRestaurant(restData);
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      if (restData) {
        localStorage.setItem('restaurant', JSON.stringify(restData));
      }
    }
    return res.data;
  };

  // Logout Handler
  const logout = () => {
    setToken(null);
    setUser(null);
    setRestaurant(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('restaurant');
  };

  // Forgot Password Handler
  const forgotPassword = async (email) => {
    const res = await api.post('/auth/forgot-password', { email });
    return res.data;
  };

  // Reset Password Handler
  const resetPassword = async (resetToken, password) => {
    const res = await api.put(`/auth/reset-password/${resetToken}`, { password });
    if (res.data.success && res.data.token) {
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        restaurant,
        token,
        loading,
        theme,
        toggleTheme,
        register,
        login,
        logout,
        forgotPassword,
        resetPassword,
        isAuthenticated: !!token && !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
