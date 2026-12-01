import { CONFIG } from '../data/config';

const Row = ({ text }) => Array.from({ length: 2 }, (_, i) => (
  <span className="band-group" key={i} aria-hidden={i > 0 ? 'true' : undefined}>
    {text.split('').map((char, index) => char === ' ' ? ' ' : <span className="band-char" key={`${index}-${char}`}>{char}</span>)}
  </span>
));

export default function Bands() {
  return (
    <>
      <div className="band"><div><Row text={CONFIG.bandA} /></div></div>
      <div className="band rev"><div><Row text={CONFIG.bandB} /></div></div>
    </>
  );
}
