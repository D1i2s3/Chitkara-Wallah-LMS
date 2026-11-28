import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/client.js';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<void>;
  phoneOtpLogin: (phone: string, role?: 'student' | 'instructor' | 'admin') => Promise<void>;
  register: (name: string, email: string, password: string, phone?: string, role?: string) => Promise<void>;
  switchDemoRole: (role: 'student' | 'instructor' | 'admin') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('cw_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const fetchCurrentUser = async () => {
    try {
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      const res = await api.get('/auth/me');
      if (res.data.success && res.data.user) {
        const u = res.data.user;
        setUser({
          id: u._id,
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          avatar: u.avatar
        });
      }
    } catch {
      localStorage.removeItem('cw_token');
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, [token]);

  const login = async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      localStorage.setItem('cw_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
    }
  };

  const phoneOtpLogin = async (phone: string, role: 'student' | 'instructor' | 'admin' = 'student') => {
    const res = await api.post('/auth/otp-login', { phone, role });
    if (res.data.success) {
      localStorage.setItem('cw_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string, role = 'student') => {
    const res = await api.post('/auth/register', { name, email, password, phone, role });
    if (res.data.success) {
      localStorage.setItem('cw_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthModalOpen(false);
    }
  };

  // Instant demo switcher for evaluation
  const switchDemoRole = async (role: 'student' | 'instructor' | 'admin') => {
    let email = 'student@edulearn.com';
    let pass = 'Student@123';

    if (role === 'instructor') {
      email = 'instructor@edulearn.com';
      pass = 'Instructor@123';
    } else if (role === 'admin') {
      email = 'admin@edulearn.com';
      pass = 'Admin@123';
    }

    await login(email, pass);
  };

  const logout = () => {
    localStorage.removeItem('cw_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        login,
        phoneOtpLogin,
        register,
        switchDemoRole,
        logout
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
