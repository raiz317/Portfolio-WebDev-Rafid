import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const PortfolioContext = createContext(null);

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('rafid-language');
    return saved === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

export function PortfolioProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('rafid-language', language);
    } catch {
      // The site remains usable when browser storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    try {
      localStorage.setItem('rafid-theme', theme);
    } catch {
      // The site remains usable when browser storage is unavailable.
    }
  }, [theme]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    theme,
    setTheme,
    toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    toggleLanguage: () => setLanguage((current) => (current === 'id' ? 'en' : 'id')),
  }), [language, theme]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return context;
}
