import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, ChevronRight, Star, Send, User } from 'lucide-react';
import api from '../lib/api';
import { Button } from '../components/ui/Button';
import { toast } from 'react-toastify';
import { fallbackImage } from '../data/products';
import { useCart } from '../context/CartContext';
export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');
  const [reviews, setReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const productRes = await api.get(`/products/${id}`);
        setProduct({
          ...productRes.data,
          images: productRes.data.images?.length > 0 ? productRes.data.images : [productRes.data.image || fallbackImage]
        });
        if (productRes.data.colors?.length > 0) setSelectedColor(productRes.data.colors[0]);

        // Fetch Reviews
        const reviewsRes = await api.get(`/reviews/product/${id}`);
        setReviews(reviewsRes.data);
      } catch (error) {
        console.error('Error loading product data:', error);
      } finally {
        setLoading(false);
        setReviewLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  const handleAddToCart = () => {
    const size = product.type === 'digital' ? null : selectedSize;
    const color = product.type === 'digital' ? null : selectedColor;
    addToCart(product, 1, size, color);
    toast.success(`${product.name} added to your bag!`);
  };

  const handleToggleWishlist = async () => {
    try {
      if (!isWishlisted) {
        await api.post(`/wishlist/add/${id}`);
        setIsWishlisted(true);
        toast.success('Added to Wishlist');
      } else {
        await api.delete(`/wishlist/remove/${id}`);
        setIsWishlisted(false);
        toast.info('Removed from Wishlist');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed. Are you logged in?');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment) return toast.error('Please add a comment');
    
    try {
      const { data } = await api.post('/reviews', {
        productId: id,
        rating,
        comment
      });
      setReviews([data, ...reviews]);
      setComment('');
      toast.success('Review submitted!');
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error(
          <div className="flex items-center gap-3">
            <span>Please log in to leave a review.</span>
            <button
              onClick={() => navigate('/login')}
              className="font-semibold underline underline-offset-2 hover:text-zg-gold transition-colors"
            >
              Log in
            </button>
          </div>
        );
        return;
      }
      toast.error(error.response?.data?.message || 'Failed to submit review. Please try again.');
    }
  };

  if (loading) return <div className="pt-32 flex justify-center"><div className="animate-spin h-10 w-10 border-t-2 border-zg-gold rounded-full"></div></div>;
  if (!product) return <div className="pt-32 text-center text-zg-text-main">Product not found</div>;

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-zg-text-muted mb-8">
          <Link to="/" className="hover:text-zg-gold transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-zg-gold transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-zg-text-main">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[3/4] bg-zg-nude rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <div key={idx} className="aspect-square bg-zg-nude rounded-lg overflow-hidden border border-zg-border cursor-pointer hover:border-zg-gold transition-colors">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-8">
              {product.badge && (
                <span className="inline-block bg-zg-gold text-white text-[10px] font-bold px-3 py-1 rounded mb-4 tracking-widest uppercase">
                  {product.badge}
                </span>
              )}
              <h1 className="text-4xl md:text-5xl font-hero text-zg-text-main mb-4">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-6">
                <p className="text-3xl font-bold text-zg-gold">Rs. {product.price}</p>
                <div className="flex items-center text-zg-text-muted text-sm border-l border-zg-border pl-4">
                  <div className="flex text-yellow-500 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span>({reviews.length} Reviews)</span>
                </div>
              </div>
              <p className="text-zg-text-secondary leading-relaxed font-light text-lg mb-8">
                {product.description}
              </p>
            </div>

            {/* Selection */}
            <div className="space-y-8 mb-10">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-zg-text-main mb-4">Select Color</h4>
                <div className="flex space-x-3">
                  {product.colors?.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color ? 'border-zg-gold scale-110 shadow-lg' : 'border-transparent'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zg-text-main">Select Size</h4>
                  <button className="text-[10px] uppercase tracking-widest text-zg-text-muted hover:text-zg-gold underline">Size Guide</button>
                </div>
                <div className="flex space-x-3">
                  {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      disabled={!product.sizes?.includes(size)}
                      className={`px-6 py-3 rounded-lg border text-sm font-medium transition-all ${
                        selectedSize === size 
                          ? 'bg-zg-dark text-white border-zg-dark' 
                          : 'border-zg-border text-zg-text-secondary hover:border-zg-gold disabled:opacity-30 disabled:cursor-not-allowed'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <Button onClick={handleAddToCart} className="flex-grow py-5 text-xs tracking-widest uppercase font-bold shadow-2xl">
                <ShoppingBag className="w-4 h-4 mr-2" /> Add to Bag
              </Button>
              <button 
                onClick={handleToggleWishlist}
                className={`w-16 h-16 rounded-xl border border-zg-border flex items-center justify-center transition-all ${isWishlisted ? 'text-red-500 bg-red-50 border-red-200' : 'text-zg-text-secondary hover:text-red-500 hover:border-red-200'}`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-20 pt-20 border-t border-zg-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-hero text-zg-dark mb-12 text-center">Customer Reviews</h2>
            
            {/* Add Review Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl mb-16 border border-zg-border/50">
              <h3 className="text-xl font-bold mb-6 text-zg-text-main">Share your experience</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="flex mb-6 space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => setRating(star)}
                      className={`p-1 transition-transform hover:scale-125 ${star <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
                    >
                      <Star className={`w-6 h-6 ${star <= rating ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-zg-bg border border-zg-border rounded-xl p-4 text-sm focus:outline-none focus:border-zg-gold min-h-[120px] mb-6"
                  placeholder="What did you love about this piece?"
                />
                <Button type="submit" className="px-10 flex items-center">
                  <Send className="w-4 h-4 mr-2" /> Submit Review
                </Button>
              </form>
            </div>

            {/* Reviews List */}
            <div className="space-y-8">
              {reviewLoading ? (
                <div className="text-center py-10 opacity-50">Loading reviews...</div>
              ) : reviews.length === 0 ? (
                <div className="text-center py-16 bg-zg-accent/20 rounded-2xl border border-dashed border-zg-border">
                  <p className="text-zg-text-muted font-light italic">No reviews yet. Be the first to share your thoughts!</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={review._id} 
                    className="bg-white p-8 rounded-2xl shadow-sm border border-zg-border/30 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-zg-accent rounded-full flex items-center justify-center text-zg-gold">
                          <User className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-zg-text-main text-sm">{review.user?.name || 'Anonymous User'}</h4>
                          <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : ''}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-zg-text-muted uppercase tracking-widest">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-zg-text-secondary text-sm leading-relaxed font-light">
                      {review.comment}
                    </p>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
