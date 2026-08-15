import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { fallbackImage, fashionUrls, founderPhotoUrl } from '../data/products';

function RotatingShape() {
  const meshRef = useRef();
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[2]} />
      <meshStandardMaterial color="#B8963E" wireframe />
    </mesh>
  );
}

export function Home() {
  const onError = (e) => {
    e.target.onerror = null;
    e.target.src = fallbackImage;
  };

  return (
    <div className="w-full">
      {/* SECTION 1 - HERO */}
      <section className="min-h-screen flex flex-col md:flex-row pt-20 md:pt-0">
        <div className="w-full md:w-[60%] h-[50vh] md:h-screen bg-zg-nude overflow-hidden relative">
          <img 
            src="/images/founder.jpg" 
            alt="ZGStudio premium fashion and lifestyle"
            className="absolute inset-0 w-full h-full transition-transform duration-[2s] hover:scale-105"
            style={{ objectFit: 'cover', objectPosition: 'top center' }}
            onError={onError}
          />
        </div>
        <div className="w-full md:w-[40%] flex items-center p-6 md:p-16 bg-zg-bg">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md pt-[20px] md:pt-[72px] mx-auto text-center md:text-left"
          >
            <p className="text-[11px] font-medium text-zg-gold uppercase tracking-[0.14em] mb-6">
              NEW ARRIVALS — SPRING 2026
            </p>
            <motion.h1 
              className="text-4xl md:text-[72px] leading-[1.1] mb-6 text-zg-dark font-hero font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              Dressed with intention.
              <span className="block text-zg-gold mt-2">Styled with love.</span>
            </motion.h1>
            <p className="text-base md:text-lg text-zg-text-secondary font-light mb-10 max-w-[380px] mx-auto md:mx-0 leading-relaxed">
              Premium fashion, accessories, jewelry, bags & digital products — crafted for everyday style and creativity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/shop">
                <Button className="w-full sm:w-auto btn-transition min-h-[48px]">Shop the Collection</Button>
              </Link>
              <Link to="/build-your-look">
                <Button variant="secondary" className="w-full sm:w-auto btn-transition min-h-[48px]">Build Your Look</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - PROBLEM STRIP */}
      <section className="bg-zg-dark py-20 px-4 md:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-white mb-3 font-light">We designed what you've been looking for.</h2>
            <p className="text-xl font-accent italic text-zg-gold-light">Quality products. Thoughtful design.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { wrong: "Generic fast-fashion pieces", right: "Premium curated collections" },
              { wrong: "Accessories that break in a week", right: "Durable, elegant craftsmanship" },
              { wrong: "Overpriced designer labels", right: "Honest prices, real quality" },
              { wrong: "Nothing ever matches", right: "Complete styled bundles" },
            ].map((item, i) => (
              <div key={i} className="group flex flex-col items-start p-8 bg-white/5 rounded-sm hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-zg-gold/50 cursor-default w-full">
                <div className="w-10 h-10 rounded-full bg-zg-gold/20 flex items-center justify-center mb-6">
                  <CheckCircle2 className="text-zg-gold w-5 h-5" />
                </div>
                <p className="text-zg-text-muted line-through mb-2 text-sm">{item.wrong}</p>
                <p className="text-zg-gold-light font-medium">{item.right}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - FEATURED PRODUCTS */}
      <section className="py-24 px-4 md:px-6 bg-zg-bg">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl text-zg-dark mb-2">This Week's Favourites</h2>
              <p className="text-lg font-accent italic text-zg-text-secondary">Top picks our community is adding to cart right now.</p>
            </div>
            <Link to="/shop" className="text-zg-text-main hover:text-zg-gold transition-colors font-medium text-sm">
              View All →
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="product-card group cursor-pointer w-full">
                <div className="product-card-img-container bg-zg-nude rounded-lg overflow-hidden mb-4 md:mb-6">
                  <img 
                    src={fashionUrls[item]} 
                    alt="Featured Product" 
                    onError={onError}
                  />
                  <div className="absolute inset-0 bg-zg-dark/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" className="scale-90 btn-transition hidden md:flex">Quick View</Button>
                  </div>
                </div>
                <h3 className="text-lg md:text-2xl text-zg-text-main mb-1 truncate">ZGStudio Pick {item+1}</h3>
                <p className="text-zg-gold font-bold mb-4">PKR 2,850</p>
                <div className="flex gap-2">
                  <div className="w-4 h-4 rounded-full border border-zg-border bg-[#D4C3B3] cursor-pointer hover:scale-110 transition-transform"></div>
                  <div className="w-4 h-4 rounded-full border border-zg-border bg-[#1A1A1A] cursor-pointer hover:scale-110 transition-transform"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - WHAT I'M WEARING TODAY */}
      <section className="bg-zg-accent py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <span className="inline-block px-3 py-1 bg-zg-gold text-white text-[10px] uppercase tracking-wider rounded-sm mb-6">
                Styled By Me
              </span>
              <h2 className="text-4xl md:text-5xl text-zg-dark mb-6 leading-tight font-hero">
                What I'm Styling Today
              </h2>
              <p className="text-lg text-zg-text-main font-light leading-relaxed mb-6">
                "This piece has been in my weekly rotation since it arrived. I styled it three different ways and it just works every time. That's how it should feel."
              </p>
              <p className="font-accent italic text-zg-text-secondary mb-10">
                — Founder, ZGStudio.official
              </p>
              <Link to="/styled-by-me">
                <Button className="btn-transition min-h-[48px]">See How I Styled It</Button>
              </Link>
            </div>
            <div className="w-full md:w-1/2">
              <div className="outfit-card-img-container bg-zg-nude/40 rounded-xl overflow-hidden relative shadow-2xl">
                <img 
                  src={founderPhotoUrl} 
                  alt="Founder styled by ZGStudio" 
                  onError={onError}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - 3D FEATURE TEASER */}
      <section className="py-24 px-4 md:px-6 bg-zg-nude relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')]"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="w-full md:w-1/2 h-[300px] md:h-[400px] flex items-center justify-center relative">
              <div className="absolute w-full h-full">
                <Canvas camera={{ position: [0, 0, 5] }}>
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} />
                  <RotatingShape />
                </Canvas>
              </div>
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left">
              <span className="inline-block px-3 py-1 bg-zg-gold text-white text-[10px] uppercase tracking-wider rounded-sm mb-6">
                New Feature
              </span>
              <h2 className="text-4xl md:text-5xl text-zg-dark mb-6 font-hero">
                See it before you buy it.
              </h2>
              <p className="text-lg text-zg-text-main font-light leading-relaxed mb-10">
                Rotate, recolor, and build your complete look in our 3D style studio. A first-of-its-kind experience — and it works on your phone.
              </p>
              <Link to="/build-your-look">
                <Button className="btn-transition min-h-[48px]">Try the Style Studio</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 - NEWSLETTER */}
      <section className="bg-zg-gold py-24 px-4 md:px-6 text-center text-white">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-5xl mb-6 font-hero">Get 10% off your first order.</h2>
          <p className="text-lg text-white/90 font-light mb-10">
            Join the ZGStudio community — new arrivals, styling updates, student offers.
          </p>
          <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-4 rounded-sm text-zg-text-main focus:outline-none min-h-[48px]"
              required
            />
            <button type="submit" className="bg-zg-dark text-white px-8 py-4 rounded-sm font-medium uppercase tracking-wider text-sm hover:bg-black transition-all btn-transition min-h-[48px]">
              Join Now
            </button>
          </form>
          <p className="text-xs text-white/60 mt-6">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}
