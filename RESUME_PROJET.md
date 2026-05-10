# Résumé du Projet : AlhorExpress Landing Page

Ce fichier résume l'ensemble de l'architecture, du code et des configurations qui ont été mis en place pour construire la landing page AlhorExpress. Vous pouvez l'utiliser comme point de repère.

## 1. Stack Technique
- **Technologie de base** : React 19 propulsé par Vite
- **Stylisation** : Tailwind CSS v3.4.17 (configuré manuellement pour éviter les conflits avec la v4)
- **Animations** : GSAP 3 (ScrollTrigger) pour des animations fluides et cinématiques
- **Polices** : Google Fonts (Plus Jakarta Sans, Outfit, Cormorant Garamond, IBM Plex Mono)

## 2. Configuration et Fichiers Racines
- `vite.config.js` : Configuration minimaliste pour regrouper l'app React.
- `tailwind.config.js` : Contient le système de design du Preset A ("Tech Organique") avec les couleurs exactes (Mousse `#2E4036`, Argile `#CC5833`, Crème `#F2F0E9`, Charbon `#1A1A1A`) et les tokens de typographie.
- `postcss.config.js` : Relie Tailwind CSS et Autoprefixer au processus de compilation.
- `package.json` : Nous l'avons forcé en `"type": "module"` pour autoriser la configuration ESM. Nous avons dû rétrograder manuellement Tailwind vers la `v3` pour assurer la pérennité du design.
- `src/index.css` : Fichier de point d'entrée CSS. On y retrouve l'overlay de grain SV (le "clip-noise" implémenté via `feTurbulence`) qui couvre tout le site à l'aide d'un opacité de 0.05.

## 3. Architecture des Composants (`src/components/`)
La logique a été scindée volontairement pour garder l'architecture maintenable :

1. **`Navbar.jsx`** ("L'Île Flottante")
   - Composant Sticky. Il devient opalescent (`backdrop-blur-xl`) dès que vous scrollez en deça de 100px du haut, via l'intégration `gsap.context()`.

2. **`Hero.jsx`** ("Le Plan d'Ouverture")
   - Récemment mis à jour pour récupérer votre image locale `liveurs.avif`.
   - Utilise une superposition de gradient et GSAP pour faire apparaitre dynamiquement les grands textes typographiques et le call-to-action.

3. **`Features.jsx`** ("Artefacts Fonctionnels")
   - Accueille vos 3 arguments avec une interactivité unique :
     - **Mélangeur Diagnostique** (Rapide/sans risque) : 3 cartes empilées qui tournent (via un interval/setState React).
     - **Machine à Écrire** (Service Client) : Saisie textuelle dynamique façon télémétrie.
     - **Planificateur Curseur** (Satisfait ou Remboursé) : Chemin SVG animé qui "clique" tout seul sur un calendrier hebdomadaire via GSAP MotionPath.

4. **`Philosophy.jsx`** ("Le Manifeste")
   - Un jeu de contrastes typographiques avec le fond clair/sombre.
   - Parallaxe de fond implémenté sur une texture "mousse/forêt" connectée au scroll (ScrollTrigger Scrub).

5. **`Protocol.jsx`** ("Archive Empilée Sticky")
   - Intègre les 3 étapes pour commander (`Devis`, `Prise en charge`, `Livraison`).
   - Logique complexe GSAP de CSS "Pinning" :  lors du défilement, la carte du dessous va se flouter, diminuer en échelle, et laisser apparaitre la nouvelle étiquette d'animation.

6. **`Action.jsx` & `Footer.jsx`**
   - Composants finaux avec de larges boutons magnétiques et le pied de page formel incluant l'indicateur clignotant vert "Système Opérationnel".

## 4. Démarrer et Modifier
- **Démarrer le serveur** : Dans votre terminal de l'éditeur, assurez vous d'être dans le dossier `LandingPagePro` et de lancer `npm run dev` (ou la flèche sur le panneau NPM Scripts).
- Le serveur écoutera sur `http://localhost:5173/`. 
- **Ajouter du contenu** : Modifiez les textes directement depuis les fichiers dans `src/components/`, le serveur se mettra à jour en direct sans même un rechargement visible !

---
*Fin du résumé opérationnel.*
