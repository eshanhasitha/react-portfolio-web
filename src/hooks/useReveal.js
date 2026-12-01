import { useEffect } from 'react';

// Fades/slides elements in once, the first time they scroll into view.
export default function useReveal() {
  useEffect(() => {
    const timers = [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target;
          t.classList.add('in');
          timers.push(setTimeout(() => t.classList.add('done'), 1100));
          io.unobserve(t);
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal,.title,#hero h1').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
}
