import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import anime from 'animejs';
import { Button } from '../components/ui/Button';
import { outfitUrls, fallbackImage, fashionUrls, founderPhotoUrl } from '../data/products';
const allOutfits = [
  { id: 1, occasion: "Campus", title: "Wednesday Campus Look", text: "Three lectures, zero style compromises.", img: "/images/founder.jpg" },
  { id: 2, occasion: "Casual", title: "Coffee Run", text: "Effortless styling for quick outings.", img: outfitUrls[1] },
  { id: 3, occasion: "Formal", title: "Dinner Event", text: "This combination makes any evening feel special.", img: outfitUrls[2] },
  { id: 4, occasion: "Celebration", title: "Festive Morning", text: "Comfort is always the priority.", img: "https://images.pexels.com/photos/7691069/pexels-photo-7691069.jpeg?auto=compress&w=600" },
  { id: 5, occasion: "Travel", title: "Airport Fit", text: "No wrinkles after a 6 hour flight.", img: outfitUrls[4] },
  { id: 6, occasion: "Casual", title: "Weekend Errands", text: "Breathable, light, and put-together.", img: outfitUrls[5] }
];

export function StyledByMe() {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const filteredOutfits = allOutfits.filter(o => 
    activeFilter === 'All' ? true : o.occasion === activeFilter
  );

  const uniqueOutfits = filteredOutfits.filter(
    (outfit, index, self) =>
      index === self.findIndex((o) => o.id === outfit.id)
  );

  const onError = (e) => {
    e.target.onerror = null;
    e.target.src = "/images/founder.jpg";
  };

  useEffect(() => {
    anime({
      targets: '.outfit-card',
      translateY: [40, 0],
      opacity: [0, 1],
      delay: anime.stagger(150),
      easing: 'easeOutQuart',
      duration: 800
    });
  }, [activeFilter]);

  return (
    <div className="w-full bg-zg-bg">
      {/* SECTION 1 - HERO */}
      <section className="relative h-[80vh] w-full flex items-end pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-zg-nude">
          <img 
            src="/images/founder.jpg" 
            alt="Founder styled look" 
            className="w-full h-full object-cover opacity-80 mix-blend-multiply object-[top_center]"
            onError={onError}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
        </div>
        <div className="container mx-auto max-w-6xl relative z-10 text-white">
          <a href="https://www.instagram.com/zaradigitalstudio?igsh=MTZlNnYxcWlkbDcwZg==" target="_blank" rel="noreferrer" className="inline-block px-4 py-1.5 bg-zg-gold text-[10px] uppercase tracking-widest rounded-sm mb-8 font-bold hover:bg-white hover:text-zg-gold transition-all btn-transition">
            @zgstudio.official
          </a>
          <h1 className="text-6xl md:text-8xl font-hero font-light mb-8 leading-[0.9]">
            Real outfits.<br/>Real stories.<br/>Real style.
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/80 max-w-2xl leading-relaxed font-body italic">
            "Every look you see here is something I actually wore. The products I feature are ones I believe in and use every single day."
          </p>
        </div>
      </section>

      {/* SECTION 2 - OCCASION FILTER */}
      <section className="py-10 border-b border-zg-border sticky top-[72px] z-40 bg-zg-bg/90 backdrop-blur-xl">
        <div className="container mx-auto px-6 flex justify-center space-x-3 overflow-x-auto no-scrollbar">
          {['All', 'Campus', 'Casual', 'Formal', 'Celebration', 'Travel'].map((pill) => (
            <button 
              key={pill} 
              onClick={() => setActiveFilter(pill)}
              className={`whitespace-nowrap px-8 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all ${
                activeFilter === pill ? 'bg-zg-gold text-white shadow-lg' : 'bg-transparent text-zg-text-secondary hover:bg-zg-accent border border-zg-border'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3 - OUTFIT MASONRY GRID */}
      <section className="py-24 px-6 container mx-auto max-w-7xl">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
          {uniqueOutfits.map((outfit) => (
            <div key={outfit.id} onClick={() => navigate('/shop')} className="outfit-card break-inside-avoid bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl">
              <div className="relative aspect-[3/4] overflow-hidden bg-zg-nude">
                <img 
                  src={outfit.img} 
                  alt={outfit.title} 
                  className="card-img-cover transition-transform duration-1000 group-hover:scale-110 object-cover object-[top_center]" 
                  onError={onError}
                />
                <div className="absolute inset-0 bg-zg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                   <div className="bg-white/90 backdrop-blur text-zg-dark px-6 py-3 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     Shop This Look
                   </div>
                </div>
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-4 left-8 bg-zg-gold text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-lg">
                  {outfit.occasion}
                </div>
                <h2 className="text-2xl font-hero mb-3 text-zg-dark pt-2">{outfit.title}</h2>
                <p className="text-zg-text-secondary text-sm italic font-accent leading-relaxed">{outfit.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 - FOUNDER'S PICKS */}
      <section className="py-32 bg-zg-accent/30 px-6">
        <div className="container mx-auto max-w-7xl text-center">
          <h2 className="text-5xl font-hero text-zg-dark mb-4">Things I use every week.</h2>
          <p className="font-accent italic text-zg-text-secondary text-xl mb-20 max-w-lg mx-auto">Hand-picked fashion and accessory essentials from my own routine.</p>
          
          <div className="flex overflow-x-auto space-x-8 pb-10 no-scrollbar snap-x px-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="min-w-[320px] bg-white p-6 rounded-2xl shadow-xl text-left snap-start relative group transition-all duration-500 hover:-translate-y-2">
                <div className="absolute top-8 left-8 z-10 bg-zg-dark text-zg-gold text-[9px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full flex items-center shadow-lg border border-zg-gold/30">
                  <span className="mr-1.5 text-zg-gold">★</span> FOUNDER PICK
                </div>
                <div className="product-card-img-container rounded-xl overflow-hidden mb-6 bg-zg-nude relative">
                  <img 
                    src={fashionUrls[i]} 
                    alt={`Founder pick ${i}`} 
                    className="card-img-cover transition-transform duration-1000 group-hover:scale-110 object-cover object-[top_center]" 
                    onError={onError}
                  />
                  <div className="absolute inset-0 bg-zg-dark/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-2xl font-hero text-zg-text-main mb-1">Signature Pick {i+1}</h3>
                <p className="text-zg-gold font-bold text-lg">PKR 2,850</p>
                <button className="mt-4 w-full py-3 bg-zg-bg rounded-lg text-[10px] font-bold uppercase tracking-widest text-zg-text-main hover:bg-zg-gold hover:text-white transition-all">Add to Bag</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
