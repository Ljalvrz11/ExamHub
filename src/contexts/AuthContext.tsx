import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, AuthState } from '../types';
import { MOCK_USERS } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  register: (data: Partial<User> & { password: string }) => Promise<boolean>;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });

  const login = async (email: string, _password: string): Promise<boolean> => {
    const user = MOCK_USERS.find(u => u.email === email);

    if (user) {
      setAuthState({ user, isAuthenticated: true });
      return true;
    }

    return false;
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  const register = async (
    data: Partial<User> & { password: string }
  ): Promise<boolean> => {
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      name: data.name || '',
      email: data.email || '',
      role: data.role || 'student',
      department: data.department,
      joinedAt: new Date().toISOString().split('T')[0],
    };

    MOCK_USERS.push(newUser);

    setAuthState({
      user: newUser,
      isAuthenticated: true
    });

    return true;
  };

  const updateProfile = (data: Partial<User>) => {
    if (authState.user) {
      const updated = { ...authState.user, ...data };

      setAuthState({
        ...authState,
        user: updated
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user: authState.user,
        isAuthenticated: authState.isAuthenticated,
        login,
        logout,
        register,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return ctx;
};