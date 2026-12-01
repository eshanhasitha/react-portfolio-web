import { useEffect } from 'react';

// Glass spotlight, 3D tilt, magnetic buttons and the custom cursor.
export default function usePointerFx() {
  useEffect(() => {
    const $$ = (s) => [...document.querySelectorAll(s)];
    const dot = document.querySelector('.cur-dot');
    const ring = document.querySelector('.cur-ring');
    let rx = 0, ry = 0, mx = 0, my = 0, raf = 0;

    const onMove = (e) => {
      const g = e.target.closest?.('.glass');
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty('--mx', e.clientX - r.left + 'px');
        g.style.setProperty('--my', e.clientY - r.top + 'px');
      }
      const t = e.target.closest?.('[data-tilt]');
      $$('[data-tilt]').forEach((x) => { if (x !== t) x.style.transform = ''; });
      if (t && e.pointerType === 'mouse') {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 9}deg) translateZ(6px)`;
      }
      const m = e.target.closest?.('[data-magnet]');
      $$('[data-magnet]').forEach((x) => { if (x !== m) x.style.transform = ''; });
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }
      if (e.pointerType === 'mouse' && dot && ring) {
        mx = e.clientX; my = e.clientY;
        dot.style.opacity = ring.style.opacity = 1;
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
        ring.classList.toggle('big', !!e.target.closest('a,button,.tab,.card,[data-tilt]'));
      }
    };
    const onLeave = () => $$('[data-tilt],[data-magnet]').forEach((x) => (x.style.transform = ''));
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
      raf = requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);
}
