import React from 'react';

export default function Footer() {
  return (
    <footer className="relative w-full bg-dark text-background rounded-t-[4rem] pt-24 pb-12 px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        <div className="md:col-span-2">
          <h2 className="font-title font-bold text-3xl tracking-tight text-background mb-4">AlhorExpress</h2>
          <p className="font-outfit text-background/60 max-w-xs">
            Livraison rapide de colis. La certitude opérationnelle.
          </p>
          
          <div className="mt-8 flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-fit">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse" />
            <span className="font-mono text-xs text-background/70 tracking-widest uppercase">Système Opérationnel</span>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-sm text-accent mb-6 uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-4 font-outfit text-background/80">
            {['Fonctionnalités', 'Manifeste', 'Protocole', 'Demander un devis'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-accent transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-sm text-accent mb-6 uppercase tracking-wider">Légal</h4>
          <ul className="space-y-4 font-outfit text-background/80">
            {['Mentions Légales', 'Confidentialité', 'Conditions de Service'].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-accent transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-background/50">
        <p>&copy; {new Date().getFullYear()} AlhorExpress. Tous droits réservés.</p>
        <p>Design par BIM Tech. </p>
      </div>
    </footer>
  );
}
