import { useEffect, useState } from 'react';

const themeKey = 'portfolio-theme';
const darkScheme = '(prefers-color-scheme: dark)';

function getSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(themeKey);
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null;
  } catch {
    return null;
  }
}

export default function useTheme() {
  const [preference, setPreference] = useState(getSavedTheme);
  const [systemIsDark, setSystemIsDark] = useState(() => window.matchMedia?.(darkScheme)?.matches ?? false);
  const theme = preference ?? (systemIsDark ? 'dark' : 'light');

  useEffect(() => {
    const media = window.matchMedia?.(darkScheme);
    if (!media?.addEventListener) return;

    const update = () => setSystemIsDark(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111f34' : '#eff6ff');
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setPreference(nextTheme);
    try {
      window.localStorage.setItem(themeKey, nextTheme);
    } catch {
      // A theme choice still works for the current page when storage is unavailable.
    }
  };

  return { theme, toggleTheme };
}
