import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Action from './components/Action';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Lenis or smooth scrolling can be handled natively by CSS scroll-behavior: smooth
    // For GSAP scroll triggers, ensure refresh is called on load
    window.onload = () => ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative w-full bg-background min-h-screen font-outfit">
      <Navbar openModal={() => setIsModalOpen(true)} />
      <Hero openModal={() => setIsModalOpen(true)} />
      <Features />
      <Philosophy />
      <Protocol />
      <Action openModal={() => setIsModalOpen(true)} />
      <Footer />
      {isModalOpen && <QuoteModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
