"use client";

import Link from 'next/link';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background"></div>
      
      <div className="hero-content container">
        <h1 className="hero-title animate-fade-in-up">
          Let Him <span className="text-highlight">Fly</span>
        </h1>
        <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Support Syam Kumar's Dream to represent adaptive athletes at the FAI Indoor Skydiving World Championship & World Cups 2026.
        </p>
        
        <div className="hero-cta-group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link href="#donate" className="btn-primary">
            Donate Now
          </Link>
          <Link href="#about" className="btn-secondary">
            Learn His Story
          </Link>
        </div>
      </div>
    </section>
  );
}
