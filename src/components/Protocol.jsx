import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Animation1 = () => (
  <svg className="w-full h-full text-primary" viewBox="0 0 100 100">
    <g className="origin-center animate-[spin_10s_linear_infinite]">
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 6" className="opacity-50" />
      <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="1" className="opacity-30" />
    </g>
  </svg>
);

const Animation2 = () => (
  <div className="relative w-full h-full overflow-hidden bg-primary/5 rounded-xl border border-primary/20">
    <div className="absolute inset-0" style={{ backgroundSize: '20px 20px', backgroundImage: 'radial-gradient(circle, #2E4036 1px, transparent 1px)', opacity: 0.3 }} />
    <div className="absolute top-0 bottom-0 left-0 w-full animate-[laser_3s_ease-in-out_infinite] border-t-2 border-accent shadow-[0_0_15px_#CC5833]" />
    <style>{`
      @keyframes laser {
        0%, 100% { transform: translateY(0%); opacity: 0.2; }
        50% { transform: translateY(300px); opacity: 1; }
      }
    `}</style>
  </div>
);

const Animation3 = () => (
  <svg className="w-full h-full text-accent" viewBox="0 0 200 100" preserveAspectRatio="none">
    <path 
      d="M0 50 L50 50 L60 20 L70 80 L80 50 L120 50 L130 10 L150 90 L160 50 L200 50" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
      strokeLinejoin="round"
      className="dash-animate"
    />
    <style>{`
      .dash-animate {
        stroke-dasharray: 400;
        stroke-dashoffset: 400;
        animation: pulseLine 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      @keyframes pulseLine {
        to { stroke-dashoffset: 0; }
      }
    `}</style>
  </svg>
);

const steps = [
  { id: '01', title: 'Demande de Devis', desc: 'Analyse immédiate et proposition tarifaire transparente pour toutes vos expéditions.', anim: <Animation1 /> },
  { id: '02', title: 'Prise en Charge', desc: 'Collecte rapide et sécurisée de votre envoi par nos experts certifiés.', anim: <Animation2 /> },
  { id: '03', title: 'Livraison Garantie', desc: 'Remise en main propre avec confirmation en temps réel du statut.', anim: <Animation3 /> }
];

export default function Protocol() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        // Pin the card
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          pin: true,
          pinSpacing: false,
          id: `pin-${i}`
        });

        // Animate previous card
        if (i > 0) {
          gsap.to(cards[i - 1], {
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'top top',
              scrub: true
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="protocole" ref={containerRef} className="relative w-full bg-background pt-24 pb-48">
      {steps.map((step, i) => (
        <div key={i} className="protocol-card w-full h-[100vh] flex items-center justify-center top-0">
          <div className="w-[90%] max-w-5xl h-[70vh] bg-background border border-primary/20 shadow-2xl rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16 items-center will-change-transform">
            
            <div className="flex-1 w-full flex flex-col justify-center">
              <span className="font-mono text-xl md:text-2xl text-accent mb-4">_{step.id}_</span>
              <h3 className="font-title font-bold text-4xl md:text-6xl text-dark mb-6 tracking-tight">
                {step.title}.
              </h3>
              <p className="font-outfit text-lg md:text-xl text-primary/80 max-w-md leading-relaxed">
                {step.desc}
              </p>
            </div>

            <div className="flex-1 w-full h-full max-h-[300px] flex items-center justify-center bg-primary/5 rounded-[2rem] p-8">
              {step.anim}
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}
