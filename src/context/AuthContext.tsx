import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  register: (data: Partial<User>) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMe()
      .then((res) => {
        if (res.success && res.user) {
          setUser(res.user);
        }
      })
      .catch((err) => console.error('Failed to load user:', err))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string) => {
    const res = await api.login(email);
    if (res.success) {
      setUser(res.user);
    }
  };

  const register = async (data: Partial<User>) => {
    const res = await api.register(data);
    if (res.success) {
      setUser(res.user);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = async (role: UserRole) => {
    const res = await api.switchDemoRole(role);
    if (res.success) {
      setUser(res.user);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, switchRole }}>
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
