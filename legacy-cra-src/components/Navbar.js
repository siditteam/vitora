import React, { useState } from 'react';
import './navbar.css';

const navItems = [
  ['Work', '#work'],
  ['Music', '#music'],
  ['Video', '#video'],
  ['App', '#app'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a className="navbar-logo" href="/#home" onClick={closeMenu}>
        SID Productions
      </a>
      <button
        className="navbar-toggle"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav className={`navbar-panel ${menuOpen ? 'show' : ''}`} aria-label="Primary">
        <ul className="navbar-links">
          {navItems.map(([label, href]) => (
            <li key={label}>
              <a href={`/${href}`} onClick={closeMenu}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="family-links">
          <a href="https://saintsindisguise.com" target="_blank" rel="noreferrer">
            Saints in Disguise
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
