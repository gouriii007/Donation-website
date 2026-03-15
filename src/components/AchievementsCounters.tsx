"use client";

import { useEffect, useRef, useState } from 'react';
import './AchievementsCounters.css';

interface CounterProps {
  end: number;
  label: string;
  suffix?: string;
  duration?: number;
}

function Counter({ end, label, suffix = '', duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing function for smooth deceleration
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  return (
    <div className="counter-item" ref={countRef}>
      <div className="counter-number">
        {count}
        {suffix}
      </div>
      <div className="counter-label">{label}</div>
    </div>
  );
}

export default function AchievementsCounters() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <h2 className="section-title">Defying The Odds</h2>
        <div className="counters-grid">
          <Counter end={100} suffix="+" label="Solo Skydives" />
          <Counter end={16} suffix="+" label="Major Surgeries Survived" />
          <Counter end={13000} suffix=" ft" label="Record Solo Jump Altitude" />
          <Counter end={2} label="World Records Held" />
        </div>
      </div>
    </section>
  );
}
