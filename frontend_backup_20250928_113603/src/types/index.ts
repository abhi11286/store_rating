// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  address?: string;
  role: 'admin' | 'store_owner' | 'user';
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

// Store Types
export interface Store {
  id: string;
  name: string;
  address: string;
  email: string;
  phone?: string;
  ownerId: string;
  isActive: boolean;
  averageRating?: number;
  totalRatings?: number;
  createdAt: string;
  updatedAt: string;
  owner?: User;
}

// Rating Types
export interface Rating {
  id: string;
  rating: number;
  comment?: string;
  storeId: string;
  userId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  user?: User;
  store?: Store;
}

// Session Types
export interface Session {
  token: string;
  expires?: string;
  user?: User;
}

// API Response Types
export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
}

// Pagination Types
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
  limit: number;
}

// Form Error Types
export interface FormErrors {
  [key: string]: string[] | undefined;
}

// Search & Filter Types
export interface SearchParams {
  query?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: any;
}

// Store Filter Params
export interface StoreFilterParams extends SearchParams {
  minRating?: number;
  maxRating?: number;
  ownerId?: string;
  isActive?: boolean;
}

// Rating Filter Params
export interface RatingFilterParams extends SearchParams {
  storeId?: string;
  userId?: string;
  minRating?: number;
  maxRating?: number;
}

// User Filter Params
export interface UserFilterParams extends SearchParams {
  role?: 'admin' | 'store_owner' | 'user';
  isActive?: boolean;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  address?: string;
  role?: 'admin' | 'store_owner' | 'user';
}

export interface PasswordUpdateData {
  currentPassword: string;
  newPassword: string;
}

// Component Props
export interface ProtectedRouteProps {
  allowedRoles?: string[];
  children: React.ReactNode;
}

export interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Nullable<T> = T | null;
