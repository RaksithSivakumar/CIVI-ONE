'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthSession } from './types';

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session from localStorage on mount
  useEffect(() => {
    const storedSession = localStorage.getItem('auth-session');
    if (storedSession) {
      try {
        const parsed = JSON.parse(storedSession);
        setSession(parsed);
        setUser(parsed.user);
      } catch (error) {
        console.error('Failed to load session:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (newUser: User, token: string) => {
    const newSession: AuthSession = {
      token,
      user: newUser,
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    };
    setUser(newUser);
    setSession(newSession);
    localStorage.setItem('auth-session', JSON.stringify(newSession));
  };

  const logout = () => {
    setUser(null);
    setSession(null);
    localStorage.removeItem('auth-session');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (undefined === context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
