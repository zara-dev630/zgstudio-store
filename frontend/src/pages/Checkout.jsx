import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import api from '../lib/api';

export const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
  });

  const hasPhysicalItems = cartItems.some((item) => item.type !== 'digital');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (hasPhysicalItems) {
      if (!form.name || !form.phone || !form.address || !form.city) {
        toast.error('Please fill in all shipping details');
        return;
      }
    }

    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
          size: item.size || undefined,
          color: item.color || undefined,
        })),
        totalAmount: cartTotal,
        finalAmount: cartTotal,
        paymentMethod: 'COD',
        shippingAddress: hasPhysicalItems
          ? {
              name: form.name,
              phone: form.phone,
              address: form.address,
              city: form.city,
            }
          : undefined,
      };

      const { data } = await api.post('/orders', orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/dashboard', { state: { orderNumber: data.orderNumber } });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order. Are you logged in?');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-hero text-zg-text-main mb-4">Your bag is empty</h2>
        <Link to="/shop">
          <Button className="px-10">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-hero text-zg-text-main mb-12 text-center">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-zg-border/40"
            >
              {hasPhysicalItems ? (
                <>
                  <h3 className="text-xl font-bold text-zg-text-main mb-6">Shipping Details</h3>
                  <form onSubmit={handlePlaceOrder} id="checkout-form" className="space-y-5">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zg-text-muted mb-2 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-zg-bg border border-zg-border rounded-xl p-3 text-sm focus:outline-none focus:border-zg-gold"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zg-text-muted mb-2 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-zg-bg border border-zg-border rounded-xl p-3 text-sm focus:outline-none focus:border-zg-gold"
                        placeholder="03XX-XXXXXXX"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zg-text-muted mb-2 block">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="w-full bg-zg-bg border border-zg-border rounded-xl p-3 text-sm focus:outline-none focus:border-zg-gold"
                        placeholder="House #, Street, Area"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zg-text-muted mb-2 block">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        className="w-full bg-zg-bg border border-zg-border rounded-xl p-3 text-sm focus:outline-none focus:border-zg-gold"
                        placeholder="Faisalabad"
                      />
                    </div>
                  </form>
                  <div className="mt-6 p-4 bg-zg-accent/20 rounded-xl border border-dashed border-zg-border">
                    <p className="text-xs text-zg-text-muted">
                      Payment Method: <span className="font-bold text-zg-text-main">Cash on Delivery (COD)</span>
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-zg-text-main mb-4">Digital Order</h3>
                  <p className="text-sm text-zg-text-muted">
                    Your order contains only digital products. No shipping address needed —
                    download links will be sent after checkout.
                  </p>
                  <form onSubmit={handlePlaceOrder} id="checkout-form" />
                </>
              )}
            </motion.div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-zg-border/40 h-fit sticky top-24">
            <h3 className="text-xl font-bold text-zg-text-main mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6 text-sm max-h-64 overflow-y-auto">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between text-zg-text-secondary">
                  <span>{item.name} x{item.quantity}</span>
                  <span>Rs. {item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-zg-border pt-4 mb-6 flex justify-between font-bold text-lg text-zg-text-main">
              <span>Total</span>
              <span>Rs. {cartTotal}</span>
            </div>
            <Button
              type="submit"
              form="checkout-form"
              disabled={loading}
              className="w-full py-4 text-xs tracking-widest uppercase font-bold disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};