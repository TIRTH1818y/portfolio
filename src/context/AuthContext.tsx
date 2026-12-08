import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, isFirebaseConfigured } from '../services/firebase';
import { dataService } from '../services/dataService';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  adminEmail: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MASTER_EMAILS = ['sonigaratirth@gmail.com', 'nova@gmail.com'];
const MASTER_PASS_KEY = 'portfoliyo_admin_pass_v1';
const AUTH_TOKEN_KEY = 'portfoliyo_admin_token_v1';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(AUTH_TOKEN_KEY) === 'true';
  });
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser(firebaseUser);
          setIsAuthenticated(true);
          localStorage.setItem(AUTH_TOKEN_KEY, 'true');
          dataService.syncWithFirebase().catch(console.warn);
        } else {
          setUser(null);
        }
      });
      return unsubscribe;
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    // 1. Try Firebase auth if configured
    if (isFirebaseConfigured && auth) {
      try {
        const res = await signInWithEmailAndPassword(auth, email, pass);
        setUser(res.user);
        setIsAuthenticated(true);
        localStorage.setItem(AUTH_TOKEN_KEY, 'true');
        dataService.syncWithFirebase().catch(console.warn);
        return { success: true };
      } catch (err: any) {
        console.warn('Firebase login failed, testing fallback local auth:', err.message);
      }
    }

    // 2. Local fallback admin credentials
    const normalizedEmail = email.trim().toLowerCase();
    const storedPass = localStorage.getItem(MASTER_PASS_KEY) || 'tirth@1234';
    const isNova = normalizedEmail === 'nova@gmail.com' && pass === 'nova5588';
    const isMaster = (normalizedEmail === 'sonigaratirth@gmail.com' || normalizedEmail === 'admin') && pass === storedPass;
    if (isNova || isMaster) {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_TOKEN_KEY, 'true');
      return { success: true };
    }

    return { success: false, error: 'Invalid admin email or password.' };
  };

  const logout = () => {
    if (isFirebaseConfigured && auth) {
      signOut(auth).catch(console.error);
    }
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, adminEmail: MASTER_EMAILS[0] }}>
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
