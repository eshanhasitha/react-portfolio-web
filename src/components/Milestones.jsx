import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import ScrollWords from './ScrollWords';

export default function Milestones() {
  const milestones = CONFIG.milestones || [];
  if (!milestones.length) return null;
  return (
    <section id="milestones">
      <span className="eyebrow reveal">Defining Moments of My Path</span>
      <SplitText as="h2" className="title" text="Milestones" />
      <div className="timeline">
        {milestones.map((m, i) => (
          <div className="ms" key={i}>
            <div className="ms-img glass reveal">
              {m[2] && <div className="in2"><SmartImg data-par="" src={m[2]} alt="Photo" /></div>}
            </div>
            <div className="ms-text glass reveal">
              <h3>{m[0]}</h3>
              <ScrollWords text={m[1]} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
