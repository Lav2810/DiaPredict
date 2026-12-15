import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import api from '../services/api';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loading: boolean;
  login: (credentials: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('diapredict_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCurrentUser = async (authToken?: string) => {
    const currentToken = authToken || token || localStorage.getItem('diapredict_token');
    if (!currentToken) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await api.get<UserProfile>('/auth/me', {
        headers: { Authorization: `Bearer ${currentToken}` }
      });
      setUser(res.data);
    } catch (err) {
      console.error('Failed to fetch user context:', err);
      localStorage.removeItem('diapredict_token');
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('diapredict_token');
    if (storedToken) {
      fetchCurrentUser(storedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (credentials: any) => {
    setIsLoading(true);
    try {
      const res = await api.post('/auth/login', credentials);
      const newToken = res.data?.access_token;
      if (!newToken) {
        throw new Error('Invalid authentication response from server.');
      }
      localStorage.setItem('diapredict_token', newToken);
      setToken(newToken);
      // Synchronously fetch and store user object before resolving
      await fetchCurrentUser(newToken);
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  };

  const register = async (userData: any) => {
    setIsLoading(true);
    try {
      const res = await api.post('/auth/register', userData);
      const newToken = res.data?.access_token;
      if (!newToken) {
        throw new Error('Invalid registration response from server.');
      }
      localStorage.setItem('diapredict_token', newToken);
      setToken(newToken);
      await fetchCurrentUser(newToken);
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('diapredict_token');
    setToken(null);
    setUser(null);
    setIsLoading(false);
  };

  const refreshUser = async () => {
    await fetchCurrentUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        loading: isLoading,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
