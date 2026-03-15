"use client";

import { useState } from 'react';
import Image from 'next/image';
import './DonationSection.css';

export default function DonationSection() {
  const [copied, setCopied] = useState(false);
  
  // Note: The actual UPI ID needs to be provided by the user, using a placeholder for now
  const upiId = "syamkumar@upi"; 
  const accountNumber = "123456789012345";
  const ifscCode = "SBIN0001234";
  const accountName = "Syam Kumar S S";

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="donate" className="section donation-section">
      <div className="container">
        <h2 className="section-title">Support Syam&apos;s Journey</h2>
        
        <div className="donation-container">
          <div className="qr-box">
            <h3 className="qr-title">Scan to Donate via UPI</h3>
            <div className="qr-image-wrapper">
              {/* Using absolute path temporarily or assume it's copied to public/ later */}
              <img 
                src="/uploaded_media_1773594416555.png" 
                alt="Donation QR Code" 
                className="qr-code" 
              />
            </div>
            <a href={`upi://pay?pa=${upiId}&pn=${accountName}`} className="btn-primary direct-pay-btn">
              Direct UPI Payment
            </a>
          </div>
          
          <div className="bank-details-box">
            <h3 className="details-title">Bank Transfer Details</h3>
            
            <div className="detail-row">
              <span className="detail-label">UPI ID</span>
              <div className="detail-value-group">
                <span className="detail-value">{upiId}</span>
                <button className="copy-btn" onClick={() => handleCopy(upiId)}>
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Account Name</span>
              <span className="detail-value">{accountName}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Account Number</span>
              <span className="detail-value">{accountNumber}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">IFSC Code</span>
              <span className="detail-value">{ifscCode}</span>
            </div>
            
            <div className="secure-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>100% Secure & Direct Transfer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
