import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';

export const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <ShoppingBag className="w-16 h-16 text-zg-text-muted mb-6" />
        <h2 className="text-3xl font-hero text-zg-text-main mb-4">Your bag is empty</h2>
        <p className="text-zg-text-muted mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop">
          <Button className="px-10">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-hero text-zg-text-main mb-12 text-center">Your Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, idx) => (
              <motion.div
                key={`${item._id}-${item.size}-${item.color}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center bg-white rounded-2xl p-4 shadow-sm border border-zg-border/40"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-zg-nude flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-grow px-6">
                  <h3 className="font-bold text-zg-text-main mb-1">{item.name}</h3>
                  {item.type !== 'digital' && (
                    <p className="text-xs text-zg-text-muted mb-2">
                      {item.size && `Size: ${item.size}`} {item.color && ` | Color: ${item.color}`}
                    </p>
                  )}
                  {item.type === 'digital' && (
                    <p className="text-xs text-zg-gold mb-2 uppercase tracking-wide">Digital Product</p>
                  )}
                  <p className="text-zg-gold font-bold">Rs. {item.price}</p>
                </div>

                {item.type !== 'digital' && (
                  <div className="flex items-center border border-zg-border rounded-lg mr-6">
                    <button
                      onClick={() => updateQuantity(item._id, item.size, item.color, item.quantity - 1)}
                      className="p-2 hover:text-zg-gold"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.size, item.color, item.quantity + 1)}
                      className="p-2 hover:text-zg-gold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <button
                  onClick={() => removeFromCart(item._id, item.size, item.color)}
                  className="text-zg-text-muted hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border border-zg-border/40 h-fit sticky top-24">
            <h3 className="text-xl font-bold text-zg-text-main mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between text-zg-text-secondary">
                <span>Subtotal</span>
                <span>Rs. {cartTotal}</span>
              </div>
              <div className="flex justify-between text-zg-text-secondary">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <div className="border-t border-zg-border pt-4 mb-6 flex justify-between font-bold text-lg text-zg-text-main">
              <span>Total</span>
              <span>Rs. {cartTotal}</span>
            </div>
            <Button onClick={() => navigate('/checkout')} className="w-full py-4 text-xs tracking-widest uppercase font-bold">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};