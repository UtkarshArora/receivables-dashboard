'use client';

import { useEffect, useState } from 'react';

const THEME_KEY = 'dashboard-theme';

type Theme = 'light' | 'dark';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY) as Theme | null;
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const active = stored ?? preferred;

    setTheme(active);
    document.documentElement.classList.toggle('dark', active === 'dark');
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem(THEME_KEY, next);
  };

  return (
    <button
      type="button"
      className="rounded-token border border-border bg-surface px-4 py-2 text-sm font-medium text-text shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={toggle}
      aria-pressed={theme === 'dark'}
      aria-label="Toggle dark mode"
    >
      {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    </button>
  );
}
