import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

/**
 * Interface representing the structure of a logged-in user.
 */
export interface AuthUser {
  token: string;
  id: number;
  email: string;
  firstName: string;
}

/**
 * Definition of the context state and available actions.
 */
interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (userData: AuthUser) => void;
  logout: () => void;
  isLoading: boolean;
}

// Create the context with an initial undefined value
// We do not export the raw Context object as a default to avoid rendering it directly
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider component that wraps the application to provide authentication state.
 * This is what should be rendered in your component tree (e.g., in App.tsx or main.tsx).
 */
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on initial load to persist session
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('token');
      const savedId = localStorage.getItem('userId');
      const savedEmail = localStorage.getItem('userEmail');
      const savedName = localStorage.getItem('firstName');

      if (savedToken && savedId && savedEmail && savedName) {
        setUser({
          token: savedToken,
          id: parseInt(savedId, 10),
          email: savedEmail,
          firstName: savedName,
        });
      }
    } catch (error) {
      console.error("Failed to restore auth state:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Updates state and persists user data to localStorage.
   */
  const login = (userData: AuthUser) => {
    setUser(userData);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('userId', userData.id.toString());
    localStorage.setItem('userEmail', userData.email);
    localStorage.setItem('firstName', userData.firstName);
  };

  /**
   * Clears state and localStorage on logout.
   */
  const logout = () => {
    setUser(null);
    for (const key of ['token', 'userId', 'userEmail', 'firstName']) localStorage.removeItem(key);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to easily access auth context throughout the application.
 */
// eslint-disable-next-line react-refresh/only-export-components -- colocated context consumer
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};