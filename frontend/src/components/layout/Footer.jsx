import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function Footer() {
  return (
    <footer className="bg-zg-dark text-zg-bg pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 select-none">
              <div className="w-8 h-8 bg-zg-gold rounded-full flex items-center justify-center text-white text-sm font-semibold">
                ZG
              </div>
              <h3 className="text-2xl font-hero font-semibold tracking-wide text-white">ZGStudio</h3>
            </div>
            <p className="text-zg-text-muted text-sm max-w-xs">
              Dressed with intention. Styled with love.
              Fashion, accessories, and digital products crafted for everyday style.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Shop</h4>
            <ul className="space-y-2 text-sm text-zg-text-muted">
              <li><Link to="/shop" className="hover:text-zg-gold transition-colors">Fashion Apparel</Link></li>
              <li><Link to="/shop" className="hover:text-zg-gold transition-colors">Jewelry</Link></li>
              <li><Link to="/shop" className="hover:text-zg-gold transition-colors">Bags</Link></li>
              <li><Link to="/shop" className="hover:text-zg-gold transition-colors">Digital Products</Link></li>
              <li><Link to="/shop" className="hover:text-zg-gold transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Support</h4>
            <ul className="space-y-2 text-sm text-zg-text-muted">
              <li><Link to="#" className="hover:text-zg-gold transition-colors">Size Guide</Link></li>
              <li><Link to="#" className="hover:text-zg-gold transition-colors">Track Order</Link></li>
              <li><Link to="#" className="hover:text-zg-gold transition-colors">Exchange Policy</Link></li>
              <li><Link to="/contact" className="hover:text-zg-gold transition-colors">Contact</Link></li>
              <li><Link to="#" className="hover:text-zg-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Connect</h4>
            <ul className="space-y-2 text-sm text-zg-text-muted">
              <li><a href="https://wa.me/923074872718" target="_blank" rel="noreferrer" className="hover:text-zg-gold transition-colors">WhatsApp Support</a></li>
              <li><a href="mailto:zaraghaffar955@gmail.com" className="hover:text-zg-gold transition-colors">zaraghaffar955@gmail.com</a></li>
              <li>
                <a href="https://www.instagram.com/zgstudio.official?igsh=azJnOWhleDhzY3M1" target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-zg-gold transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  <span>@zgstudio.official</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/zaradigitalstudio?igsh=MTZlNnYxcWlkbDcwZg==" target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-zg-gold transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  <span>@zaradigitalstudio</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zg-text-muted">
          <p>© 2026 ZGStudio.official — All rights reserved</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">WhatsApp Support</Link>
            <span>Made in Pakistan 🇵🇰</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
