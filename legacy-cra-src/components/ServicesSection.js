import React from 'react';
import '../styles/ServicesSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faMusic, faFilm } from '@fortawesome/free-solid-svg-icons';

function ServicesSection() {
  const services = [
    {
      title: 'Event Management',
      description: 'We plan and execute world-class events tailored to your needs.',
      icon: faCalendarAlt, // Calendar icon
    },
    {
      title: 'Music Production',
      description: 'Creating global hits that resonate with audiences worldwide.',
      icon: faMusic, // Music note icon
    },
    {
      title: 'Film Production',
      description: 'Transforming stories into cinematic experiences.',
      icon: faFilm, // Film icon
    },
  ];

  return (
    <div className="services-section">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <a href="/#contact">
              <FontAwesomeIcon icon={service.icon} className="service-icon" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesSection;
