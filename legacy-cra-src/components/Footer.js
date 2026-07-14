import React from 'react';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>SID Productions</h2>
          <p>Music, moving image, and contemplative technology.</p>
        </div>
        <div className="footer-column">
          <h3>Worlds</h3>
          <a href="https://saintsindisguise.com" target="_blank" rel="noreferrer">
            Saints in Disguise
          </a>
          <span>SID Labs / coming later</span>
        </div>
        <div className="footer-column">
          <h3>Studio</h3>
          <a href="/#music">Music</a>
          <a href="/#video">Video</a>
          <a href="/#app">Meditation App</a>
          <a href="/#contact">Contact</a>
        </div>
        <div className="footer-column">
          <h3>Contact</h3>
          <a href="mailto:hello@sid-productions.com">hello@sid-productions.com</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>(c) 2026 SID Productions. A world within Saints in Disguise.</p>
      </div>
    </footer>
  );
}

export default Footer;
