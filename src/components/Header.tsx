"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import './Header.css'; // Make sure to create this file

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`global-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <Link href="/">
            <span className="logo-text">Syam Kumar S S</span>
          </Link>
        </div>
        
        <nav className="desktop-nav">
          <ul>
            <li><Link href="#about">Story</Link></li>
            <li><Link href="#mission">Mission</Link></li>
            <li><Link href="#achievements">Achievements</Link></li>
            <li><Link href="#gallery">Gallery</Link></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <Link href="#donate" className="btn-primary header-donate">
            Donate Now
          </Link>
        </div>
      </div>
    </header>
  );
}
