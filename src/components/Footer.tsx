import Link from 'next/link';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="global-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>Syam Kumar S S</h3>
          <p>Adaptive Athlete | Skydiver</p>
          <p className="footer-mission">Defying Gravity. Breaking Boundaries.</p>
        </div>
        
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><Link href="#about">Story</Link></li>
            <li><Link href="#mission">Mission</Link></li>
            <li><Link href="#donate">Support Future Missions</Link></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Connect</h4>
          <ul>
            <li>Follow: <a href="https://www.instagram.com/beyond__gravity_/" target="_blank" rel="noopener noreferrer">@beyond__gravity_</a></li>
            <li><a href="https://www.linkedin.com/in/syam-kumar-s-s-016279266" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li>Email: <a href="mailto:contact@syamkumarskydives.com">contact@syamkumarskydives.com</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Syam Kumar S S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
