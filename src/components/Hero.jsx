import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroImage from '../../liveur2.png';

export default function Hero({ openModal }) {
  const heroRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
      gsap.from('.hero-cta', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.6
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-[100dvh] flex items-end justify-start pb-24 px-8 md:px-16 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Livreur AlhorExpress" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-4xl text-background">
        <h1 className="flex flex-col leading-[1.1]">
          <span className="hero-text font-title font-bold text-4xl md:text-5xl lg:text-6xl text-background/90 tracking-tight">
            AlhorExpress est la
          </span>
          <span className="hero-text font-dramatic italic text-7xl md:text-8xl lg:text-[10rem] text-background mt-[-1%] md:mt-[-2%]">
            Célérité.
          </span>
        </h1>
        
        <p className="hero-text mt-8 max-w-lg text-lg md:text-xl text-background/80 font-outfit">
          Livraison rapide de colis. Analyse immédiate et proposition tarifaire transparente pour toutes vos expéditions.
        </p>

        <button onClick={openModal} className="hero-cta mt-10 overflow-hidden relative group px-8 py-4 bg-accent/10 rounded-[2rem] border border-accent/20 text-accent font-medium text-lg transition-transform duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center backdrop-blur-md" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          <span className="relative z-10 transition-colors duration-300 group-hover:text-background">Obtenir mon devis maintenant</span>
          <span className="absolute inset-0 bg-accent -translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
        </button>
      </div>
    </section>
  );
}
