import { useState, useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions<T> {
  initialData?: T[];
  initialPage?: number;
  initialHasMore?: boolean;
  threshold?: number;
  rootMargin?: string;
}

interface UseInfiniteScrollReturn<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
  loadMore: () => void;
  reset: () => void;
  setData: React.Dispatch<React.SetStateAction<T[]>>;
}

export function useInfiniteScroll<T>(
  fetchData: (page: number) => Promise<{ data: T[]; hasMore: boolean }>,
  options: UseInfiniteScrollOptions<T> = {}
): UseInfiniteScrollReturn<T> {
  const {
    initialData = [],
    initialPage = 1,
    initialHasMore = true,
    threshold = 0.5,
    rootMargin = '0px',
  } = options;

  const [data, setData] = useState<T[]>(initialData);
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const observer = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<boolean>(false);
  const hasMoreRef = useRef<boolean>(initialHasMore);
  const pageRef = useRef<number>(initialPage);

  // Update refs when state changes
  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    setLoading(true);
    setError(null);

    try {
      const result = await fetchData(pageRef.current);
      
      setData(prevData => {
        // Only append new data if it's not a duplicate
        const newItems = result.data.filter(newItem => 
          !prevData.some(item => JSON.stringify(item) === JSON.stringify(newItem))
        );
        return [...prevData, ...newItems];
      });
      
      setHasMore(result.hasMore);
      
      if (result.hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    } catch (err: any) {
      console.error('Error loading more data:', err);
      setError(err.message || 'Failed to load more data');
      
      if (typeof window !== 'undefined' && window.showError) {
        window.showError('Error', 'Failed to load more data');
      }
    } finally {
      setLoading(false);
    }
  }, [fetchData]);

  const reset = useCallback(() => {
    setData(initialData);
    setPage(initialPage);
    setHasMore(initialHasMore);
    setError(null);
    setLoading(false);
    hasMoreRef.current = initialHasMore;
    pageRef.current = initialPage;
  }, [initialData, initialPage, initialHasMore]);

  // Intersection Observer for infinite scroll
  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (loadingRef.current) return;
      
      // Disconnect previous observer
      if (observer.current) {
        observer.current.disconnect();
      }

      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMoreRef.current && !loadingRef.current) {
            loadMore();
          }
        },
        {
          root: null,
          rootMargin,
          threshold,
        }
      );

      if (node) {
        observer.current.observe(node);
      }
    },
    [loadMore, rootMargin, threshold]
  );

  // Cleanup observer on unmount
  useEffect(() => {
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  return {
    data,
    loading,
    error,
    hasMore,
    page,
    loadMore,
    reset,
    setData,
    lastElementRef,
  };
}

export default useInfiniteScroll;
