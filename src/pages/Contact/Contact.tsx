import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Contact.module.css';

const Contact: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className={`${styles.container} ${styles[theme]}`}>
      <h1 className={styles.title}>Contact Us</h1>
      <form className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" className={styles.input} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" className={styles.input} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="message">Message</label>
          <textarea id="message" rows={5} className={styles.textarea}></textarea>
        </div>
        <button type="submit" className={styles.button}>Send Message</button>
      </form>
    </div>
  );
};

export default Contact;