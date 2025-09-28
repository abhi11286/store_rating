'use client';

import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { format } from 'date-fns';
import { DataTable } from '@/components/data-table';
import { columns as recentUsersColumns } from './_components/recent-users-columns';
import { columns as recentStoresColumns } from './_components/recent-stores-columns';
import { Skeleton } from '@/components/ui/skeleton';

type DashboardStats = {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
  averageRating: number;
  recentUsers: any[];
  recentStores: any[];
};

export default function AdminDashboardPage() {
  const { user } = useAuth();

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin-dashboard-stats'],
    queryFn: async () => {
      // In a real app, you would fetch this data from your API
      // const response = await apiClient.get('/admin/dashboard-stats');
      // return response.data;
      
      // Mock data for now
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            totalUsers: 1245,
            totalStores: 89,
            totalRatings: 5678,
            averageRating: 4.2,
            recentUsers: [
              { id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', createdAt: new Date().toISOString() },
              { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'store_owner', createdAt: new Date(Date.now() - 86400000).toISOString() },
              { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'admin', createdAt: new Date(Date.now() - 172800000).toISOString() },
            ],
            recentStores: [
              { id: '1', name: 'Best Electronics', email: 'contact@bestelectronics.com', averageRating: 4.5, totalRatings: 120, owner: { name: 'Jane Smith' }, createdAt: new Date().toISOString() },
              { id: '2', name: 'Fashion Outlet', email: 'info@fashionoutlet.com', averageRating: 4.0, totalRatings: 89, owner: { name: 'John Doe' }, createdAt: new Date(Date.now() - 86400000).toISOString() },
              { id: '3', name: 'Gourmet Foods', email: 'hello@gourmetfoods.com', averageRating: 4.7, totalRatings: 45, owner: { name: 'Mike Johnson' }, createdAt: new Date(Date.now() - 172800000).toISOString() },
            ],
          });
        }, 500);
      });
    },
  });

  if (isLoading || !stats) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-[120px] w-full rounded-xl" />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-[400px] w-full rounded-xl" />
          <Skeleton className="h-[400px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Icons.users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stores</CardTitle>
            <Icons.store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStores.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ratings</CardTitle>
            <Icons.star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRatings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12.8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Icons.barChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">+0.2 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest registered users in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={recentUsersColumns}
              data={stats.recentUsers}
              pageSize={5}
              searchKey="name"
              emptyMessage="No users found"
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Stores</CardTitle>
            <CardDescription>Latest added stores</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={recentStoresColumns}
              data={stats.recentStores}
              pageSize={5}
              searchKey="name"
              emptyMessage="No stores found"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
