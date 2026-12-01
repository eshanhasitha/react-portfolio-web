import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import Carousel from './Carousel';

export default function Achievements() {
  return (
    <section id="achievements" className="achv">
      <span className="eyebrow reveal">Highlights</span>
      <SplitText as="h2" className="title" text="Achievements" />
      <Carousel>
        {CONFIG.achievements.map((a) => (
          <article className="card glass" data-tilt="" key={a.name}>
            <div className="body">
              <div className="medal-row">
                <a className="award-logo-link" href={a.url} target="_blank" rel="noreferrer" aria-label={`Open ${a.name}`}>
                  <SmartImg className="color-logo award-logo" src={a.logo} alt={a.logoAlt || a.name} />
                </a>
                {a.date && <span className="meta">{a.date}</span>}
              </div>
              <h3 className="rank">{a.rank}</h3>
              <div style={{ fontWeight: 500 }}>{a.name}</div>
              <p>{a.text}</p>
              <div className="links"><a className="btn" href={a.url} target="_blank" rel="noreferrer">View achievement</a></div>
            </div>
          </article>
        ))}
      </Carousel>
    </section>
  );
}
