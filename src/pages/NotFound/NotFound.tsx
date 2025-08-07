import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className={`${styles.container} ${styles[theme]}`}>
      <h1 className={styles.title}>404 - Page Not Found</h1>
      <p className={styles.message}>The page you're looking for doesn't exist.</p>
      <Link to="/" className={styles.link}>Go back to home</Link>
    </div>
  );
};

export default NotFound;