import React from 'react';
import '../styles/PortfolioPreview.css';

function PortfolioPreview() {
  return (
    <div className="portfolio-preview">
      <h2>Our Work</h2>
      <div className="portfolio-gallery">
        <img src="/assets/portfolio1.jpg" alt="Portfolio 1" />
        <img src="/assets/portfolio2.jpg" alt="Portfolio 2" />
        <img src="/assets/portfolio3.jpg" alt="Portfolio 3" />
      </div>
    </div>
  );
}

export default PortfolioPreview;