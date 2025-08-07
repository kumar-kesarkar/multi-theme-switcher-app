import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './About.module.css';

const About: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className={`${styles.container} ${styles[theme]}`}>
      <h1 className={styles.title}>About ThemeSwitcher</h1>
      <div className={styles.content}>
        <p className={styles.intro}>
          ThemeSwitcher is a cutting-edge demonstration of dynamic theming capabilities in modern React applications.
        </p>
        
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Our Technology Stack</h2>
          <ul className={styles.featureList}>
            <li><strong>React 18</strong> with TypeScript for type safety</li>
            <li><strong>Context API</strong> for efficient theme management</li>
            <li><strong>CSS Modules</strong> for scoped styling</li>
            <li><strong>React Router</strong> for seamless navigation</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.subtitle}>Key Features</h2>
          <ul className={styles.featureList}>
            <li>Three fully customizable themes with distinct designs</li>
            <li>Persistent theme selection using localStorage</li>
            <li>Responsive layout that works on all devices</li>
            <li>Product data fetched from FakeStoreAPI</li>
            <li>Smooth transition animations between themes</li>
            <li>Accessible UI components</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.subtitle}>Theme Details</h2>
          <div className={styles.themeGrid}>
            <div className={styles.themeCard}>
              <h3>Light Theme</h3>
              <p>Clean, minimalist design with ample white space</p>
              <p>Perfect for content-focused applications</p>
            </div>
            <div className={styles.themeCard}>
              <h3>Dark Theme</h3>
              <p>Reduced eye strain for nighttime usage</p>
              <p>Professional, modern aesthetic</p>
            </div>
            <div className={styles.themeCard}>
              <h3>Colorful Theme</h3>
              <p>Playful, vibrant color palette</p>
              <p>Great for creative applications</p>
            </div>
          </div>
        </div>

        <div className={styles.contact}>
          <p>Have questions or feedback?</p>
          <a href="/contact" className={styles.contactLink}>Contact our team</a>
        </div>
      </div>
    </div>
  );
};

export default About;