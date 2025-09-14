
import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

const fertilizers = [
  {
    name: 'Vermicompost',
    desc: 'Rich in nutrients, improves soil structure and fertility.',
    price: 500,
    unit: '50kg bag',
    color: 'bg-lime-700 text-lime-300 border-lime-700 hover:bg-lime-600',
  },
  {
    name: 'Neem Cake',
    desc: 'Natural pest repellent and soil conditioner.',
    price: 700,
    unit: '50kg bag',
    color: 'bg-green-700 text-green-300 border-green-700 hover:bg-green-600',
  },
  {
    name: 'Bone Meal',
    desc: 'Excellent source of phosphorus and calcium for root development.',
    price: 600,
    unit: '25kg bag',
    color: 'bg-yellow-700 text-yellow-300 border-yellow-700 hover:bg-yellow-600',
  },
  {
    name: 'Panchagavya',
    desc: 'Traditional organic growth booster for all crops.',
    price: 350,
    unit: '10L can',
    color: 'bg-amber-700 text-amber-300 border-amber-700 hover:bg-amber-600',
  },
  {
    name: 'Seaweed Extract',
    desc: 'Boosts plant immunity and improves yield naturally.',
    price: 900,
    unit: '5L bottle',
    color: 'bg-emerald-700 text-emerald-300 border-emerald-700 hover:bg-emerald-600',
  },
  {
    name: 'Castor Cake',
    desc: 'Improves soil fertility and acts as a natural pest repellent.',
    price: 400,
    unit: '50kg bag',
    color: 'bg-fuchsia-700 text-fuchsia-300 border-fuchsia-700 hover:bg-fuchsia-600',
  },
];



const FertilizerPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<Array<{ name: string; price: number; unit: string; qty: number; color: string }>>([]);
  const { user } = useAuth();

  const addToCart = (fertilizer: typeof fertilizers[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === fertilizer.name);
      if (existing) {
        return prev.map((item) =>
          item.name === fertilizer.name ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...fertilizer, qty: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
  };

  const updateQty = (name: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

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

  const handleCartPayment = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    const res = await loadRazorpayScript();
    setLoading(false);
    if (!res) {
      alert('Razorpay SDK failed to load.');
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const options = {
      key: 'rzp_test_5Fy7UkEjIgAlZ8',
      amount: total * 100,
      currency: 'INR',
      name: 'Infusion Store',
      description: 'Fertilizer Cart Purchase',
      image: '/favicon.ico',
      handler: async function (response: any) {
        alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);
        // Store order in Supabase
        if (user) {
          const { error } = await supabase.from('fertilizer_orders').insert({
            user_id: user.id,
            items: cart,
            total_amount: total,
            status: 'paid',
          });
          if (error) {
            alert('Order save failed: ' + error.message);
          } else {
            setCart([]);
          }
        }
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
    <div className="min-h-screen bg-gray-900 text-white py-10">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold mb-4 text-lime-300 drop-shadow">Organic Fertilizers Marketplace</h1>
        <p className="mb-6 text-gray-200 text-lg font-medium">
          Browse and buy high-quality <span className="text-green-300 font-bold">organic fertilizers</span> for your farm. All products are certified and delivered to your doorstep.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fertilizers.map((fertilizer) => (
            <div
              key={fertilizer.name}
              className={`border-2 rounded-lg p-4 shadow hover:shadow-xl transition bg-gray-800 ${fertilizer.color.split(' ').filter(c => c.startsWith('border-')).join(' ')}`}
            >
              <h2 className={`text-xl font-bold mb-2 ${fertilizer.color.split(' ').filter(c => c.startsWith('text-')).join(' ')}`}>{fertilizer.name}</h2>
              <p className="mb-2 text-gray-300">{fertilizer.desc}</p>
              <span className={`block mb-2 font-bold ${fertilizer.color.split(' ').filter(c => c.startsWith('text-')).join(' ')}`}>₹{fertilizer.price} / {fertilizer.unit}</span>
              <button
                className={`px-4 py-2 rounded-md font-semibold text-white transition ${fertilizer.color.split(' ').filter(c => c.startsWith('bg-') || c.startsWith('hover:')).join(' ')}`}
                onClick={() => addToCart(fertilizer)}
                disabled={loading}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart Section */}
        <div className="mt-10 bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-green-300">Cart</h2>
          {cart.length === 0 ? (
            <div className="text-gray-400">Your cart is empty.</div>
          ) : (
            <>
              <ul className="divide-y divide-gray-700 mb-4">
                {cart.map((item) => (
                  <li key={item.name} className="flex items-center justify-between py-2">
                    <div>
                      <span className={`font-semibold ${item.color.split(' ').filter(c => c.startsWith('text-')).join(' ')}`}>{item.name}</span>
                      <span className="ml-2 text-gray-400">x {item.qty}</span>
                      <span className="ml-4 text-gray-300">₹{item.price} / {item.unit}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.name, item.qty - 1)} className="px-2 py-1 bg-gray-700 rounded text-white">-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.name, item.qty + 1)} className="px-2 py-1 bg-gray-700 rounded text-white">+</button>
                      <button onClick={() => removeFromCart(item.name)} className="ml-2 px-2 py-1 bg-red-700 rounded text-white">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total: ₹{cart.reduce((sum, item) => sum + item.price * item.qty, 0)}</span>
                <button
                  className="bg-green-700 hover:bg-green-600 text-white px-6 py-2 rounded-md font-semibold"
                  onClick={handleCartPayment}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Proceed to Payment'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FertilizerPage;
