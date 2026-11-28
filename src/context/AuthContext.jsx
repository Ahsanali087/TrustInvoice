import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Default to supplier (Ahsan Traders) to keep existing tested experience intact
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('trustinvoice_current_user');
    return saved ? JSON.parse(saved) : mockUsers.supplier;
  });

  useEffect(() => {
    localStorage.setItem('trustinvoice_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const switchRole = (roleKey) => {
    if (mockUsers[roleKey]) {
      setCurrentUser(mockUsers[roleKey]);
    }
  };

  const login = (roleKey = 'supplier') => {
    switchRole(roleKey);
  };

  const logout = () => {
    setCurrentUser(mockUsers.supplier);
  };

  return (
    <AuthContext.Provider value={{ currentUser, switchRole, login, logout, roles: Object.keys(mockUsers) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
