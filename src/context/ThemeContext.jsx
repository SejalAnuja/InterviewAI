/**
 * InterviewAI — ThemeContext
 *
 * Manages:
 *   - theme: 'dark' | 'light'
 *   - toggleTheme() action
 *   - Persists preference to localStorage
 *   - Applies theme class to <html> element
 *
 * Phase 2: Dark theme only. Light theme toggle is visible in
 *          Settings but shows a "Coming Soon" state.
 * Phase 3: Enable THEME_CONFIG.themes.light.available = true
 *          and define light theme CSS variables.
 *
 * Why on <html>: CSS custom properties cascade from :root,
 * which maps to <html>. Applying the class there means every
 * element in the document inherits the correct token values.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { THEME_CONFIG } from '../config/theme.config.js';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Read persisted preference; fall back to default ('dark')
    const stored = localStorage.getItem(THEME_CONFIG.storageKey);
    return stored || THEME_CONFIG.default;
  });

  // Apply theme class to <html> whenever theme changes
  useEffect(() => {
    const html         = document.documentElement;
    const currentTheme = THEME_CONFIG.themes[theme];
    if (!currentTheme) return;

    // Remove all theme classes, then add the active one
    Object.values(THEME_CONFIG.themes).forEach((t) => {
      html.classList.remove(t.class);
    });
    html.classList.add(currentTheme.class);
    html.setAttribute('data-theme', theme);

    localStorage.setItem(THEME_CONFIG.storageKey, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = THEME_CONFIG.themes[theme === 'dark' ? 'light' : 'dark'];
    // Phase 2: light theme is not available — do nothing
    if (!next.available) return;
    setTheme(next.id);
  }, [theme]);

  const isDark  = theme === 'dark';
  const isLight = theme === 'light';

  const value = useMemo(() => ({
    theme,
    isDark,
    isLight,
    toggleTheme,
    // Expose availability so Settings can show "Coming Soon"
    lightThemeAvailable: THEME_CONFIG.themes.light.available,
  }), [theme, isDark, isLight, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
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

export default ThemeContext;
