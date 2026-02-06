import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, User, Heart, Package } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';
import { useProducts } from '../hooks/useProducts.js';
import { getInitials } from '../utils/helpers.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';

const DashboardPage = () => {
  const { user } = useAuth();
  const { products, fetchProducts, isLoading } = useProducts();

  useEffect(() => {
    // Fetch recent products for dashboard
    fetchProducts({ limit: 4, sortBy: 'createdAt', sortOrder: 'desc' });
  }, []);

  const handleAddToCart = (product) => {
    // TODO: Implement add to cart functionality
    console.log('Add to cart:', product);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {getInitials(user?.firstName, user?.lastName)}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.firstName}!
              </h1>
              <p className="text-gray-600">
                Here's what's happening with your account today.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <Card.Content className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Content className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Cart Items</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Content className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Wishlist</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Content className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <User className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Profile</p>
                  <p className="text-sm font-bold text-gray-900">Complete</p>
                </div>
              </div>
            </Card.Content>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <Card.Header>
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link to="/products">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Browse Products
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline" className="w-full justify-start">
                  <User className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start" disabled>
                <Package className="h-4 w-4 mr-2" />
                View Orders
              </Button>
              <Button variant="outline" className="w-full justify-start" disabled>
                <Heart className="h-4 w-4 mr-2" />
                My Wishlist
              </Button>
            </div>
          </Card.Content>
        </Card>

        {/* Recent Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Latest Products</h2>
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
          
          <ProductGrid
            products={products.slice(0, 4)}
            isLoading={isLoading}
            onAddToCart={handleAddToCart}
          />
        </div>

        {/* Account Info */}
        <Card>
          <Card.Header>
            <h2 className="text-xl font-semibold text-gray-900">Account Information</h2>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Personal Details</h3>
                <div className="space-y-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Name:</span> {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Email:</span> {user?.email}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Phone:</span> {user?.phone || 'Not provided'}
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Account Status</h3>
                <div className="space-y-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Email Verified:</span>{' '}
                    <span className={user?.isEmailVerified ? 'text-green-600' : 'text-red-600'}>
                      {user?.isEmailVerified ? 'Yes' : 'No'}
                    </span>
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Account Active:</span>{' '}
                    <span className={user?.isActive ? 'text-green-600' : 'text-red-600'}>
                      {user?.isActive ? 'Yes' : 'No'}
                    </span>
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Member Since:</span>{' '}
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;