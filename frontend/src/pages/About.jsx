import React, { useEffect } from 'react';
import anime from 'animejs';
import { Button } from '../components/ui/Button';
import { Leaf, DollarSign, MapPin, Package, RefreshCw, MessageCircle } from 'lucide-react';
import { fallbackImage, fashionUrls } from '../data/products';

export function About() {
  const onError = (e) => {
    e.target.onerror = null;
    e.target.src = fashionUrls[0]; // Good alternative for founder
  };

  useEffect(() => {
    anime({
      targets: '.stagger-item',
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(150),
      easing: 'easeOutQuad',
      duration: 800
    });
  }, []);

  return (
    <div className="pt-[72px] min-h-screen bg-zg-bg">
      {/* SECTION 1 - BRAND STORY HERO */}
      <section className="flex flex-col md:flex-row min-h-[80vh]">
        <div className="md:w-1/2 p-8 md:p-20 flex flex-col justify-center">
          <div className="max-w-lg">
            <span className="inline-block px-3 py-1 bg-zg-gold text-white text-[10px] uppercase tracking-widest font-semibold rounded-sm mb-6 stagger-item">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-hero text-zg-dark mb-8 leading-tight stagger-item">
              Style and creativity, designed to work.
            </h1>
            <div className="text-zg-text-secondary space-y-6 text-lg font-light leading-relaxed stagger-item font-body">
              <p>
                It started with a simple idea: beautiful products shouldn't come with compromise. Whether it's fashion that fits your real life, jewelry that lasts, or digital tools that spark creativity — we wanted to build something better.
              </p>
              <p>
                ZGStudio is where quality meets everyday style. We curate and create pieces across fashion, accessories, jewelry, bags, and digital products — so you can express yourself without settling.
              </p>
              <div className="pt-4 mt-6 border-t border-zg-border text-sm">
                <p className="mb-1 text-zg-dark font-bold uppercase tracking-wider">Contact the Founder:</p>
                <p><a href="mailto:zaraghaffar955@gmail.com" className="hover:text-zg-gold transition-colors">zaraghaffar955@gmail.com</a></p>
                <p><a href="https://www.instagram.com/zgstudio.official?igsh=azJnOWhleDhzY3M1" target="_blank" rel="noreferrer" className="hover:text-zg-gold transition-colors">@zgstudio.official</a></p>
              </div>
            </div>
            <div className="mt-10 stagger-item">
              <Button className="btn-transition px-10">Shop The Collection</Button>
            </div>
          </div>
        </div>
        <div className="md:w-1/2 bg-zg-nude relative min-h-[500px]">
          <img 
            src="/images/founder.jpg" 
            alt="Brand Story" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
            onError={onError}
          />
          <div className="absolute inset-0 shadow-inner pointer-events-none"></div>
        </div>
      </section>

      {/* SECTION 2 - VALUES GRID */}
      <section className="py-32 px-6 bg-zg-bg">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { num: "01", title: "Quality", desc: "Premium materials and craftsmanship that outlast trends and stand up to everyday life." },
              { num: "02", title: "Creativity", desc: "From styled fashion to digital presets, every product is designed to inspire." },
              { num: "03", title: "Community", desc: "Built with our audience. Every product starts with real feedback and real needs." },
              { num: "04", title: "Honesty", desc: "Fair prices, no hidden markups. Just real quality for real people." }
            ].map((value, i) => (
              <div key={i} className="stagger-item group flex flex-col md:flex-row items-start md:items-center gap-8 p-10 rounded-2xl shadow-sm border border-zg-border/30 transition-all duration-500 hover:shadow-xl hover:bg-white" style={{ backgroundColor: '#FAF7F2' }}>
                <span className="text-7xl md:text-8xl font-hero text-zg-gold/10 group-hover:text-zg-gold transition-colors duration-700">
                  {value.num}
                </span>
                <div>
                  <h3 className="text-3xl font-hero text-zg-dark mb-2">{value.title}</h3>
                  <p className="text-zg-text-secondary leading-relaxed font-light">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - BRAND TIMELINE */}
      <section className="py-32 bg-zg-accent/30 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-5xl font-hero text-center text-zg-dark mb-20">Our Journey</h2>
          
          <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-zg-gold/30">
            {[
              { year: "2023", title: "Started as a small Instagram project in Lahore. First 100 followers." },
              { year: "2024", title: "First product launch — sold out in just 72 hours." },
              { year: "2025", title: "Expanded into jewelry, bags, and digital products based on community demand." },
              { year: "2026", title: "Official website launch featuring the full catalog and 3D Studio experience." }
            ].map((item, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zg-gold shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 border-4 border-white transition-transform duration-500 group-hover:scale-125">
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-2xl border border-transparent group-hover:border-zg-gold/30 transition-all duration-500 bg-white shadow-xl">
                  <span className="text-zg-gold font-bold text-3xl block mb-3 font-hero">{item.year}</span>
                  <p className="text-zg-text-secondary font-light leading-relaxed">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - PROMISE STRIP */}
      <section className="py-24 bg-zg-dark px-6 relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 text-center">
            {[
              { icon: <Leaf className="w-8 h-8" />, label: "Premium materials" },
              { icon: <DollarSign className="w-8 h-8" />, label: "Fair prices" },
              { icon: <MapPin className="w-8 h-8" />, label: "Ships across Pakistan" },
              { icon: <Package className="w-8 h-8" />, label: "COD nationwide" },
              { icon: <RefreshCw className="w-8 h-8" />, label: "Easy exchanges" },
              { icon: <MessageCircle className="w-8 h-8" />, label: "WhatsApp support" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-white space-y-5 group cursor-default">
                <div className="text-zg-gold flex items-center justify-center w-20 h-20 rounded-full bg-white/5 transition-all duration-500 group-hover:bg-zg-gold group-hover:text-white group-hover:scale-110">
                  {item.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest leading-snug max-w-[120px]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - FOUNDER PULL QUOTE */}
      <section className="relative py-40 px-6 flex justify-center items-center overflow-hidden" style={{ backgroundColor: '#F5E6E0' }}>
        <div className="absolute text-[300px] text-zg-gold/10 font-hero leading-none -top-10 left-10 select-none">"</div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <p className="text-3xl md:text-5xl font-hero italic text-zg-dark leading-relaxed mb-12">
            "I built ZGStudio because I wanted a brand that felt real — premium quality, honest prices, and products I'd actually use every day. That's the standard we hold ourselves to."
          </p>
          <div className="w-20 h-1 bg-zg-gold mx-auto mb-8"></div>
          <p className="text-zg-text-main uppercase tracking-[0.3em] text-xs font-black">
            Zara Ghaffar — Founder
          </p>
        </div>
      </section>
    </div>
  );
}
