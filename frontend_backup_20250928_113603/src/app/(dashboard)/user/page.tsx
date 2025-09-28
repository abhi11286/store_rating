'use client';

import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/data-table';
import { columns as recentRatingsColumns } from './_components/recent-ratings-columns';

type UserDashboardData = {
  totalRatings: number;
  averageRating: number;
  recentRatings: any[];
  recommendedStores: any[];
};

export default function UserDashboardPage() {
  const { user } = useAuth();

  const { data: dashboardData, isLoading } = useQuery<UserDashboardData>({
    queryKey: ['user-dashboard'],
    queryFn: async () => {
      // In a real app, you would fetch this data from your API
      // const response = await apiClient.get('/user/dashboard');
      // return response.data;
      
      // Mock data for now
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            totalRatings: 24,
            averageRating: 4.2,
            recentRatings: [
              { 
                id: '1', 
                rating: 5, 
                comment: 'Amazing products and service!', 
                store: { 
                  id: '1',
                  name: 'Best Electronics',
                  address: '123 Tech Street, Silicon Valley',
                  averageRating: 4.8
                },
                createdAt: new Date().toISOString() 
              },
              { 
                id: '2', 
                rating: 4, 
                comment: 'Good selection of gadgets', 
                store: { 
                  id: '2',
                  name: 'Tech Gadgets',
                  address: '456 Innovation Ave, Tech Park',
                  averageRating: 4.3
                },
                createdAt: new Date(Date.now() - 86400000).toISOString() 
              },
              { 
                id: '3', 
                rating: 3, 
                comment: 'Average experience, could be better', 
                store: { 
                  id: '3',
                  name: 'Home Appliances',
                  address: '789 Main Street, Downtown',
                  averageRating: 3.9
                },
                createdAt: new Date(Date.now() - 172800000).toISOString() 
              },
            ],
            recommendedStores: [
              { 
                id: '4', 
                name: 'Audio Haven', 
                address: '321 Sound Ave, Music District',
                averageRating: 4.7,
                distance: '0.5 miles away'
              },
              { 
                id: '5', 
                name: 'Gaming World', 
                address: '159 Game Street, Digital Park',
                averageRating: 4.6,
                distance: '1.2 miles away'
              },
              { 
                id: '6', 
                name: 'Smart Home Solutions', 
                address: '753 IoT Lane, Tech Hub',
                averageRating: 4.5,
                distance: '2.1 miles away'
              },
            ]
          });
        }, 500);
      });
    },
  });

  if (isLoading || !dashboardData) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(2)].map((_, i) => (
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
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name?.split(' ')[0]}!</h2>
          <p className="text-muted-foreground">
            Here's what's happening with your account today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ratings</CardTitle>
            <Icons.star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.totalRatings}</div>
            <p className="text-xs text-muted-foreground">+3 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Icons.barChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">+0.2 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Ratings</CardTitle>
            <CardDescription>Your most recent store ratings</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={recentRatingsColumns}
              data={dashboardData.recentRatings}
              pageSize={5}
              searchKey="store.name"
              emptyMessage="You haven't rated any stores yet."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recommended Stores</CardTitle>
                <CardDescription>Stores you might like</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View all
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.recommendedStores.map((store) => (
                <div key={store.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{store.name}</p>
                    <p className="text-sm text-muted-foreground">{store.address}</p>
                    <div className="flex items-center">
                      <Icons.star className="h-3 w-3 text-yellow-400 fill-yellow-400 mr-1" />
                      <span className="text-xs text-muted-foreground">
                        {store.averageRating.toFixed(1)} • {store.distance}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Rate
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
