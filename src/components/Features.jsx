import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Card 1: Mélangeur Diagnostique
const DiagnosticMixer = () => {
  const [items, setItems] = useState([
    { id: 1, label: "Optimisation de l'itinéraire" },
    { id: 2, label: "Suivi en temps réel" },
    { id: 3, label: "Protocole anti-dégâts" }
  ]);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newArray = [...prev];
        const last = newArray.pop();
        newArray.unshift(last);
        return newArray;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full flex items-center justify-center overflow-hidden bg-dark/5 rounded-2xl p-6 border border-primary/10">
      <div ref={containerRef} className="relative w-full max-w-[200px] h-[120px]">
        {items.map((item, index) => {
          const yOffset = index * 15;
          const scale = 1 - index * 0.1;
          const opacity = 1 - index * 0.3;
          return (
            <div
              key={item.id}
              className="absolute top-0 left-0 w-full bg-background border border-primary/20 shadow-md p-4 rounded-xl flex items-center justify-center text-center transition-all duration-700 font-mono text-sm"
              style={{
                transform: `translateY(${yOffset}px) scale(${scale})`,
                opacity: opacity,
                zIndex: 10 - index,
                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-4 left-6">
        <h3 className="font-title font-semibold text-lg text-primary">Livraison Rapide</h3>
        <p className="text-xs text-primary/70 font-mono mt-1">Évaluation des risques: NULLE</p>
      </div>
    </div>
  );
};

// Card 2: Machine à Écrire Télémétrie
const TelemetryTypewriter = () => {
  const fullText = "SUPPORT_ACTIF // Résolution immédiate des requêtes. Accompagnement personnalisé 24/7. Excellence opérationnelle confirmée.";
  const [text, setText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setTimeout(() => { i = 0; }, 5000); // restart later
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full bg-dark/5 rounded-2xl p-6 border border-primary/10 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs font-mono text-accent uppercase tracking-widest">Flux en Direct</span>
      </div>
      <div className="flex-1 font-mono text-sm text-primary/80 leading-relaxed">
        {text}
        <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
      </div>
      <div className="mt-auto">
        <h3 className="font-title font-semibold text-lg text-primary">Service Clients</h3>
        <p className="text-xs text-primary/70 font-mono mt-1">Canal sécurisé ouvert</p>
      </div>
    </div>
  );
};

// Card 3: Planificateur Protocole Curseur
const CursorProtocol = () => {
  const svgRef = useRef(null);
  const cursorRef = useRef(null);
  const highlightRef = useRef(null);
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      // Cursor enters
      tl.fromTo(cursorRef.current, { x: 200, y: 150, opacity: 0 }, { x: 100, y: 60, opacity: 1, duration: 1, ease: 'power2.inOut' })
        // Hover/Click effect on day
        .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
        .to(highlightRef.current, { backgroundColor: '#CC5833', color: '#F2F0E9', duration: 0.2 }, "+=0.1")
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        // Move to button
        .to(cursorRef.current, { x: 150, y: 120, duration: 0.8, ease: 'power2.inOut' }, "+=0.5")
        // Click button
        .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
        .to('.save-btn', { scale: 0.95, duration: 0.1 }, "<")
        .to('.save-btn', { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        // Exit
        .to(cursorRef.current, { x: 250, y: 200, opacity: 0, duration: 1, ease: 'power2.inOut' })
        .set(highlightRef.current, { backgroundColor: 'transparent', color: 'inherit' });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-64 w-full bg-dark/5 rounded-2xl p-6 border border-primary/10 flex flex-col" ref={svgRef}>
      <div className="w-full relative z-0 flex gap-2 justify-between mb-6">
        {days.map((d, i) => (
          <div 
            key={i} 
            ref={i === 3 ? highlightRef : null}
            className="w-8 h-8 flex items-center justify-center font-mono text-xs rounded border border-primary/20 bg-background text-primary transition-colors"
          >
            {d}
          </div>
        ))}
      </div>
      
      <div className="save-btn mx-auto mt-4 px-4 py-1.5 text-xs font-mono border-2 border-primary text-primary rounded-full">
        Validation Finale
      </div>

      <svg 
        ref={cursorRef}
        className="absolute top-0 left-0 w-6 h-6 text-accent z-10 drop-shadow-md origin-top-left" 
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="currentColor"/>
        <path d="m13 13 6 6" />
      </svg>

      <div className="mt-auto">
        <h3 className="font-title font-semibold text-lg text-primary">Garantie Totale</h3>
        <p className="text-xs text-primary/70 font-mono mt-1">Satisfait ou remboursé</p>
      </div>
    </div>
  );
};


export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="fonctionnalités" ref={sectionRef} className="py-24 px-8 md:px-16 w-full max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="font-title font-bold text-3xl md:text-5xl text-dark tracking-tight">Artefacts Fonctionnels</h2>
        <p className="font-mono text-sm uppercase text-accent mt-4 tracking-widest">Interface de validation diagnostique</p>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-6 relative pb-24 md:pb-0">
        <div className="feature-card sticky top-[10vh] md:static shadow-xl transition-shadow duration-500 rounded-[2rem] bg-background z-[1] will-change-transform border border-primary/5">
          <DiagnosticMixer />
        </div>
        <div className="feature-card sticky top-[12vh] md:static shadow-2xl transition-shadow duration-500 rounded-[2rem] bg-background z-[2] mt-8 md:mt-0 will-change-transform border border-primary/5">
          <TelemetryTypewriter />
        </div>
        <div className="feature-card sticky top-[14vh] md:static shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-500 rounded-[2rem] bg-background z-[3] mt-8 md:mt-0 will-change-transform border border-primary/5">
          <CursorProtocol />
        </div>
      </div>
    </section>
  );
}
