'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';
import { DashboardNav } from '@/components/dashboard-nav';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/ui/toaster';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  // Redirect based on role if on root dashboard
  useEffect(() => {
    if (isAuthenticated && window.location.pathname === '/dashboard') {
      const redirectPath = user?.role === 'admin' 
        ? '/dashboard/admin' 
        : user?.role === 'store_owner' 
          ? '/dashboard/store-owner' 
          : '/dashboard/user';
      router.push(redirectPath);
    }
  }, [isAuthenticated, user?.role, router]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader user={user} onLogout={logout} />
      <div className="flex-1">
        <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
          <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r border-r-slate-100 dark:border-r-slate-700 md:sticky md:block">
            <DashboardNav userRole={user?.role} />
          </aside>
          <main className="flex w-full flex-col overflow-hidden py-6">
            {children}
          </main>
        </div>
      </div>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
