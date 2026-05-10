import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Background parallax
      gsap.fromTo('.philosophy-bg', 
        { y: -100 },
        { 
          y: 100, 
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // Text reveal
      gsap.from('.reveal-line', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="manifeste" ref={sectionRef} className="relative w-full py-32 md:py-48 bg-dark overflow-hidden flex items-center justify-center">
      {/* Texture Background */}
      <div className="absolute inset-0 w-full h-full opacity-10 blur-sm pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1627885750868-b7d6b88ebd78?q=80&w=2070&auto=format&fit=crop" 
          alt="Organic Moss Texture" 
          className="philosophy-bg w-full h-[150%] object-cover object-top"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-8 w-full text-center">
        <p className="reveal-line font-title font-medium text-background/60 text-xl md:text-2xl mb-8 max-w-2xl mx-auto tracking-wide">
          La plupart des services de livraison se concentrent sur : le transit pur.
        </p>
        
        <h2 className="reveal-line flex flex-col md:inline-block font-dramatic italic text-6xl md:text-[7rem] leading-[1.1] text-background mt-4">
          Nous nous concentrons sur : <br className="hidden md:block"/>
          <span className="text-accent underline decoration-1 underline-offset-[16px]">la tranquillité d'esprit.</span>
        </h2>
      </div>
    </section>
  );
}
