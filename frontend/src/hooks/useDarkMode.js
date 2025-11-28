import { useState, useEffect } from 'react';

const useDarkMode = (initialValue = false) => {
  const [theme, setTheme] = useState(() => {
    // Check local storage first, otherwise use initial value or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return initialValue ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.body;
    
    // Remove both classes first to ensure clean state
    root.classList.remove('dark', 'light');
    
    // Add the current theme class
    root.classList.add(theme);
    
    // Save to local storage
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return [theme, toggleTheme];
};

export default useDarkMode;
