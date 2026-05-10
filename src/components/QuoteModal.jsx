import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, Send, User, Phone, Package, CircleDollarSign, X } from 'lucide-react';

export default function QuoteModal({ onClose }) {
  const overlayRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    let ctx = gsap.context(() => {
      gsap.from(overlayRef.current, { opacity: 0, duration: 0.4, ease: 'power2.out' });
      gsap.from(formRef.current, { y: 50, scale: 0.95, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 });
    });

    return () => {
      document.body.style.overflow = 'auto';
      ctx.revert();
    };
  }, []);

  const handleClose = () => {
    gsap.to(formRef.current, { y: 30, scale: 0.95, opacity: 0, duration: 0.3, ease: 'power2.in' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in', onComplete: onClose });
  };

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-dark/60 backdrop-blur-md">
      <div className="absolute inset-0" onClick={handleClose} />

      <div 
        ref={formRef} 
        className="relative bg-background w-full max-w-5xl rounded-[2rem] shadow-2xl overflow-hidden max-h-[95vh] flex flex-col md:flex-row"
      >
        {/* Left Side: Location / Map Image */}
        <div className="w-full md:w-[35%] relative bg-dark flex flex-col justify-end p-8 md:p-10 shrink-0 min-h-[250px] overflow-hidden">
          {/* SVG Animated Mali Map */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40 mix-blend-screen pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-[300%] h-[300%] origin-[30%_70%] text-accent" style={{ animation: 'mapZoom 20s ease-in-out infinite alternate' }}>
              {/* Abstract Mali Polygon Path */}
              <path d="M15,45 Q30,20 45,15 T85,25 Q95,45 80,65 T45,90 T25,75 Z" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-40"/>
              
              {/* Point of Origin: Bamako */}
              <circle cx="30" cy="70" r="2" fill="currentColor" className="animate-ping" style={{ animationDuration: '2s' }} />
              <circle cx="30" cy="70" r="0.8" fill="#F2F0E9" />
              
              {/* Distribution Arrows */}
              <g stroke="currentColor" strokeWidth="0.4" fill="none" strokeLinecap="round">
                <path d="M30,70 Q35,45 45,25" className="dash-move" />
                <circle cx="45" cy="25" r="0.8" fill="currentColor" stroke="none" />
                
                <path d="M30,70 Q50,60 75,35" className="dash-move" style={{ animationDelay: '0.5s' }} />
                <circle cx="75" cy="35" r="0.8" fill="currentColor" stroke="none" />
                
                <path d="M30,70 Q45,75 80,60" className="dash-move" style={{ animationDelay: '1.2s' }} />
                <circle cx="80" cy="60" r="0.8" fill="currentColor" stroke="none" />
                
                <path d="M30,70 Q35,80 45,85" className="dash-move" style={{ animationDelay: '0.8s' }} />
                <circle cx="45" cy="85" r="0.8" fill="currentColor" stroke="none" />
                
                <path d="M30,70 Q20,60 15,40" className="dash-move" style={{ animationDelay: '1.5s' }} />
                <circle cx="15" cy="40" r="0.8" fill="currentColor" stroke="none" />
              </g>
              
              <style>{`
                .dash-move {
                  stroke-dasharray: 2 4;
                  animation: dash 2s linear infinite;
                }
                @keyframes dash {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                @keyframes mapZoom {
                  0% { transform: scale(1) translate(5%, -5%); }
                  100% { transform: scale(1.4) translate(0%, -2%); }
                }
              `}</style>
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent pointer-events-none" />

          <div className="relative z-10 mt-auto">
            <h3 className="font-dramatic italic text-4xl md:text-5xl mb-4 text-accent">
              Bamako.
            </h3>
            <p className="font-outfit text-sm text-background/80 leading-relaxed max-w-[250px]">
              Couverture totale de la ville et périphérie. Déploiement garanti en moins de 15 minutes.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-8 md:p-12 relative overflow-y-auto">
          <button 
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 bg-dark/5 hover:bg-dark/10 rounded-full text-dark/60 hover:text-dark transition-colors"
          >
            <X size={20} />
          </button>

          <h2 className="font-title text-3xl font-bold text-dark tracking-tight mb-2">
            Demander une expédition
          </h2>
          <p className="font-outfit text-sm text-primary/60 mb-10">
            Remplissez les informations ci-dessous pour une prise en charge immédiate.
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <MapPin size={14} /> Point de collecte
                </label>
                <input type="text" required className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="Ex: ACI 2000, Rue 10..." />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <Send size={14} /> Point de livraison
                </label>
                <input type="text" required className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="Ex: Baco Djicoroni..." />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <User size={14} /> Nom / Entreprise
                </label>
                <input type="text" required className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="Votre nom" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <Phone size={14} /> Téléphone
                </label>
                <input type="text" required className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="+223..." />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <Package size={14} /> Nature du colis
                </label>
                <input type="text" required className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="Documents, Électronique..." />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 font-title text-xs font-semibold uppercase tracking-wider text-accent">
                  <CircleDollarSign size={14} /> Budget estimé
                </label>
                <input type="text" className="w-full bg-dark/5 border border-transparent focus:border-accent/40 rounded-xl px-4 py-3.5 font-outfit text-sm text-dark focus:outline-none transition-colors placeholder:text-dark/30" placeholder="En FCFA..." />
              </div>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full py-4 bg-primary hover:bg-[#25352c] rounded-xl text-background font-medium text-sm transition-colors duration-200">
                Confirmer la demande
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
