'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      // Redirect based on user role
      const redirectPath = user.role === 'admin' 
        ? '/dashboard/admin' 
        : user.role === 'store_owner' 
          ? '/dashboard/store-owner' 
          : '/dashboard/user';
      
      router.push(redirectPath);
    } else if (!isLoading && !isAuthenticated) {
      // Redirect to login if not authenticated
      router.push('/login');
    }
  }, [user, isAuthenticated, isLoading, router]);

  // Show loading state while redirecting
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}
