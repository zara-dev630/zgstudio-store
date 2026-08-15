import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, User, LogOut, ChevronRight } from 'lucide-react';
import api from '../lib/api';
import { toast } from 'react-toastify';

export const Dashboard = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));

    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/my-orders');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    window.location.href = '/';
  };

  const statusColors = {
    placed: 'bg-blue-100 text-blue-700',
    processing: 'bg-yellow-100 text-yellow-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
  };

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-hero text-zg-text-main mb-12 text-center">My Account</h1>

        {location.state?.orderNumber && (
          <div className="max-w-3xl mx-auto mb-8 p-4 bg-green-50 border border-green-200 rounded-xl text-center text-green-700 text-sm">
            Order placed successfully! Your order number is <strong>{location.state.orderNumber}</strong>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* User Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-zg-border/40 h-fit">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-zg-accent rounded-full flex items-center justify-center text-zg-gold">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-zg-text-main">{user?.name || 'User'}</h3>
                <p className="text-xs text-zg-text-muted">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 text-sm text-red-500 border border-red-200 rounded-xl py-3 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Orders List */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-zg-text-main mb-6 flex items-center">
              <Package className="w-5 h-5 mr-2" /> My Orders
            </h3>

            {loading ? (
              <div className="text-center py-10 opacity-50">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-zg-border">
                <p className="text-zg-text-muted font-light italic mb-4">No orders yet.</p>
                <Link to="/shop" className="text-zg-gold text-sm font-bold underline">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={order._id}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-zg-border/40"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-bold text-zg-text-main">{order.orderNumber}</p>
                        <p className="text-xs text-zg-text-muted">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                          statusColors[order.status] || 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1 mb-4">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm text-zg-text-secondary">
                          <span>
                            {item.product?.name || 'Product'} x{item.quantity}
                          </span>
                          <span>Rs. {item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-zg-border pt-3 flex justify-between font-bold text-zg-text-main">
                      <span>Total</span>
                      <span>Rs. {order.finalAmount}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};