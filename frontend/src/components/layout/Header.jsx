import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, User, X } from 'lucide-react';
import { cn } from '../ui/Button';
import { useCart } from '../../context/CartContext';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const isLoggedIn = !!localStorage.getItem('token');
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 h-16 md:h-[72px] bg-zg-bg/95 backdrop-blur-md flex items-center",
      scrolled ? "border-b border-zg-border" : "border-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-hero font-semibold tracking-wide">
          <div className="w-8 h-8 bg-zg-gold rounded-full flex items-center justify-center text-white text-sm">
            ZG
          </div>
          <span>ZGStudio</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/shop" className="hover:text-zg-gold transition-colors">Shop</Link>
          <Link to="/styled-by-me" className="hover:text-zg-gold transition-colors">Styled by Me</Link>
          <Link to="/build-your-look" className="hover:text-zg-gold transition-colors">Build Your Look</Link>
          <Link to="/about" className="hover:text-zg-gold transition-colors">About</Link>
        </nav>

        <div className="flex items-center space-x-6">
          <button onClick={() => setSearchOpen(true)} className="hidden md:block hover:text-zg-gold transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link to={isLoggedIn ? "/dashboard" : "/login"} className="hover:text-zg-gold transition-colors">
            <User className="w-5 h-5" />
          </Link>
          <Link to="/wishlist" className="hover:text-zg-gold transition-colors">
            <Heart className="w-5 h-5" />
          </Link>
          <Link to="/cart" className="hover:text-zg-gold transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-zg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setMobileMenuOpen(true)} className="md:hidden hover:text-zg-gold transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-start justify-center pt-24" onClick={() => setSearchOpen(false)}>
          <form
            onSubmit={handleSearchSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-4 w-full max-w-lg mx-4 flex items-center shadow-2xl"
          >
            <Search className="w-5 h-5 text-zg-text-muted mr-3" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-grow outline-none text-lg"
            />
            <button type="button" onClick={() => setSearchOpen(false)} className="text-zg-text-muted hover:text-zg-gold">
              <X className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}

      {mobileMenuOpen &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#ffffff',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              padding: '24px',
            }}
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-2xl font-hero text-zg-text-main">ZGStudio</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-7 h-7 text-zg-text-main" />
              </button>
            </div>
            <nav className="flex flex-col space-y-7 text-lg font-medium text-zg-text-main">
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/styled-by-me" onClick={() => setMobileMenuOpen(false)}>Styled by Me</Link>
              <Link to="/build-your-look" onClick={() => setMobileMenuOpen(false)}>Build Your Look</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <hr className="border-zg-border" />
              <Link to={isLoggedIn ? "/dashboard" : "/login"} onClick={() => setMobileMenuOpen(false)}>
                {isLoggedIn ? 'My Account' : 'Login / Register'}
              </Link>
              <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
              <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>Cart</Link>
            </nav>
          </div>,
          document.body
        )}
    </header>
  );
}