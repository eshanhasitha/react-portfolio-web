import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const pad = (n) => String(n).padStart(2, '0');

// Pinned stack of image cards: as you scroll they fling away and the next one comes forward.
export default function Gallery() {
  const G = CONFIG.gallery || [], n = G.length;
  const wrap = useRef(null), stack = useRef(null), bar = useRef(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!n || !stack.current || !wrap.current || !bar.current) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const cards = [...stack.current.children];
    let raf = 0, cur = 0;
    const update = () => {
      raf = 0;
      const r = wrap.current.getBoundingClientRect(), vh = innerHeight, total = r.height - vh;
      if (r.bottom < -vh || r.top > vh * 2) return;
      const t = clamp((clamp(-r.top / total) - 0.04) / 0.92), f = t * (n - 1);
      const round = Math.round(f);
      if (round !== cur) { cur = round; setIdx(round); }
      bar.current.style.width = (t * 100).toFixed(1) + '%';
      cards.forEach((c, i) => {
        const d = i - f, a = Math.abs(d), side = i % 2 ? 1 : -1;
        let x = 0, y = 0, rot = 0, sc = 1, op = 1;
        if (d <= 0) {
          x = side * a * 45; y = -a * vh * 0.22; rot = side * a * 18; sc = 1 - a * 0.12; op = clamp(1 - a * 1.3);
        } else {
          y = d * 26; sc = 1 - d * 0.07; rot = -side * d * 2.5; op = clamp(1 - Math.max(0, d - 2.2) * 0.7);
        }
        c.style.transform = `translate3d(${x.toFixed(1)}%,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = d <= 0 ? 100 + i : 100 - Math.round(a * 10);
        c.style.setProperty('--a', (1 - clamp(a)).toFixed(3));
        c.style.setProperty('--py', (d * -34).toFixed(1));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', update);
    update();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', update);
    };
  }, [n]);

  if (!n) return null;

  return (
    <section id="gallery" className="gal" style={{ paddingBottom: 0 }}>
      <span className="eyebrow reveal">Scroll to Explore</span>
      <SplitText as="h2" className="title" text="Moments in Motion" />
      <div className="gal-wrap" ref={wrap} style={{ '--n': n }}>
        <div className="gal-stage">
          <div className="gal-cards" ref={stack}>
            {G.map((g, i) => (
              <div className="gcard glass" key={i}>
                <div className="gin"><SmartImg src={g.img} alt={g.title} /></div>
                <span className="gtag">{pad(i + 1)}</span>
              </div>
            ))}
          </div>
          <div className="gal-info glass swap">
            <span id="galNum">{pad(idx + 1)} / {pad(n)}</span>
            <h3 id="galTitle" key={'t' + idx}>{G[idx].title}</h3>
            <p id="galText" key={'p' + idx}>{G[idx].text}</p>
            <div className="gal-bar"><i ref={bar} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
