'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Session, User } from '@/types';
import { apiClient } from '@/lib/api-client';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    address?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  updatePassword: (currentPassword: string, newPassword: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Check if user is authenticated on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        setIsLoading(true);
        const userData = await apiClient.get('/auth/me');
        setUser(userData);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Redirect based on authentication status
  useEffect(() => {
    if (isLoading) return;

    const publicPaths = ['/login', '/register', '/forgot-password'];
    const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

    // If user is not authenticated and trying to access protected route, redirect to login
    if (!user && !isPublicPath) {
      router.push('/login');
    }
    
    // If user is authenticated and trying to access auth routes, redirect to dashboard
    if (user && isPublicPath) {
      const redirectPath = user.role === 'admin' ? '/admin/dashboard' : '/dashboard';
      router.push(redirectPath);
    }
  }, [user, isLoading, pathname, router]);

  const login = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const { user, token } = response.data;
      
      setUser(user);
      setSession({ token });
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Redirect based on role
      const redirectPath = user.role === 'admin' ? '/admin/dashboard' : '/dashboard';
      router.push(redirectPath);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (data: {
    name: string;
    email: string;
    password: string;
    address?: string;
  }) => {
    try {
      const response = await apiClient.post('/auth/register', data);
      const { user, token } = response.data;
      
      setUser(user);
      setSession({ token });
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Redirect to dashboard
      router.push('/dashboard');
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear user state and token
      setUser(null);
      setSession(null);
      localStorage.removeItem('token');
      
      // Redirect to login
      router.push('/login');
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      const updatedUser = await apiClient.put('/auth/me', data);
      setUser(updatedUser);
    } catch (error) {
      console.error('Update profile failed:', error);
      throw error;
    }
  };

  const updatePassword = async (currentPassword: string, newPassword: string) => {
    try {
      await apiClient.put('/auth/password', { currentPassword, newPassword });
    } catch (error) {
      console.error('Update password failed:', error);
      throw error;
    }
  };

  const value = {
    user,
    session,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
    updatePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
