import { SITE } from '../data/site';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import ScrollWords from './ScrollWords';

export default function Fyp() {
  const f = SITE.fyp;
  return (
    <section id="fyp">
      <div className="fyp">
        <span className="eyebrow reveal">Education</span>
        <SplitText as="h2" className="title" text="Education" />
        <div className="fyp-box glass reveal">
          <div>
            <h3>{f.title}</h3>
            <ScrollWords text={f.text} />
            <a className="btn university-link" href="https://www.sab.ac.lk/" target="_blank" rel="noreferrer">Visit Sabaragamuwa University of Sri Lanka</a>
          </div>
          <div className="fyp-emblem glass">
            <SmartImg src="assets/university-logo.jpg" alt="Sabaragamuwa University of Sri Lanka emblem" />
            <span>July 2024 – July 2028</span>
          </div>
        </div>
      </div>
    </section>
  );
}
