import { useEffect, useRef } from 'react';
import { asset } from './SmartImg';

// Twinkling starfield canvas + optional video + shade + floating orbs.
export default function Background() {
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current, cx = c.getContext('2d');
    let W, H, st = [], raf = 0;
    const size = () => {
      W = c.width = innerWidth; H = c.height = innerHeight;
      st = Array.from({ length: Math.min(320, W / 4) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        z: Math.random() * 1.6 + 0.2, s: Math.random() * 0.35 + 0.05, t: Math.random() * 6,
      }));
    };
    size();
    addEventListener('resize', size);
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = '#fff';
      st.forEach((s) => {
        s.y += s.s * s.z; s.t += 0.03;
        if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        cx.globalAlpha = 0.25 + (0.45 * Math.abs(Math.sin(s.t)) * s.z) / 1.8;
        cx.fillRect(s.x, s.y, s.z, s.z);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  return (
    <>
      <canvas id="stars" ref={cv} />
      <video id="bgvideo" autoPlay muted loop playsInline>
        <source src={asset('assets/background-mobile.mp4')} type="video/mp4" media="(max-width:767px)" />
        <source src={asset('assets/background.mp4')} type="video/mp4" />
      </video>
      <div className="shade" />
      <div className="orb a" /><div className="orb b" /><div className="orb c" />
    </>
  );
}
