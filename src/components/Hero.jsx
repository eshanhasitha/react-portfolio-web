import { useEffect, useState } from 'react';
import { CONFIG } from '../data/config';
import { SITE } from '../data/site';
import SmartImg, { asset } from './SmartImg';
import SplitText from './SplitText';

function useTypewriter(roles) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    let r = 0, c = 0, del = false, t;
    const tick = () => {
      const s = roles[r];
      setTxt(s.slice(0, c));
      if (!del && c === s.length) { del = true; t = setTimeout(tick, 1800); return; }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      c += del ? -1 : 1;
      t = setTimeout(tick, del ? 25 : 55);
    };
    tick();
    return () => clearTimeout(t);
  }, [roles]);
  return txt;
}

export default function Hero() {
  const typed = useTypewriter(CONFIG.roles);
  return (
    <section id="hero">
      <SplitText as="h1" text={SITE.name} />
      <p className="role reveal"><span>{typed}</span><span className="cursor" /></p>
      <div className="badges reveal">
        <div className="badge glass"><SmartImg src="assets/university-logo.jpg" alt="Sabaragamuwa University of Sri Lanka emblem" />{SITE.degree}</div>
      </div>
      <div className="hero-btns reveal">
        <a className="btn solid" data-magnet="" href={asset(SITE.cv)}>Download CV</a>
        <a className="btn" data-magnet="" href="#contact">Contact Info</a>
      </div>
      <div className="scroll-ind" />
    </section>
  );
}
