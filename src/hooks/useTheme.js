import { useEffect } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

export function useTheme() {
  const [darkMode, setDarkMode] = useLocalStorageState('darkMode', false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return { darkMode, setDarkMode };
}

