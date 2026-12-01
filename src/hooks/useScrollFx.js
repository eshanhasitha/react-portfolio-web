import { useEffect } from 'react';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// Everything that reacts to scroll position: progress bar, photo parallax,
// word-by-word text light-up, hero/title letter-spacing, tagline fill, band skew.
export default function useScrollFx() {
  useEffect(() => {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce) { $$('.sw').forEach((w) => (w.style.opacity = 1)); return; }

    const groups = $$('[data-sw]').map((el) => ({ el, words: [...el.querySelectorAll('.sw')], p: -1 }));
    const progress = $('#progress');
    const h1 = $('#hero h1');
    const sInd = $('.scroll-ind');
    const tl = $('.tagline');
    const l1 = tl?.querySelector('.l1');
    const l2 = tl?.querySelector('.l2');
    const titles = $$('.title');
    const eyes = $$('.eyebrow');
    const bands = $$('.band');
    const par = $$('[data-par]');
    let lastY = scrollY, vel = 0, raf = 0;

    const tick = () => {
      const vh = innerHeight, y = scrollY;
      vel += (y - lastY - vel) * 0.15; lastY = y;

      if (progress) {
        const h = document.documentElement;
        progress.style.width = (y / (h.scrollHeight - vh)) * 100 + '%';
      }

      par.forEach((p) => {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const k = (r.top + r.height / 2 - vh / 2) / vh;
        p.style.transform = `scale(1.2) translateY(${k * -40}px)`;
      });

      groups.forEach((g) => {
        const r = g.el.getBoundingClientRect();
        if (r.top > vh) return;
        const p = clamp((vh * 0.88 - r.top) / (vh * 0.5)), n = g.words.length;
        if (Math.abs(p - g.p) < 0.002) return;
        g.p = p;
        g.words.forEach((w, i) => { w.style.opacity = (0.14 + 0.86 * clamp(p * (n + 4) - i, 0, 1)).toFixed(3); });
      });

      if (h1) {
        const hp = clamp(y / vh);
        h1.style.transform = `translateY(${hp * -70}px) scale(${1 - hp * 0.18})`;
        h1.style.letterSpacing = 0.03 + hp * 0.22 + 'em';
        h1.style.opacity = (1 - hp * 1.15).toFixed(3);
        if (sInd) sInd.style.opacity = clamp(1 - hp * 5);
      }

      titles.forEach((t) => {
        const r = t.getBoundingClientRect();
        if (r.bottom < -150 || r.top > vh + 150) return;
        const k = clamp((r.top + r.height / 2) / vh, -0.5, 1.5) - 0.5;
        t.style.letterSpacing = (Math.abs(k) * 0.2).toFixed(3) + 'em';
        t.style.transform = `translateX(${(k * 70).toFixed(1)}px)`;
      });
      eyes.forEach((e) => {
        const r = e.getBoundingClientRect();
        if (r.bottom < -150 || r.top > vh + 150) return;
        const k = Math.abs(clamp((r.top + r.height / 2) / vh, -0.5, 1.5) - 0.5);
        e.style.letterSpacing = (0.35 + k * 0.6).toFixed(3) + 'em';
      });

      if (tl && l1 && l2) {
        const tr = tl.getBoundingClientRect();
        const tp = clamp((vh * 0.92 - tr.top) / (vh * 0.8));
        l1.style.setProperty('--fill', (clamp(tp * 2) * 100).toFixed(1) + '%');
        l2.style.setProperty('--fill', (clamp(tp * 2 - 1) * 100).toFixed(1) + '%');
        l1.style.transform = `translateX(${((1 - tp) * -90).toFixed(1)}px)`;
        l2.style.transform = `translateX(${((1 - tp) * 90).toFixed(1)}px)`;
      }

      const sk = clamp(vel * 0.35, -10, 10);
      bands.forEach((b) => (b.style.transform = `skewX(${(-sk).toFixed(2)}deg)`));

      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
}
