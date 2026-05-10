import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Navbar({ openModal }) {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -100',
        onUpdate: (self) => {
          setScrolled(self.scroll() > 100);
        }
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out px-8 py-3 rounded-[3rem] ${
        scrolled
          ? 'bg-background/60 backdrop-blur-xl border border-primary/10 shadow-lg text-primary w-[90%] md:w-[60%]'
          : 'bg-transparent text-background w-[95%] md:w-[80%]'
      } flex items-center justify-between`}
    >
      <div className="font-title font-bold text-xl tracking-tight">AlhorExpress</div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        {['Fonctionnalités', 'Manifeste', 'Protocole'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:-translate-y-[1px] transition-transform duration-300">
            {item}
          </a>
        ))}
      </div>

      <button onClick={openModal} className="overflow-hidden relative group px-6 py-2 rounded-full border border-current text-sm font-medium transition-transform duration-300 hover:scale-[1.03] active:scale-95" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
        <span className="relative z-10 transition-colors duration-300 group-hover:text-background">Demander un Devis</span>
        <span className="absolute inset-0 bg-accent -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
      </button>
    </nav>
  );
}
