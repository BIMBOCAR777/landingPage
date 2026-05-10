import React from 'react';

export default function Action({ openModal }) {
  return (
    <section className="relative w-full py-32 flex items-center justify-center bg-background border-t border-primary/10">
      <div className="max-w-4xl text-center px-8 z-10">
        <h2 className="font-title font-bold text-5xl md:text-7xl text-dark tracking-tight mb-8">
          Prêt à commencer ?
        </h2>
        <p className="font-outfit text-lg md:text-xl text-primary/70 mb-12 max-w-xl mx-auto">
          Demandez votre devis sur-mesure pour une logistique sans friction. Réponse immédiate garantie.
        </p>
        
        <button onClick={openModal} className="overflow-hidden relative group px-12 py-5 bg-accent text-background rounded-full font-bold text-xl transition-transform duration-300 hover:scale-[1.03] active:scale-95 shadow-xl shadow-accent/20" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          <span className="relative z-10 transition-colors duration-300 group-hover:text-background">Demander un Devis</span>
          <span className="absolute inset-0 bg-dark -translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
        </button>
      </div>
    </section>
  );
}
