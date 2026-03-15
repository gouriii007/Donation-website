"use client";

import './InstagramIntegration.css';

export default function InstagramIntegration() {
  return (
    <section id="gallery" className="section instagam-section">
      <div className="container">
        <h2 className="section-title">Follow The Journey</h2>
        <div className="insta-header">
          <a href="https://www.instagram.com/beyond__gravity_/" target="_blank" rel="noopener noreferrer" className="insta-handle">
            @beyond__gravity_
          </a>
          <p className="insta-desc">Watch Syam's latest jumps, training videos, and behind-the-scenes moments.</p>
        </div>
        
        {/* Note: Due to Instagram API limitations on simple static embeds without access tokens, 
            a styled grid linking to posts is used as a highly reliable visual fallback. */}
        <div className="insta-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
             <a 
               key={item} 
               href="https://www.instagram.com/beyond__gravity_/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="insta-post-card"
             >
               <div className="insta-placeholder">
                  <span className="insta-icon">📷</span>
                  <span className="insta-text">Watch on Instagram</span>
               </div>
               <div className="insta-overlay">
                 <span>View Post <br/>↗</span>
               </div>
             </a>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://www.instagram.com/beyond__gravity_/" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            View All Posts
          </a>
        </div>
      </div>
    </section>
  );
}
