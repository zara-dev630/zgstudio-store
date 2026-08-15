import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import anime from 'animejs';
import { fallbackImage, fashionUrls, accessoryUrls } from '../data/products';
const abayaThumbs = fashionUrls.slice(0, 5);
const hijabThumbs = accessoryUrls.slice(0, 4);
const accessoryThumbs = accessoryUrls.slice(0, 3);

const trendingUrls = [
  fashionUrls[0],
  accessoryUrls[2],
  fashionUrls[3]
];

const categoryData = {
  Outfit: abayaThumbs.map((url, i) => ({ id: `a${i}`, name: `Signature Outfit ${i+1}`, price: 2850, category: 'outfit', img: url })),
  Accessory: hijabThumbs.map((url, i) => ({ id: `h${i}`, name: `Styled Accessory ${i+1}`, price: 850, category: 'accessory', img: url })),
  Extras: accessoryThumbs.map((url, i) => ({ id: `acc${i}`, name: `Finishing Touch ${i+1}`, price: 450, category: 'extras', img: url }))
};

export function BuildYourLook() {
  const [activeTab, setActiveTab] = useState('Outfit');
  const navigate = useNavigate();
  const [lighting, setLighting] = useState('day');
  const [cartCount, setCartCount] = useState(0);
  const [lastSelectedImg, setLastSelectedImg] = useState(categoryData.Outfit[0].img);

  const [selectedItems, setSelectedItems] = useState([
    { id: 'a0', name: 'Signature Outfit 1', price: 2850, category: 'outfit', img: categoryData.Outfit[0].img },
    { id: 'h0', name: 'Styled Accessory 1', price: 850, category: 'accessory', img: categoryData.Accessory[0].img }
  ]);

  useEffect(() => {
    anime({
      targets: '.panel',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 800,
      easing: 'easeOutExpo',
      delay: anime.stagger(100)
    });
  }, []);

  const handleAddToCart = () => {
    setCartCount(prev => prev + selectedItems.length);
    alert(`Added ${selectedItems.length} items to your cart!`);
  };

  const handleSelectItem = (item) => {
    setLastSelectedImg(item.img);
    setSelectedItems(prev => {
      const filtered = prev.filter(p => p.category !== item.category);
      return [...filtered, item];
    });
  };

  const subtotal = selectedItems.reduce((acc, item) => acc + item.price, 0);
  const discount = selectedItems.length > 1 ? 200 : 0;
  const total = subtotal - discount;

  const canvasBg = lighting === 'day' ? '#FAF7F2' : '#0d0d1a';
  
  return (
    <div className="pt-[72px] min-h-screen flex flex-col bg-zg-bg overflow-x-hidden">
      {/* SECTION 1 - HERO HEADER */}
      <section className="bg-zg-dark text-white py-12 px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block px-2 py-1 bg-zg-gold text-white text-[10px] uppercase font-bold tracking-wider rounded mb-4">
              ZG Style Studio
            </span>
            <h1 className="text-4xl md:text-5xl font-hero mb-2">Build Your Look</h1>
            <p className="text-zg-text-muted">Mix and match outfits, accessories, and finishing touches. See your complete look live.</p>
          </div>
          {cartCount > 0 && (
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
              <span className="text-sm">Cart: {cartCount} items</span>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2 - 3-PANEL BUILDER */}
      <section className="flex-grow flex flex-col md:flex-row container mx-auto px-4 md:px-6 py-8 gap-8">
        
        {/* LEFT PANEL - SELECTION */}
        <div className="panel w-full md:w-[320px] flex-shrink-0 bg-white rounded-xl shadow-sm p-4 md:p-5 overflow-y-auto h-auto md:h-[600px]">
          <div className="flex space-x-4 border-b border-zg-border mb-6 overflow-x-auto no-scrollbar scroll-touch">
            {['Outfit', 'Accessory', 'Extras'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-semibold tracking-wide transition-colors border-b-2 min-h-[48px] whitespace-nowrap px-4 ${activeTab === tab ? 'border-zg-gold text-zg-gold' : 'border-transparent text-zg-text-muted'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {categoryData[activeTab].map(item => {
              const isSelected = selectedItems.some(si => si.id === item.id);
              return (
                <div 
                  key={item.id} 
                  className={`cursor-pointer group relative rounded-lg overflow-hidden border-2 transition-all min-h-[80px] ${isSelected ? 'border-zg-gold scale-[0.98]' : 'border-transparent hover:border-zg-gold/30'}`}
                  onClick={() => handleSelectItem(item)}
                >
                  <div className="aspect-[3/4] bg-zg-bg">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover object-[top_center] transition-transform duration-500 group-hover:scale-110" 
                      onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                    />
                  </div>
                  {isSelected && (
                    <div className="absolute inset-0 bg-zg-gold/10 flex items-center justify-center">
                      <div className="bg-zg-gold text-white text-[10px] font-bold px-2 py-1 rounded">SELECTED</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER PANEL - PREVIEW */}
        <div className="panel flex-grow rounded-2xl relative overflow-hidden h-[400px] md:h-[600px] flex items-center justify-center border border-zg-border transition-all duration-700 shadow-inner" style={{ backgroundColor: canvasBg }}>
          <div className="absolute top-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-10 flex space-x-3">
            <button 
              onClick={() => setLighting('day')}
              className={`px-6 py-3 md:px-4 md:py-2 text-xs font-bold rounded-full shadow-sm transition-all border min-h-[48px] ${
                lighting === 'day' 
                  ? 'bg-zg-gold text-white border-transparent scale-105' 
                  : 'bg-white/80 backdrop-blur text-zg-text-secondary border-gray-100 hover:bg-white'
              }`}
            >Day ☀</button>
            <button 
              onClick={() => setLighting('evening')}
              className={`px-6 py-3 md:px-4 md:py-2 text-xs font-bold rounded-full shadow-sm transition-all border min-h-[48px] ${
                lighting === 'evening' 
                  ? 'bg-zg-dark text-white border-transparent scale-105' 
                  : 'bg-white/80 backdrop-blur text-zg-text-secondary border-gray-100 hover:bg-white'
              }`}
            >Evening 🌙</button>
          </div>

          <div className="relative w-full h-full flex items-center justify-center p-4 md:p-8">
            <div className="relative w-full max-w-[280px] md:max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              {lastSelectedImg && (
                <>
                  <img 
                    src={lastSelectedImg} 
                    alt="Selected Item Preview" 
                    className="absolute inset-0 w-full h-full object-cover object-[top_center] animate-fade-in transition-all duration-700"
                    style={{
                      filter: lighting === 'day' 
                        ? 'brightness(1.05) saturate(1.05)' 
                        : 'brightness(0.7) saturate(1.15) sepia(0.2) hue-rotate(-10deg)'
                    }}
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                  />
                  <div 
                    className="absolute inset-0 pointer-events-none transition-opacity duration-700"
                    style={{
                      background: lighting === 'evening' 
                        ? 'linear-gradient(to top, rgba(20,10,40,0.45), rgba(80,40,20,0.15))' 
                        : 'transparent',
                      opacity: lighting === 'evening' ? 1 : 0
                    }}
                  />
                </>
              )}
              
              {!lastSelectedImg && (
                <div className="absolute inset-0 flex items-center justify-center text-zg-text-muted font-hero text-2xl italic">
                  Select an item to preview
                </div>
              )}
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 text-white text-[10px] tracking-[0.2em] uppercase font-bold">
              Studio Preview
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - SUMMARY */}
        <div className="panel w-full md:w-[300px] flex-shrink-0 bg-white rounded-xl shadow-sm p-6 md:p-8 h-auto md:h-[600px] flex flex-col">
          <h3 className="font-hero text-2xl text-zg-dark mb-6 border-b border-zg-border pb-4">Your Look</h3>
          
          <div className="flex-grow space-y-5 overflow-y-auto pr-2 no-scrollbar mb-6">
            {selectedItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 animate-fade-in cursor-pointer" onClick={() => setLastSelectedImg(item.img)}>
                <div className="w-14 h-14 rounded-lg flex-shrink-0 overflow-hidden bg-zg-bg border border-zg-border">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover object-[top_center]" 
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                  />
                </div>
                <div className="flex-grow">
                  <p className="text-xs font-bold text-zg-dark uppercase tracking-wider">{item.name}</p>
                  <p className="text-[10px] text-zg-gold font-semibold">PKR {item.price.toLocaleString()}</p>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItems(prev => prev.filter(i => i.id !== item.id));
                  }}
                  className="text-zg-text-muted hover:text-red-400 transition-colors p-2 min-h-[44px] flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            ))}
            {selectedItems.length === 0 && (
              <p className="text-sm text-zg-text-muted italic text-center py-10">Start by picking an item from the left panel.</p>
            )}
          </div>
          
          <div className="mt-auto pt-6 border-t-2 border-zg-bg">
            <div className="flex justify-between text-sm mb-2 text-zg-text-secondary">
              <span>Subtotal</span>
              <span className="font-semibold text-zg-dark">PKR {subtotal.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm mb-4 text-zg-gold font-bold">
                <span>Bundle discount</span>
                <span>-PKR {discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between font-hero text-3xl text-zg-dark mb-8">
              <span>Total</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>
            
            <Button onClick={handleAddToCart} className="w-full mb-3 text-[10px] py-5 md:py-4 tracking-widest uppercase font-bold min-h-[48px]" disabled={selectedItems.length === 0}>
              Add All To Cart
            </Button>
            <button className="w-full text-[10px] py-3 tracking-widest uppercase font-bold text-zg-text-muted hover:text-zg-gold transition-all min-h-[48px]">
              ♡ Save To Wishlist
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3 - TRENDING LOOKS */}
      <section className="bg-zg-accent py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-hero text-zg-dark mb-4">Looks we love</h2>
            <p className="text-zg-text-secondary max-w-xl mx-auto">Hand-picked combinations from our style community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[0, 1, 2].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm text-center trending-card group cursor-pointer" onClick={() => navigate('/shop')}>
                <div className="trending-card-img-container rounded-xl mb-6 overflow-hidden bg-zg-bg relative">
                  <img 
                    src={trendingUrls[i]} 
                    alt={`Trending look ${i+1}`} 
                    className="w-full h-full object-cover object-[top_center] transition-transform duration-700 group-hover:scale-110" 
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                  />
                  <div className="absolute inset-0 bg-zg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" className="scale-90 text-[10px] py-3 min-h-[48px] px-8">View Look</Button>
                  </div>
                </div>
                <h3 className="text-2xl mb-1 text-zg-dark">Campus Minimalist {i+1}</h3>
                <p className="text-[10px] tracking-widest text-zg-gold font-bold uppercase mb-4">3 Items · PKR 3,500</p>
                <button onClick={(e) => { e.stopPropagation(); navigate('/shop'); }} className="text-[10px] font-bold tracking-widest uppercase text-zg-text-muted hover:text-zg-gold transition-colors min-h-[44px] w-full">Recreate This Look</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: scale(1.05); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        @media (max-width: 768px) {
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        }
      `}} />
    </div>
  );
}
