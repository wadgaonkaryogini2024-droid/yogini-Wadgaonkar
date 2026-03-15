import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USER } from '../services/mockData';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for session
    const savedUser = localStorage.getItem('campusjobs_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Initialize mock users if not present
    if (!localStorage.getItem('campusjobs_registered_users')) {
      const initialUsers = [
        { name: 'Jane Doe', email: 'jane@example.com', password: 'password123', role: 'student' },
        { name: 'Employer User', email: 'employer@example.com', password: 'password123', role: 'employer' },
        { name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'admin' },
      ];
      localStorage.setItem('campusjobs_registered_users', JSON.stringify(initialUsers));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const registeredUsers = JSON.parse(localStorage.getItem('campusjobs_registered_users') || '[]');
    const foundUser = registeredUsers.find((u: any) => u.email === email && u.password === password);
    
    if (!foundUser) {
      throw new Error('Invalid email or password');
    }
    
    const newUser: User = {
      uid: Math.random().toString(36).substr(2, 9),
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      createdAt: foundUser.createdAt || new Date().toISOString(),
    };
    
    setUser(newUser);
    localStorage.setItem('campusjobs_user', JSON.stringify(newUser));
  };

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const registeredUsers = JSON.parse(localStorage.getItem('campusjobs_registered_users') || '[]');
    
    if (registeredUsers.some((u: any) => u.email === email)) {
      throw new Error('Email already registered');
    }
    
    const newUserRecord = { name, email, password, role, createdAt: new Date().toISOString() };
    registeredUsers.push(newUserRecord);
    localStorage.setItem('campusjobs_registered_users', JSON.stringify(registeredUsers));
    
    // Auto-login after signup
    const newUser: User = {
      uid: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
      createdAt: newUserRecord.createdAt,
    };
    
    setUser(newUser);
    localStorage.setItem('campusjobs_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campusjobs_user');
  };

  return (
    <AuthContext.Provider value={{ user, role: user?.role || null, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
