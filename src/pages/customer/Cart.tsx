import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Heart,
  MapPin,
  Star,
  CreditCard,
  Truck
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import CustomerNavbar from '../../components/customer/CustomerNavbar';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../lib/supabase';

interface CartItem {
  id: string;
  name: string;
  farmer: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
  location: string;
  rating: number;
  inStock: number;
}

const Cart: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  // Keep cart in sync with localStorage (in case of add/remove)
  React.useEffect(() => {
    const syncCart = () => {
      const stored = localStorage.getItem('cart');
      setCartItems(stored ? JSON.parse(stored) : []);
    };
    // Listen to storage event (other tabs)
    window.addEventListener('storage', syncCart);
    // Also sync on focus (same tab)
    window.addEventListener('focus', syncCart);
    // Sync immediately after mount
    syncCart();
    return () => {
      window.removeEventListener('storage', syncCart);
      window.removeEventListener('focus', syncCart);
    };
  }, []);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: Math.min(newQuantity, item.inStock) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };


  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  // Razorpay script loader
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (document.getElementById('razorpay-script')) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.id = 'razorpay-script';
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Razorpay checkout handler
  const handleCheckout = async () => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert('Razorpay SDK failed to load.');
      return;
    }
    const options = {
      key: 'rzp_test_5Fy7UkEjIgAlZ8', // Replace with your Razorpay key
      amount: total * 100, // in paise
      currency: 'INR',
      name: 'Infusion Store',
      description: 'Order Payment',
      image: '/favicon.ico',
      handler: async function (response: any) {
        alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);
        // Store order in Supabase
        const customer_id = localStorage.getItem('user_id') || 'guest';
        for (const item of cartItems) {
          const { error } = await supabase.from('orders').insert({
            customer_id,
            farmer_id: item.farmer || '',
            crop_id: item.id,
            quantity: item.quantity,
            total_amount: item.price * item.quantity,
            status: 'pending',
            order_date: new Date().toISOString(),
          });
          if (error) {
            alert('Supabase insert error: ' + error.message);
            console.error('Supabase insert error:', error);
          }
        }
        // Optionally clear cart
        localStorage.removeItem('cart');
        setCartItems([]);
      },
      prefill: {
        name: '',
        email: '',
        contact: ''
      },
      theme: {
        color: '#22c55e'
      }
    };
    // @ts-ignore
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
  <div className="app-background dark">
      <CustomerNavbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-200">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              Your cart is empty
            </h3>
            <p className="text-gray-400 mb-6">
              Start shopping to add items to your cart
            </p>
            <button
              className="bg-green-700 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors"
              onClick={() => navigate('/customer/dashboard')}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-800 rounded-lg shadow-lg p-6"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full md:w-32 h-32 object-cover rounded-lg"
                    />

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-400">
                            by {item.farmer}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center mb-2">
                        <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {item.location}
                        </span>
                        <div className="flex items-center ml-4">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                            {item.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-medium text-gray-900 dark:text-white">
                            {item.quantity} {item.unit}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.inStock}
                            className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600 dark:text-green-400">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            ₹{item.price}/{item.unit}
                          </p>
                        </div>
                      </div>

                      {item.quantity >= item.inStock && (
                        <p className="text-sm text-orange-600 dark:text-orange-400 mt-2">
                          Maximum available quantity reached
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Order Summary
                </h3>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="text-gray-900 dark:text-white">
                      ₹{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Delivery Fee</span>
                    <span className="text-gray-900 dark:text-white">
                      {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      Free delivery on orders above ₹500
                    </p>
                  )}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        Total
                      </span>
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">
                        ₹{total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center mb-3"
                  onClick={handleCheckout}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Proceed to Checkout
                </button>

                <button className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white py-3 rounded-lg font-medium transition-colors">
                  Continue Shopping
                </button>

                {/* Delivery Info */}
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="font-medium text-blue-900 dark:text-blue-300">
                      Delivery Information
                    </span>
                  </div>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Expected delivery: 2-3 business days
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Fresh produce delivered directly from farms
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;