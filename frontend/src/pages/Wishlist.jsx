import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import api from '../lib/api';
import { toast } from 'react-toastify';
import { Button } from '../components/ui/Button';
import { fallbackImage } from '../data/products';

export const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await api.get('/wishlist/my-wishlist');
        setItems(data);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const handleRemove = async (productId) => {
    try {
      await api.delete(`/wishlist/remove/${productId}`);
      setItems((prev) => prev.filter((item) => item._id !== productId));
      toast.info('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  if (loading) {
    return (
      <div className="pt-32 flex justify-center">
        <div className="animate-spin h-10 w-10 border-t-2 border-zg-gold rounded-full"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <Heart className="w-16 h-16 text-zg-text-muted mb-6" />
        <h2 className="text-3xl font-hero text-zg-text-main mb-4">Your wishlist is empty</h2>
        <p className="text-zg-text-muted mb-8">Save items you love for later.</p>
        <Link to="/shop">
          <Button className="px-10">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-hero text-zg-text-main mb-12 text-center">My Wishlist</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 max-w-6xl mx-auto">
          {items.map((product) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              <Link to={`/product/${product._id}`} className="block">
                <div className="aspect-[3/4] bg-zg-nude overflow-hidden rounded-lg relative mb-4">
                  <img
                    src={product.images?.[0] || fallbackImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemove(product._id);
                    }}
                    className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-red-500 hover:bg-white shadow-sm transition-all"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>
                <h3 className="text-lg text-zg-text-main mb-1">{product.name}</h3>
                <p className="text-zg-gold font-bold">Rs. {product.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};