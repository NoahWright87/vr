import { useEffect, useState } from 'react';
import { Header, Footer, Text, Link, ToggleIcon, initThemeMode, toggleThemeMode } from '@noahwright/design';
import { Logo } from './Logo.jsx';
import { COPY } from './content/copy.js';

export function SiteHeader() {
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(initThemeMode() === 'dark');
    };
    syncTheme();
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      let explicit = null;
      try { explicit = localStorage.getItem('nw-theme-mode'); } catch { /* Optional storage. */ }
      if (explicit !== 'light' && explicit !== 'dark') syncTheme();
    };
    const handleStorage = (event) => {
      if (event.key === null || event.key === 'nw-theme-mode') syncTheme();
    };
    system.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      system.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark ? '#1A0A18' : '#F2E3F1';
  }, [isDark]);

  return (
    <Header
      shadow={false}
      left={
        <Link href="/" variant="subtle" className="site-home-link">
          <Logo />
          <strong className="site-name">{COPY.site.name.text}</strong>
        </Link>
      }
      right={
        <>
          <nav className="site-navigation" aria-label="Site navigation">
            <Link href="/about/" variant="subtle">{COPY.site.navAbout.text}</Link>
          </nav>
          <ToggleIcon
            preset="moon-sun"
            isToggled={isDark}
            onChange={() => setIsDark(toggleThemeMode() === 'dark')}
            label={isDark ? COPY.site.themeToLight.text : COPY.site.themeToDark.text}
          />
        </>
      }
    />
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <Footer
      bottom={
        <Text align="center" tone="muted">
          {COPY.site.footerTagline.text} · ©{' '}
          {year} <Link href="/about/" variant="subtle">Noah Wright</Link>
        </Text>
      }
    />
  );
}
