import { Children, useEffect, useRef, useState } from 'react';

// Scroll-snap carousel with arrows, drag-to-scroll, dots and centre-scaling slides.
export default function Carousel({ className = '', children }) {
  const track = useRef(null);
  const [on, setOn] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const t = track.current;
    const slides = [...t.children];
    const update = () => {
      const tr = t.getBoundingClientRect();
      const mid = tr.left + tr.width / 2;
      let best = 0, bd = 1e9;
      slides.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        const n = Math.min(d / t.clientWidth, 0.8);
        s.style.transform = `scale(${1 - n * 0.1})`;
        s.style.opacity = 1 - n * 0.55;
        if (d < bd) { bd = d; best = i; }
      });
      setOn(best);
    };
    let down = false, sx = 0, sl = 0, moved = 0;
    const onDown = (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = t.scrollLeft; };
    const onUp = () => { down = false; t.classList.remove('drag'); };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      moved = Math.abs(dx);
      if (moved > 5) t.classList.add('drag');
      t.scrollLeft = sl - dx;
    };
    const onClick = (e) => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); } };

    t.addEventListener('scroll', update, { passive: true });
    t.addEventListener('pointerdown', onDown);
    t.addEventListener('pointermove', onMove);
    t.addEventListener('click', onClick, true);
    addEventListener('pointerup', onUp);
    addEventListener('resize', update);
    const id = setTimeout(update, 300);
    return () => {
      clearTimeout(id);
      t.removeEventListener('scroll', update);
      t.removeEventListener('pointerdown', onDown);
      t.removeEventListener('pointermove', onMove);
      t.removeEventListener('click', onClick, true);
      removeEventListener('pointerup', onUp);
      removeEventListener('resize', update);
    };
  }, [items.length]);

  const step = () => (track.current.children[0]?.offsetWidth || 300) + 26;
  const go = (dir) => track.current.scrollBy({ left: dir * step(), behavior: 'smooth' });
  const jump = (i) => track.current.children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

  return (
    <div className={`carousel ${className}`}>
      <button className="arrow l" onClick={() => go(-1)} aria-label="Previous">←</button>
      <div className="track" ref={track}>
        {items.map((c, i) => <div className="slide" key={i}>{c}</div>)}
      </div>
      <button className="arrow r" onClick={() => go(1)} aria-label="Next">→</button>
      <div className="dots">
        {items.map((_, i) => <i key={i} className={i === on ? 'on' : ''} onClick={() => jump(i)} />)}
      </div>
    </div>
  );
}
