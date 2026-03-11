import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { mockUsers } from '../mockData';

interface AppContextType {
  currentUser: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (data: { name: string; email: string; password: string; role: string; department: string }) => boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (email: string, _password: string): boolean => {
    const user = mockUsers.find(u => u.email === email);
    if (user) { setCurrentUser(user); return true; }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const register = (data: { name: string; email: string; password: string; role: string; department: string }): boolean => {
    const newUser: User = { id: `u${Date.now()}`, name: data.name, email: data.email, role: data.role as any, department: data.department, joinedAt: new Date().toISOString().split('T')[0] };
    mockUsers.push(newUser);
    setCurrentUser(newUser);
    return true;
  };

  return <AppContext.Provider value={{ currentUser, login, logout, register }}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
