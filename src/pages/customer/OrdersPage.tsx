import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import CustomerNavbar from '../../components/customer/CustomerNavbar';
import Footer from '../../components/layout/Footer';
import { Package, Truck, CheckCircle, XCircle } from 'lucide-react';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusIcons: Record<string, JSX.Element> = {
  pending: <Package className="w-5 h-5 mr-1" />,
  confirmed: <CheckCircle className="w-5 h-5 mr-1" />,
  shipped: <Truck className="w-5 h-5 mr-1" />,
  delivered: <CheckCircle className="w-5 h-5 mr-1" />,
  cancelled: <XCircle className="w-5 h-5 mr-1" />,
};

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      // Replace with actual customer id logic
      const customer_id = localStorage.getItem('user_id') || 'guest';
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_id', customer_id)
        .order('order_date', { ascending: false });
      if (!error) setOrders(data || []);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  return (
    <div className="app-background min-h-screen">
      <CustomerNavbar />
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Track Orders</h1>
        {loading ? (
          <div className="text-center py-12 text-lg">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 text-lg">No orders found.</div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-2">
                  <div className={`flex items-center px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>{statusIcons[order.status]}{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</div>
                  <div className="text-xs text-gray-500">Order Date: {new Date(order.order_date).toLocaleString()}</div>
                </div>
                <div className="mt-2">
                  <div className="font-semibold text-lg">Order ID: {order.id}</div>
                  <div className="text-gray-700 dark:text-gray-200 mt-1">Crop/Product ID: {order.crop_id}</div>
                  <div className="text-gray-700 dark:text-gray-200">Quantity: {order.quantity}</div>
                  <div className="text-gray-700 dark:text-gray-200">Total Amount: ₹{order.total_amount}</div>
                  {order.delivery_date && (
                    <div className="text-green-700 dark:text-green-300">Delivered on: {new Date(order.delivery_date).toLocaleDateString()}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default OrdersPage;
