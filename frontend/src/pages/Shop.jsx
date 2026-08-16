import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import anime from 'animejs';
import { Heart, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { toast } from 'react-toastify';
import { fashionUrls, fallbackImage } from '../data/products';
import api from '../lib/api';

const wishAnimStyle = `
  @keyframes wishPulseAnim {
    0% { transform: scale(0.4); opacity: 0; }
    45% { transform: scale(1.2); opacity: 1; }
    100% { transform: scale(0.9); opacity: 0; }
  }
  .wish-anim-icon {
    animation: wishPulseAnim 0.8s ease-out forwards;
  }
`;

export function Shop() {
  const gridRef = useRef(null);
  const [wishAnimId, setWishAnimId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/products';
        const params = new URLSearchParams();
        if (activeFilter !== 'All') {
          if (activeFilter === 'New Arrivals') params.append('isNew', 'true');
          else if (activeFilter === 'Best Sellers') params.append('isBestSeller', 'true');
          else {
            const catMap = {
              'Fashion Apparel': 'fashion-apparel',
              'Accessories': 'accessories',
              'Jewelry': 'jewelry',
              'Bags': 'bags',
              'Digital Products': 'digital-products',
              'Bundles': 'bundles'
            };
            params.append('category', catMap[activeFilter] || activeFilter.toLowerCase());
          }
        }
        const { data } = await api.get(`${url}?${params.toString()}`);
        
        let unique = data.filter((product, index, self) =>
          index === self.findIndex((p) => (p._id || p.id) === (product._id || product.id))
        );

        if (searchQuery) {
          unique = unique.filter((p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        setProducts(unique);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeFilter, searchQuery]);

  const onError = (e) => {
    e.target.onerror = null;
    e.target.src = fallbackImage;
  };

  useEffect(() => {
    if (!loading) {
      anime({
        targets: '.product-card',
        translateY: [20, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        easing: 'easeOutQuad',
        duration: 600
      });
    }
  }, [loading, activeFilter]);

  const handleWishlistClick = async (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await api.post(`/wishlist/add/${product._id || product.id}`);
      const id = product._id || product.id;
      setWishAnimId(id);
      setTimeout(() => setWishAnimId((cur) => (cur === id ? null : cur)), 850);
      toast.success('Added to your wishlist!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add. Are you logged in?');
    }
  };

  return (
    <div className="pt-[72px] min-h-screen bg-zg-bg">
      <style dangerouslySetInnerHTML={{ __html: wishAnimStyle }} />

      {/* SECTION 1 - PAGE HEADER */}
      <section className="h-[220px] w-full bg-gradient-to-r from-zg-accent to-zg-bg flex flex-col items-center justify-center relative overflow-hidden">
        <div className="text-center relative z-10">
          <h1 className="text-5xl font-hero text-zg-dark mb-4">
            {searchQuery ? `Results for "${searchQuery}"` : 'Shop ZGStudio'}
          </h1>
          <div className="flex items-center justify-center space-x-3 text-[11px] font-bold uppercase tracking-widest text-zg-text-muted">
            <Link to="/" className="hover:text-zg-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-zg-text-main">Collection</span>
          </div>
        </div>
      </section>

      {/* SECTION 2 - FILTER BAR */}
      <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-zg-border shadow-sm">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex space-x-2 overflow-x-auto no-scrollbar py-2">
            {['All', 'Fashion Apparel', 'Accessories', 'Jewelry', 'Bags', 'Digital Products', 'Bundles', 'New Arrivals'].map((pill) => (
              <button 
                key={pill} 
                onClick={() => setActiveFilter(pill)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all ${
                  activeFilter === pill ? 'bg-zg-gold text-white shadow-md' : 'bg-zg-bg text-zg-text-secondary hover:bg-zg-accent'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center space-x-6 text-xs font-bold uppercase tracking-widest">
            <div className="flex items-center space-x-2">
              <span className="text-zg-text-muted">Sort:</span>
              <button className="flex items-center text-zg-text-main hover:text-zg-gold transition-colors">Featured <ChevronDown className="w-3.5 h-3.5 ml-1" /></button>
            </div>
            <span className="text-zg-text-muted border-l border-zg-border pl-6">{products.length} Pieces</span>
          </div>
        </div>
      </div>

      {/* SECTION 3 - PRODUCT GRID */}
      <section className="container mx-auto px-6 py-16">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zg-gold"></div>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-10 lg:gap-y-20">
            {products.map((product, idx) => (
            <React.Fragment key={product._id || product.id}>
              <Link to={`/product/${product._id || product.id}`} className="product-card group cursor-pointer block">
                <div className="product-card-img-container aspect-[3/4] bg-zg-nude overflow-hidden rounded-lg relative mb-6">
                  <img 
                    src={product.images?.[0] || product.image || fallbackImage} 
                    alt={product.name} 
                    loading="lazy"
                    className="card-img-cover transition-transform duration-700 group-hover:scale-110" 
                    onError={onError}
                  />
                  <button 
                    onClick={(e) => handleWishlistClick(e, product)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-zg-text-secondary hover:text-red-400 hover:bg-white shadow-sm transition-all transform hover:scale-110"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  {(product._id || product.id) === wishAnimId && (
                    <div className="absolute top-3 right-3 pointer-events-none">
                      <Heart className="wish-anim-icon w-8 h-8 text-red-500 fill-current" />
                    </div>
                  )}
                  {product.badge && (
                    <span className={`absolute top-4 left-4 text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded shadow-sm ${
                      product.badge === 'NEW' ? 'bg-zg-gold text-white' : 'bg-zg-accent text-zg-dark'
                    }`}>
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <Button className="w-full py-4 text-[10px] tracking-widest uppercase font-bold shadow-xl btn-transition">Add to Bag</Button>
                  </div>
                </div>
                
                {product.colors && product.colors.length > 0 && (
                  <div className="flex space-x-2 mb-3">
                    {product.colors.map(color => (
                      <div key={color} className="w-4 h-4 rounded-full border border-zg-border cursor-pointer hover:scale-110 transition-transform" style={{ backgroundColor: color }}></div>
                    ))}
                  </div>
                )}
                
                <h3 className="text-xl md:text-2xl text-zg-text-main mb-1">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-zg-gold font-bold text-lg">PKR {product.price}</p>
                  <p className="text-[10px] font-bold tracking-widest text-zg-text-muted uppercase">★★★★☆</p>
                </div>
              </Link>

              {idx === 7 && activeFilter === 'All' && (
                <div className="col-span-2 md:col-span-4 bg-zg-dark rounded-2xl p-10 lg:p-16 my-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-zg-gold/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
                  <div className="flex space-x-6 mb-8 md:mb-0 relative z-10">
                    <div className="w-28 h-36 bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-zg-gold/50 transition-colors">
                      <img 
                        src={fashionUrls[0]} 
                        alt="fashion" 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
                        onError={onError}
                      />
                    </div>
                    <div className="w-28 h-36 bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-zg-gold/50 transition-colors">
                      <img 
                        src={fashionUrls[1]} 
                        alt="fashion-alt" 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
                        onError={onError}
                      />
                    </div>
                    <div className="w-28 h-36 bg-zg-gold/5 rounded-lg flex items-center justify-center text-zg-gold text-4xl font-light border border-zg-gold/20">
                      +
                    </div>
                  </div>
                  <div className="text-center md:text-right relative z-10">
                    <h3 className="text-4xl lg:text-5xl font-hero text-white mb-4">The Complete Set</h3>
                    <p className="text-zg-text-muted mb-8 text-sm lg:text-lg max-w-sm ml-auto font-light leading-relaxed">Save 15% when you build a complete look with matching outfits and accessories.</p>
                    <Link to="/build-your-look">
                      <Button className="btn-transition tracking-widest px-10">Customize Bundle</Button>
                    </Link>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        )}
      </section>
    </div>
  );
}