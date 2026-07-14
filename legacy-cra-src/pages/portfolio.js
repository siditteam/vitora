import React from 'react';
import '../styles/portfolio.css';

function Portfolio() {
  const teamMembers = [
    {
      name: 'Ajay',
      role: 'Creative Director',
      description: 'Ajay brings visionary ideas to life with a blend of creativity and strategic planning.',
      image: '/assets/ajay.jpg',
    },
    {
      name: 'Jerry Singh',
      role: 'Music Producer',
      description: 'Jerry Singh is a distinguished music producer renowned for his collaborations with international artists.',
      image: '/assets/jerry-singh.jpg',
    },
    {
      name: 'Simba Singh',
      role: 'Singer',
      description: 'Simba Sing, born Sakaar Singh, is a singer, songwriter, and record producer known for his contributions to the Pop, R&B, and Soul genres. Hailing from a musical lineage, he is the son of renowned Punjabi singer Jasbir Jassi.',
      image: '/assets/simba-singh.jpg',
    },
    {
      name: 'Jay Mand',
      role: 'Strategy ',
      description: 'Jay, having strong business acumen.',
      image: '/assets/jay-mand.jpg',
    },
  ];

  return (
    <div className="portfolio-page">
      <div className="portfolio-header">
        <h1>Our Team</h1>
        <p>Meet the talented individuals behind S.I.D Productions.</p>
      </div>
      <div className="portfolio-grid">
        {teamMembers.map((member, index) => (
          <div className="portfolio-card" key={index}>
            {/* <img src={member.image} alt={member.name} className="portfolio-image" /> */}
            <h2>{member.name}</h2>
            <h3>{member.role}</h3>
            <p>{member.description}</p>
            <span className="portfolio-link">Profile coming soon</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
