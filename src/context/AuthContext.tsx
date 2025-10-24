import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Role } from '../types';
import { STORAGE_KEYS } from '../utils/mockData';

interface AuthContextType {
  role: Role;
  setRole: (role: Role) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>('guest');

  useEffect(() => {
    const storedRole = localStorage.getItem(STORAGE_KEYS.ROLE);
    if (storedRole && ['employee', 'employer', 'guest'].includes(storedRole)) {
      setRoleState(storedRole as Role);
    }
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    localStorage.setItem(STORAGE_KEYS.ROLE, newRole);
  };

  const isAuthenticated = role !== 'guest';

  return (
    <AuthContext.Provider value={{ role, setRole, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
