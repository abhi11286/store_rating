import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  StarIcon, 
  MapPinIcon, 
  ClockIcon, 
  PhoneIcon, 
  GlobeAltIcon,
  ChevronLeftIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

// Mock data - replace with API call in a real application
const mockStoreDetails = {
  id: 1,
  name: 'Fresh Market',
  category: 'Grocery',
  rating: 4.5,
  reviewCount: 128,
  address: '123 Main St, Anytown, AN 12345',
  phone: '(555) 123-4567',
  website: 'https://freshmarket.example.com',
  hours: [
    { day: 'Monday', open: '8:00 AM', close: '9:00 PM' },
    { day: 'Tuesday', open: '8:00 AM', close: '9:00 PM' },
    { day: 'Wednesday', open: '8:00 AM', close: '9:00 PM' },
    { day: 'Thursday', open: '8:00 AM', close: '9:00 PM' },
    { day: 'Friday', open: '8:00 AM', close: '10:00 PM' },
    { day: 'Saturday', open: '9:00 AM', close: '10:00 PM' },
    { day: 'Sunday', open: '9:00 AM', close: '8:00 PM' },
  ],
  description: 'Fresh Market is your one-stop shop for all your grocery needs. We offer a wide selection of fresh produce, meats, dairy, and pantry staples. Our friendly staff is always ready to help you find what you need.',
  images: [
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
  ],
  reviews: [
    {
      id: 1,
      author: 'John D.',
      rating: 5,
      date: '2 weeks ago',
      content: 'Great selection of fresh produce and the staff is always friendly and helpful. Highly recommend!',
    },
    {
      id: 2,
      author: 'Sarah M.',
      rating: 4,
      date: '1 month ago',
      content: 'Good prices and quality products. The store is always clean and well-organized.',
    },
  ],
};

const StoreDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchStoreDetails = async () => {
      try {
        // In a real app, you would fetch from your API:
        // const response = await fetch(`/api/stores/${id}`);
        // const data = await response.json();
        // setStore(data);
        
        // Using mock data for now
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
        setStore(mockStoreDetails);
      } catch (error) {
        console.error('Error fetching store details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStoreDetails();
  }, [id]);

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? store.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev === store.images.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Store not found</h3>
        <p className="mt-2 text-sm text-gray-500">
          The store you're looking for doesn't exist or has been removed.
        </p>
        <div className="mt-6">
          <button
            onClick={() => navigate('/stores')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Browse all stores
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
        >
          <ChevronLeftIcon className="h-5 w-5 mr-1" />
          Back to stores
        </button>
      </div>

      {/* Store Header */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="relative h-64 overflow-hidden">
          {store.images && store.images.length > 0 && (
            <>
              <img 
                src={store.images[currentImageIndex]} 
                alt={store.name}
                className="w-full h-full object-cover"
              />
              {store.images.length > 1 && (
                <>
                  <button 
                    onClick={handlePrevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 focus:outline-none"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={handleNextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 focus:outline-none"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                    {store.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`h-2 w-2 rounded-full ${currentImageIndex === index ? 'bg-white' : 'bg-white bg-opacity-50'}`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
        
        <div className="px-4 py-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{store.name}</h1>
              <div className="mt-1 flex items-center">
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
                </div>
                <span className="ml-2 text-sm text-gray-500">
                  {store.rating} ({store.reviewCount} reviews)
                </span>
                <span className="mx-2 text-gray-300">•</span>
                <span className="text-sm text-gray-500">{store.category}</span>
              </div>
            </div>
            <div className="mt-4 sm:mt-0">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <PencilIcon className="h-4 w-4 mr-2" />
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="lg:w-2/3">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['overview', 'reviews', 'photos'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === 'overview' && (
              <div className="prose max-w-none">
                <h3 className="text-lg font-medium text-gray-900">About {store.name}</h3>
                <p className="mt-2 text-gray-600">{store.description}</p>
                
                <h3 className="mt-8 text-lg font-medium text-gray-900">Hours</h3>
                <div className="mt-4 flow-root">
                  <div className="-my-2 overflow-x-auto">
                    <div className="inline-block min-w-full py-2 align-middle">
                      <table className="min-w-full divide-y divide-gray-300">
                        <tbody className="divide-y divide-gray-200">
                          {store.hours.map((hour) => (
                            <tr key={hour.day}>
                              <td className="whitespace-nowrap py-2 text-sm text-gray-500 w-32">
                                {hour.day}
                              </td>
                              <td className="whitespace-nowrap py-2 text-sm text-gray-900">
                                {hour.open} - {hour.close}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Customer Reviews</h3>
                  <button
                    type="button"
                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Write a Review
                  </button>
                </div>

                {store.reviews && store.reviews.length > 0 ? (
                  <div className="space-y-8">
                    {store.reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                            {review.author.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <h4 className="text-sm font-medium text-gray-900">{review.author}</h4>
                            <div className="flex items-center mt-1">
                              {[0, 1, 2, 3, 4].map((rating) => (
                                <StarIcon
                                  key={rating}
                                  className={`h-4 w-4 ${
                                    review.rating > rating ? 'text-yellow-400' : 'text-gray-300'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                              <span className="ml-2 text-xs text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-gray-600">{review.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'photos' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-6">Photos</h3>
                {store.images && store.images.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {store.images.map((image, index) => (
                      <div key={index} className="aspect-w-1 aspect-h-1">
                        <img
                          src={image}
                          alt={`${store.name} ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No photos available.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg font-medium text-gray-900">Store Information</h3>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
              <dl className="space-y-6">
                <div>
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />
                    Address
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {store.address}
                  </dd>
                  <div className="mt-2">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      View on map
                    </a>
                  </div>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <ClockIcon className="h-5 w-5 text-gray-400 mr-2" />
                    Hours
                  </dt>
                  <dd className="mt-1">
                    {store.hours && store.hours.length > 0 ? (
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-900">
                            {store.hours[new Date().getDay()].day}:
                          </span>
                          <span className="text-sm text-gray-900 font-medium">
                            {store.hours[new Date().getDay()].open} - {store.hours[new Date().getDay()].close}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="text-sm text-blue-600 hover:text-blue-800"
                          onClick={() => setActiveTab('overview')}
                        >
                          See all hours
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">Hours not available</p>
                    )}
                  </dd>
                </div>

                {store.phone && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500 flex items-center">
                      <PhoneIcon className="h-5 w-5 text-gray-400 mr-2" />
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${store.phone.replace(/\D/g, '')}`}
                        className="text-sm text-blue-600 hover:text-blue-800"
                      >
                        {store.phone}
                      </a>
                    </dd>
                  </div>
                )}

                {store.website && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500 flex items-center">
                      <GlobeAltIcon className="h-5 w-5 text-gray-400 mr-2" />
                      Website
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={store.website.startsWith('http') ? store.website : `https://${store.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:text-blue-800"
                      >
                        {store.website.replace(/^https?:\/\//, '')}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreDetails;
