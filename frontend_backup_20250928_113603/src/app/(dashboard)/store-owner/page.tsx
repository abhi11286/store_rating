'use client';

import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { DataTable } from '@/components/data-table';
import { columns as storeRatingsColumns } from './_components/store-ratings-columns';
import { Skeleton } from '@/components/ui/skeleton';

type StoreOwnerDashboardData = {
  totalStores: number;
  totalRatings: number;
  averageRating: number;
  recentRatings: any[];
  topPerformingStores: any[];
};

export default function StoreOwnerDashboardPage() {
  const { user } = useAuth();

  const { data: dashboardData, isLoading } = useQuery<StoreOwnerDashboardData>({
    queryKey: ['store-owner-dashboard'],
    queryFn: async () => {
      // In a real app, you would fetch this data from your API
      // const response = await apiClient.get('/store-owner/dashboard');
      // return response.data;
      
      // Mock data for now
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            totalStores: 5,
            totalRatings: 342,
            averageRating: 4.3,
            recentRatings: [
              { 
                id: '1', 
                rating: 5, 
                comment: 'Great store!', 
                store: { name: 'Best Electronics' },
                user: { name: 'John Doe' },
                createdAt: new Date().toISOString() 
              },
              { 
                id: '2', 
                rating: 4, 
                comment: 'Good service', 
                store: { name: 'Tech Gadgets' },
                user: { name: 'Jane Smith' },
                createdAt: new Date(Date.now() - 86400000).toISOString() 
              },
              { 
                id: '3', 
                rating: 3, 
                comment: 'Average experience', 
                store: { name: 'Home Appliances' },
                user: { name: 'Mike Johnson' },
                createdAt: new Date(Date.now() - 172800000).toISOString() 
              },
            ],
            topPerformingStores: [
              { id: '1', name: 'Best Electronics', averageRating: 4.8, totalRatings: 156 },
              { id: '2', name: 'Tech Gadgets', averageRating: 4.5, totalRatings: 89 },
              { id: '3', name: 'Home Appliances', averageRating: 4.2, totalRatings: 67 },
              { id: '4', name: 'Mobile World', averageRating: 4.1, totalRatings: 45 },
              { id: '5', name: 'Audio Haven', averageRating: 3.9, totalRatings: 23 },
            ]
          });
        }, 500);
      });
    },
  });

  if (isLoading || !dashboardData) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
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
        <h2 className="text-3xl font-bold tracking-tight">Store Owner Dashboard</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Stores</CardTitle>
            <Icons.store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.totalStores}</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ratings</CardTitle>
            <Icons.star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.totalRatings}</div>
            <p className="text-xs text-muted-foreground">+12 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Icons.barChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">+0.1 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Ratings</CardTitle>
            <CardDescription>Latest ratings for your stores</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={storeRatingsColumns}
              data={dashboardData.recentRatings}
              pageSize={5}
              searchKey="user.name"
              emptyMessage="No ratings found"
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Stores</CardTitle>
            <CardDescription>Your stores by average rating</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.topPerformingStores.map((store) => (
                <div key={store.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{store.name}</p>
                    <p className="text-sm text-muted-foreground">{store.totalRatings} ratings</p>
                  </div>
                  <div className="flex items-center">
                    <Icons.star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                    <span className="font-medium">{store.averageRating.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
