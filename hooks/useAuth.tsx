import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';

// In a real app, you would fetch and store a more comprehensive user list.
// For this mock, we'll use MOCK_USERS and allow adding to it via localStorage.
const USERS_STORAGE_KEY = 'marketplace_users';
const TOKEN_STORAGE_KEY = 'marketplace_token';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password_unused: string) => Promise<User | null>;
  logout: () => void;
  register: (name: string, email: string, password_unused: string) => Promise<User | null>;
  updateUser: (userId: string, updates: Partial<Pick<User, 'name' | 'email'>>) => Promise<User | null>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// A mock function to create a fake JWT.
const createMockToken = (user: User): string => {
  const payload = { sub: user.id, name: user.name, email: user.email, isAdmin: !!user.isAdmin, iat: Date.now() };
  // Base64 encode header and payload, and add a fake signature.
  return `${btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))}.${btoa(JSON.stringify(payload))}.fakesignature`;
};

const decodeMockToken = (token: string): User | null => {
  try {
    const payloadB64 = token.split('.')[1];
    const payload = JSON.parse(atob(payloadB64));
    // Find the user from our mock user database
    const storedUsers = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const foundUser = storedUsers.find((u: User) => u.id === payload.sub);
    
    if (foundUser) {
        // Ensure the token's admin status matches the "database"
        // In a real app, the token is the source of truth for the session.
        return { ...foundUser, isAdmin: payload.isAdmin };
    }
    return null;
  } catch (error) {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize users in localStorage if not present
    if (!localStorage.getItem(USERS_STORAGE_KEY)) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(MOCK_USERS));
    }

    // On initial load, try to authenticate user from token
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (storedToken) {
      const userFromToken = decodeMockToken(storedToken);
      if (userFromToken) {
        setUser(userFromToken);
        setToken(storedToken);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string): Promise<User | null> => {
    const storedUsers: User[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const foundUser = storedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (foundUser) {
      // In a real app, you would verify the password hash here.
      // We are skipping password checks for this mock.
      const newToken = createMockToken(foundUser);
      localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
      setUser(foundUser);
      setToken(newToken);
      return foundUser;
    }
    return null;
  };

  const register = async (name: string, email: string): Promise<User | null> => {
    const storedUsers: User[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const existingUser = storedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (existingUser) {
      throw new Error('User with this email already exists.');
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      avatarUrl: `https://picsum.photos/seed/user${Date.now()}/100/100`,
      isAdmin: false, // Default new users to not be admins
    };

    const updatedUsers = [...storedUsers, newUser];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    // Automatically log in the user after registration
    const newToken = createMockToken(newUser);
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    setUser(newUser);
    setToken(newToken);

    return newUser;
  };

  const updateUser = async (userId: string, updates: Partial<Pick<User, 'name' | 'email'>>): Promise<User | null> => {
    const storedUsers: User[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    let updatedUser: User | null = null;
    
    const updatedUsers = storedUsers.map(u => {
        if (u.id === userId) {
            updatedUser = { ...u, ...updates };
            return updatedUser;
        }
        return u;
    });

    if (updatedUser) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
        const newToken = createMockToken(updatedUser);
        localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
        setUser(updatedUser);
        setToken(newToken);
        return updatedUser;
    }

    throw new Error("User not found.");
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register, updateUser, isLoading }}>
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