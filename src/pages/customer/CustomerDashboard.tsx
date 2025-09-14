import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Search, 
  Heart, 
  User,
  Package,
  Star,
  MapPin,
  Filter
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import CustomerNavbar from '../../components/customer/CustomerNavbar';
import Footer from '../../components/layout/Footer';

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('');

  // Cart state using localStorage for persistence
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  // Add to cart message state
  const [addMsg, setAddMsg] = useState('');

  // Add to cart handler
  const handleAddToCart = (product: any) => {
    setCart((prev: any[]) => {
      const existing = prev.find((item) => item.id === String(product.id));
      let updated;
      if (existing) {
        updated = prev.map((item) =>
          item.id === String(product.id)
            ? { ...item, quantity: Math.min(item.quantity + 1, item.inStock || 100) }
            : item
        );
      } else {
        updated = [
          ...prev,
          {
            id: String(product.id),
            name: product.name,
            farmer: product.farmer,
            price: Number(product.price.toString().replace(/[^\d]/g, '')),
            quantity: 1,
            unit: 'kg',
            image: product.image,
            location: product.location,
            rating: product.rating,
            inStock: 100
          },
        ];
      }
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
    setAddMsg('Your order is added to cart');
    setTimeout(() => setAddMsg(''), 1500);
  };

  const featuredProducts = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      farmer: 'Raj Kumar Farm',
      price: '₹40/kg',
      rating: 4.5,
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Punjab'
    },
    {
      id: 2,
      name: 'Brinjal',
      farmer: 'Green Valley Farm',
      price: '₹50/kg',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/5945901/pexels-photo-5945901.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Tamil Nadu'
    },
    {
      id: 3,
      name: 'Fresh Wheat',
      farmer: 'Golden Fields',
      price: '₹25/kg',
      rating: 4.3,
      image: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Haryana'
    },
    {
      id: 4,
      name: 'Fresh Carrots',
      farmer: 'Orange Farm Co.',
      price: '₹35/kg',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Karnataka'
    },
    {
      id: 5,
      name: 'Organic Spinach',
      farmer: 'Green Leaf Farms',
      price: '₹30/kg',
      rating: 4.4,
      image: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Maharashtra'
    },
    {
      id: 6,
      name: 'Fresh Apples',
      farmer: 'Mountain Orchards',
      price: '₹120/kg',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
      location: 'Himachal Pradesh'
    }
  ];

  const categories = [
    { name: 'Vegetables', icon: '🥕', count: 45 },
    { name: 'Fruits', icon: '🍎', count: 32 },
    { name: 'Grains', icon: '🌾', count: 28 },
    { name: 'Dairy', icon: '🥛', count: 15 },
    { name: 'Spices', icon: '🌶️', count: 22 },
    { name: 'Organic', icon: '🌱', count: 38 }
  ];

  return (
    <div className="app-background">
      <CustomerNavbar />
      {/* Add to cart message */}
      {addMsg && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 text-lg font-semibold animate-bounce">
          {addMsg}
        </div>
      )}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.user_metadata?.full_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Discover fresh produce directly from local farmers
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for fresh produce..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <Filter className="w-5 h-5 mr-2" />
                Filter
              </button>
              <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                onClick={() => setSelectedCategory(category.name)}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 text-center hover:shadow-xl transition-all cursor-pointer transform hover:scale-105 ${
                  selectedCategory === category.name ? 'ring-2 ring-green-500 bg-green-50 dark:bg-green-900/20' : ''
                }`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-200">
                  {category.count} items
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Category Products */}
        {selectedCategory && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedCategory} Products
              </h2>
              <button
                onClick={() => setSelectedCategory('')}
                className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium"
              >
                Clear Filter
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.slice(0, 3).map((product) => (
                <div
                  key={`${selectedCategory}-${product.id}`}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {product.name}
                      </h3>
                      <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      by {product.farmer}
                    </p>
                    <div className="flex items-center mb-2">
                      <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400 mr-1" />
                      <span className="text-sm text-gray-600 dark:text-gray-200">
                        {product.location}
                      </span>
                    </div>
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 dark:text-gray-200 ml-1">
                          {product.rating}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">
                        {product.price}
                      </span>
                      <button
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured Products */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Featured Products
            </h2>
            <Link
              to="/customer/products"
              className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    by {product.farmer}
                  </p>
                  <div className="flex items-center mb-2">
                    <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400 mr-1" />
                    <span className="text-sm text-gray-600 dark:text-gray-200">
                      {product.location}
                    </span>
                  </div>
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 dark:text-gray-200 ml-1">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-green-600 dark:text-green-400">
                      {product.price}
                    </span>
                    <button
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subscriptions, Offers, and Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Subscriptions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow col-span-2">
            <h2 className="text-xl font-bold text-green-700 dark:text-green-300 mb-4">My Subscriptions</h2>
            <ul className="space-y-3">
              <li className="flex justify-between items-center border-b pb-2">
                <span>Weekly Veggie Box</span>
                <span className="text-green-600 font-semibold">Active</span>
              </li>
              <li className="flex justify-between items-center border-b pb-2">
                <span>Monthly Fruit Basket</span>
                <span className="text-yellow-600 font-semibold">Expiring Soon</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Organic Essentials</span>
                <span className="text-gray-500 font-semibold">Inactive</span>
              </li>
            </ul>
          </div>

          {/* Offers & Discounts */}
          <div className="bg-green-50 dark:bg-green-900/30 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow col-span-2">
            <h2 className="text-xl font-bold text-green-700 dark:text-green-300 mb-4">Offers & Discounts</h2>
            <ul className="space-y-3">
              <li className="flex justify-between items-center border-b pb-2">
                <span>10% off on orders above ₹500</span>
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs">NEW</span>
              </li>
              <li className="flex justify-between items-center border-b pb-2">
                <span>Free delivery for subscribers</span>
                <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs">LIMITED</span>
              </li>
              <li className="flex justify-between items-center">
                <span>₹100 cashback on first order</span>
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs">EXCLUSIVE</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/customer/cart"
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  My Cart
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-200">
                  3 items
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/customer/orders"
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  My Orders
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-200">
                  Track orders
                </p>
              </div>
            </div>
          </Link>

          <div
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg">
                <User className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  My Profile
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-200">
                  Account settings
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerDashboard;