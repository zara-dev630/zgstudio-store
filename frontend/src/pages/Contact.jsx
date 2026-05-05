import React, { useEffect } from 'react';
import anime from 'animejs';

export function Contact() {
  useEffect(() => {
    anime({
      targets: '.contact-item',
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(150),
      easing: 'easeOutQuad',
      duration: 600
    });
  }, []);

  return (
    <div className="pt-[100px] pb-24 min-h-screen bg-zg-bg flex flex-col items-center">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <h1 className="text-5xl font-hero text-zg-dark mb-6 contact-item">Get in touch.</h1>
        <p className="text-zg-text-secondary mb-12 contact-item">Have questions about sizing, orders, or styling? We're here to help.</p>

        <div className="bg-white p-8 rounded-xl shadow-sm text-left space-y-8 contact-item">
          
          <div>
            <h3 className="font-semibold text-zg-dark mb-2 text-lg">WhatsApp</h3>
            <p className="text-zg-text-muted mb-2 text-sm">Fastest way to reach us for order inquiries.</p>
            <a href="https://wa.me/923074872718" target="_blank" rel="noreferrer" className="text-zg-gold hover:text-zg-gold-dark font-medium">
              0307 487 2718
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-zg-dark mb-2 text-lg">Email</h3>
            <p className="text-zg-text-muted mb-2 text-sm">For partnerships and general questions.</p>
            <a href="mailto:zaraghaffar955@gmail.com" className="text-zg-gold hover:text-zg-gold-dark font-medium">
              zaraghaffar955@gmail.com
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-zg-dark mb-2 text-lg">Instagram</h3>
            <div className="space-y-3">
              <a href="https://www.instagram.com/zgstudio.official?igsh=azJnOWhleDhzY3M1" target="_blank" rel="noreferrer" className="block text-zg-gold hover:text-zg-gold-dark font-medium">
                @zgstudio.official (Brand)
              </a>
              <a href="https://www.instagram.com/zaradigitalstudio?igsh=MTZlNnYxcWlkbDcwZg==" target="_blank" rel="noreferrer" className="block text-zg-gold hover:text-zg-gold-dark font-medium">
                @zaradigitalstudio (Founder)
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
