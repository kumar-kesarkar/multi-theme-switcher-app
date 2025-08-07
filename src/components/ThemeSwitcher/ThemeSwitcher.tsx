// src/components/ThemeSwitcher/ThemeSwitcher.tsx
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './ThemeSwitcher.module.css';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as 'theme1' | 'theme2' | 'theme3');
  };

  return (
    <select
      value={theme}
      onChange={handleChange}
      className={styles.select}
    >
      <option value="theme1">Light</option>
      <option value="theme2">Dark</option>
      <option value="theme3">Colorful</option>
    </select>
  );
};

export default ThemeSwitcher;