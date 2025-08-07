import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import styles from './Header.module.css';

// Dummy logo SVG (can also be imported from a file)
const DummyLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="14" stroke="var(--accent-color)" strokeWidth="2"/>
    <path d="M16 8V24" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round"/>
    <path d="M24 16H8" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="5" fill="var(--accent-color)"/>
  </svg>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/" className={styles.logoLink}>
          <span className={styles.logoIcon}>
            <DummyLogo />
          </span>
          <span className={styles.logoText}>ThemeSwitcher</span>
        </Link>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        className={styles.menuButton}
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}></span>
      </button>

      {/* Navigation Wrapper */}
      <div className={`${styles.navWrapper} ${isMenuOpen ? styles.open : ''}`}>
        <nav className={styles.nav}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <div className={styles.themeSwitcherMobile}>
            <ThemeSwitcher />
          </div>
        </nav>
      </div>

      {/* Desktop Theme Switcher */}
      <div className={styles.themeSwitcherDesktop}>
        <ThemeSwitcher />
      </div>
    </header>
  );
};

export default Header;