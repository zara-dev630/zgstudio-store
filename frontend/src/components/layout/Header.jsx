import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu } from 'lucide-react';
import { cn } from '../ui/Button';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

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
          {/* ZGStudio Logo Icon */}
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
          <button className="hidden md:block hover:text-zg-gold transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/wishlist" className="hover:text-zg-gold transition-colors">
            <Heart className="w-5 h-5" />
          </Link>
          <Link to="/cart" className="hover:text-zg-gold transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 bg-zg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </Link>
          <button className="md:hidden hover:text-zg-gold transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
