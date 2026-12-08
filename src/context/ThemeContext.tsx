import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeSettings } from '../types';
import { dataService } from '../services/dataService';

interface ThemeContextType {
  theme: ThemeSettings;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  updateTheme: (newSettings: Partial<ThemeSettings>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Helper to convert hex or RGB string to RGB values for CSS variables
function parseToRgbString(str: string): string {
  if (!str) return '99, 102, 241';
  if (str.startsWith('#')) {
    let hex = str.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    const num = parseInt(hex, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }
  return str;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(dataService.getData());
  const [isDarkMode, setIsDarkMode] = useState(portfolioData.themeSettings.darkModeDefault ?? true);

  useEffect(() => {
    const unsubscribe = dataService.subscribe((data) => {
      setPortfolioData(data);
    });
    return unsubscribe;
  }, []);

  const theme = portfolioData.themeSettings;

  useEffect(() => {
    const root = document.documentElement;

    const primaryRgb = parseToRgbString(theme.primaryColor);
    const accentRgb = parseToRgbString(theme.accentColor);
    const bgRgb = isDarkMode ? parseToRgbString(theme.backgroundColor || '10, 10, 14') : '250, 250, 252';
    const cardRgb = isDarkMode ? parseToRgbString(theme.cardBackground || '18, 18, 24') : '255, 255, 255';
    const textRgb = isDarkMode ? parseToRgbString(theme.textColor || '243, 244, 246') : '17, 24, 39';
    const mutedRgb = isDarkMode ? parseToRgbString(theme.mutedTextColor || '156, 163, 175') : '107, 114, 128';
    const borderRgb = isDarkMode ? parseToRgbString(theme.borderColor || '255, 255, 255') : '0, 0, 0';

    root.style.setProperty('--color-primary', primaryRgb);
    root.style.setProperty('--color-accent', accentRgb);
    root.style.setProperty('--color-bg', bgRgb);
    root.style.setProperty('--color-card', cardRgb);
    root.style.setProperty('--color-text', textRgb);
    root.style.setProperty('--color-muted', mutedRgb);
    root.style.setProperty('--color-border', borderRgb);

    let radiusPx = '1rem';
    if (theme.borderRadius === 'none') radiusPx = '0px';
    if (theme.borderRadius === 'sm') radiusPx = '0.375rem';
    if (theme.borderRadius === 'md') radiusPx = '0.75rem';
    if (theme.borderRadius === 'lg') radiusPx = '1.25rem';
    if (theme.borderRadius === 'full') radiusPx = '9999px';

    root.style.setProperty('--radius-val', radiusPx);

    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme, isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const updateTheme = (newSettings: Partial<ThemeSettings>) => {
    dataService.updateThemeSettings(newSettings);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleDarkMode, updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
