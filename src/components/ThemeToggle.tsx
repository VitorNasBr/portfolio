'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    } else {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'light') setTheme('light');
    }
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  }

  return (
    <button className="mode-btn" onClick={toggle}>
      {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
    </button>
  );
}
