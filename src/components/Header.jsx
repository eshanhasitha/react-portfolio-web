import { useEffect, useState } from 'react';
import { CONFIG } from '../data/config';
import { SITE } from '../data/site';
import SmartImg from './SmartImg';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setSmall(scrollY > 60);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const so = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => so.observe(s));
    return () => { removeEventListener('scroll', onScroll); so.disconnect(); };
  }, []);

  return (
    <header className={`glass${small ? ' small' : ''}`} id="hdr">
      <a href="#hero" className="brand">
        <SmartImg src="assets/mylogo.png" alt={`${SITE.brand} logo`} />
        <span>{SITE.brand}</span>
      </a>
      <div className="header-actions">
        <button className="theme-toggle" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span><span className="theme-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">☰</button>
      </div>
      <nav className={open ? 'open' : ''}>
        <ul>
          {CONFIG.nav.map((n) => {
            const id = n.toLowerCase();
            return (
              <li key={n}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{n}</a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
