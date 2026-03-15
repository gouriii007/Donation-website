"use client";

import { useEffect, useRef, useState } from 'react';
import './MissionProgress.css';

export default function MissionProgress() {
  const [progressWidth, setProgressWidth] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Example dummy data
  const currentAmount = 250000;
  const goalAmount = 1500000;
  const percentage = Math.min(Math.round((currentAmount / goalAmount) * 100), 100);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Delay slightly for effect
          setTimeout(() => setProgressWidth(percentage), 300);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [percentage]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section id="mission" className="section mission-section" ref={sectionRef}>
      <div className="container">
        <div className="mission-content">
          <div className="mission-text animate-fade-in-up">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Mission: Defy Gravity</h2>
            <p className="mission-desc">
              Syam Kumar aims to compete globally in the FAI Indoor Skydiving World Championship 2026. 
              As an adaptive athlete with a prosthetic leg, the costs of international competition, 
              specialized training, wind tunnel hours, and equipment are substantial. 
            </p>
            <p className="mission-desc">
              Your donation directly funds his journey to represent India on the world stage and inspire millions to overcome their physical limitations.
            </p>
          </div>
          
          <div className="mission-tracker animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="tracker-header">
              <h3>Fundraising Goal</h3>
              <span className="percentage-text">{percentage}%</span>
            </div>
            
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progressWidth}%` }}
              ></div>
            </div>
            
            <div className="tracker-stats">
              <div className="stat">
                <span className="stat-label">Raised</span>
                <span className="stat-value">{formatCurrency(currentAmount)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Goal</span>
                <span className="stat-value">{formatCurrency(goalAmount)}</span>
              </div>
            </div>
            
            <a href="#donate" className="btn-primary fund-btn">Help Reach The Goal</a>
          </div>
        </div>
      </div>
    </section>
  );
}
