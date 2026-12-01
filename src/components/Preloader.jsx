import { useEffect, useState } from 'react';

export default function Preloader({ text }) {
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let v = 0, t;
    const iv = setInterval(() => {
      v = Math.min(100, v + Math.random() * 8 + 3);
      setP(v);
      if (v >= 100) {
        clearInterval(iv);
        t = setTimeout(() => setDone(true), 450);
      }
    }, 110);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, []);

  return (
    <div id="loader" className={done ? 'done' : ''}>
      <div className="half t" /><div className="half b" />
      <div className="ring">
        <svg viewBox="0 0 150 150">
          <circle className="bg" cx="75" cy="75" r="70" />
          <circle className="fg" cx="75" cy="75" r="70" style={{ strokeDashoffset: 440 - (440 * p) / 100 }} />
        </svg>
        <span><b>{Math.floor(p)}</b>%</span>
      </div>
      <h2>Loading portfolio</h2>
      <p>{text}</p>
    </div>
  );
}
