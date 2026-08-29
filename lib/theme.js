/**
 * Q360 AI V2 — Theme Manager
 * Handles light/dark theme switching with persistence
 * 
 * Batch: 2
 * Status: Production Ready
 */

const ThemeManager = {
  STORAGE_KEY: 'q360_theme_preference',
  THEME_ATTR: 'data-theme',
  
  /**
   * Initialize theme on app load
   */
  init() {
    const savedTheme = this.getSavedTheme();
    const systemPrefersDark = this.getSystemPreference();
    
    if (savedTheme) {
      this.setTheme(savedTheme, false);
    } else if (systemPrefersDark) {
      this.setTheme('dark', false);
    } else {
      this.setTheme('light', false);
    }
    
    this.setupListeners();
  },
  
  /**
   * Get saved theme from localStorage
   */
  getSavedTheme() {
    try {
      return localStorage.getItem(this.STORAGE_KEY);
    } catch (e) {
      return null;
    }
  },
  
  /**
   * Save theme preference
   */
  saveTheme(theme) {
    try {
      localStorage.setItem(this.STORAGE_KEY, theme);
    } catch (e) {
      // localStorage not available
    }
  },
  
  /**
   * Get system dark mode preference
   */
  getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  },
  
  /**
   * Set theme on document
   */
  setTheme(theme, save = true) {
    document.documentElement.setAttribute(this.THEME_ATTR, theme);
    
    if (save) {
      this.saveTheme(theme);
    }
    
    // Dispatch event for components to react
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
  },
  
  /**
   * Toggle between light and dark
   */
  toggle() {
    const current = document.documentElement.getAttribute(this.THEME_ATTR);
    const next = current === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  },
  
  /**
   * Setup system preference listener
   */
  setupListeners() {
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      const savedTheme = this.getSavedTheme();
      
      // Only auto-switch if user hasn't explicitly set a preference
      if (!savedTheme) {
        this.setTheme(e.matches ? 'dark' : 'light', false);
      }
    };
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      // Safari < 14
      mediaQuery.addListener(handleChange);
    }
  },
  
  /**
   * Get current theme
   */
  getCurrentTheme() {
    return document.documentElement.getAttribute(this.THEME_ATTR) || 'light';
  },
  
  /**
   * Check if dark mode is active
   */
  isDark() {
    return this.getCurrentTheme() === 'dark';
  }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
} else {
  ThemeManager.init();
}
