'use client';

import { useEffect, useState } from 'react';
import { MoonIcon } from '@/assets/moon-icon';
import { SunIcon } from '@/assets/sun-icon';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function detectActiveTheme(): Theme {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'light' || explicit === 'dark') {
    return explicit;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(detectActiveTheme());
  }, []);

  const toggle = () => {
    const current = theme ?? detectActiveTheme();
    const next: Theme = current === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
  };

  const targetTheme: Theme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${targetTheme} theme`}
      className="flex h-10 w-10 items-center shrink-0 justify-center rounded-lg border border-line bg-card text-ink-muted transition-colors hover:bg-card-muted hover:text-ink"
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
