import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { StarIcon, MapPinIcon, ClockIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

// Mock data - replace with API call in a real application
const mockStores = [
  {
    id: 1,
    name: 'Fresh Market',
    category: 'Grocery',
    rating: 4.5,
    reviewCount: 128,
    address: '123 Main St, Anytown',
    open: 'Open now',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
  {
    id: 2,
    name: 'Tech Haven',
    category: 'Electronics',
    rating: 4.2,
    reviewCount: 89,
    address: '456 Tech Ave, Tech City',
    open: 'Closes soon',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6701?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
  {
    id: 3,
    name: 'Book Nook',
    category: 'Books',
    rating: 4.8,
    reviewCount: 215,
    address: '789 Reading Ln, Booktown',
    open: 'Open now',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
  {
    id: 4,
    name: 'Fashion Forward',
    category: 'Clothing',
    rating: 4.0,
    reviewCount: 67,
    address: '101 Style St, Fashion City',
    open: 'Closed',
    image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
  {
    id: 5,
    name: 'Home & More',
    category: 'Home Goods',
    rating: 4.3,
    reviewCount: 142,
    address: '202 Decor Rd, Hometown',
    open: 'Open now',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
  {
    id: 6,
    name: 'Sports World',
    category: 'Sporting Goods',
    rating: 4.6,
    reviewCount: 93,
    address: '303 Athletic Way, Sportstown',
    open: 'Open now',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
  },
];

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    const fetchStores = async () => {
      try {
        // In a real app, you would fetch from your API:
        // const response = await fetch('/api/stores');
        // const data = await response.json();
        // setStores(data);
        
        // Using mock data for now
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
        setStores(mockStores);
      } catch (error) {
        console.error('Error fetching stores:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  // Get unique categories for filter
  const categories = ['all', ...new Set(mockStores.map(store => store.category))];

  // Filter stores based on search term and category
  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || store.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Browse Stores</h1>
        <p className="mt-2 text-sm text-gray-500">
          Find the best stores in your area and share your experiences.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                placeholder="Search by store name or location"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="w-full md:w-64">
            <select
              id="category"
              name="category"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-4">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium">{filteredStores.length}</span> stores
          {searchTerm && ` matching "${searchTerm}"`}
          {categoryFilter !== 'all' && ` in ${categoryFilter}`}
        </p>
      </div>

      {/* Stores Grid */}
      {filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStores.map((store) => (
            <div key={store.id} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="h-48 overflow-hidden">
                <img 
                  className="w-full h-full object-cover" 
                  src={store.image} 
                  alt={store.name} 
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">
                    <Link to={`/stores/${store.id}`} className="hover:text-blue-600">
                      {store.name}
                    </Link>
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {store.category}
                  </span>
                </div>
                
                <div className="mt-2 flex items-center">
                  <div className="flex items-center">
                    {[0, 1, 2, 3, 4].map((rating) => (
                      <StarIcon
                        key={rating}
                        className={`h-5 w-5 ${
                          Math.floor(store.rating) > rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-1 text-sm text-gray-500">
                      {store.rating} ({store.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPinIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                    {store.address}
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <ClockIcon className={`flex-shrink-0 mr-1.5 h-5 w-5 ${
                      store.open === 'Open now' ? 'text-green-400' : 
                      store.open === 'Closes soon' ? 'text-yellow-400' : 'text-red-400'
                    }`} />
                    {store.open}
                  </div>
                </div>
                
                <div className="mt-6">
                  <Link
                    to={`/stores/${store.id}`}
                    className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">No stores found</h3>
          <p className="mt-2 text-sm text-gray-500">
            We couldn't find any stores matching your search. Try adjusting your filters.
          </p>
          <div className="mt-6">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
              }}
            >
              Clear filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stores;
