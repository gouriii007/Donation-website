"use client";

import './Impact.css';

const impacts = [
  {
    amount: "₹500",
    title: "Training Session",
    desc: "Helps cover the cost of local fitness and wind tunnel training.",
    icon: "💪"
  },
  {
    amount: "₹2000",
    title: "Equipment Support",
    desc: "Contributes to parachute maintenance and specialized adaptive gear.",
    icon: "🪂"
  },
  {
    amount: "₹5000",
    title: "Competition Registration",
    desc: "Covers the entry fees for international qualifying events.",
    icon: "🏆"
  },
  {
    amount: "₹10000+",
    title: "Travel & Mission Support",
    desc: "Funds the flights and accommodation for the FAI World Championship.",
    icon: "✈️"
  }
];

export default function Impact() {
  return (
    <section className="section impact-section">
      <div className="container">
        <h2 className="section-title">Your Impact</h2>
        <div className="impact-grid">
          {impacts.map((tier, idx) => (
            <div key={idx} className="impact-card">
              <div className="impact-icon">{tier.icon}</div>
              <h3 className="impact-amount">{tier.amount}</h3>
              <h4 className="impact-title">{tier.title}</h4>
              <p className="impact-desc">{tier.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
