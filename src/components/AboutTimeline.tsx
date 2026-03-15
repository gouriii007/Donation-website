"use client";

import { useEffect, useRef, useState } from 'react';
import './AboutTimeline.css';

const timelineEvents = [
  {
    year: "Early Life",
    title: "Hospital Years",
    description: "Born with spina bifida, malformed renal system, and congenital scoliosis. Endured 16+ major surgeries, including a right leg amputation at age 8 and a kidney transplant."
  },
  {
    year: "Rising Up",
    title: "First Cycling Journey",
    description: "Refusing to be held back by bullying or physical constraints, Syam embraced extreme activities and conquered long-distance cycling using a prosthetic."
  },
  {
    year: "To the Skies",
    title: "First Skydiving Jump",
    description: "After rigorous training and overcoming critical incidents mid-air, he executed his first jumps, defying limits and gravity."
  },
  {
    year: "Breaking Records",
    title: "World Record Jump",
    description: "Became the youngest amputee to complete a solo skydive from 13,000 feet, securing two world records."
  },
  {
    year: "2026",
    title: "The Ultimate Dream",
    description: "Aiming to represent adaptive athletes globally at the FAI Indoor Skydiving World Championship and World Cups."
  }
];

export default function AboutTimeline() {
  return (
    <section id="about" className="section timeline-section">
      <div className="container">
        <h2 className="section-title">A Journey of Resilience</h2>
        <div className="timeline-container">
          {timelineEvents.map((event, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{event.year}</span>
                <h3 className="timeline-event-title">{event.title}</h3>
                <p className="timeline-event-desc">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
