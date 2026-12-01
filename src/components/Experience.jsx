import { SITE } from '../data/site';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import ScrollWords from './ScrollWords';

export default function Experience() {
  const e = SITE.experience;
  return (
    <section id="experience">
      <span className="eyebrow reveal">Explore My</span>
      <SplitText as="h2" className="title" text="Professional Experience" />
      <div className="exp-card glass reveal">
        <div className="exp-head">
          <SmartImg src="https://cdn.simpleicons.org/github/ff6b35" alt="Project work" />
          <div><h3>{e.company}</h3><small>{e.location}</small></div>
        </div>
        {e.roles.map((r, i) => (
          <div className="role-block" key={i}>
            <h4>
              {r.title}
              {r.current && <span className="now">Current</span>}
              {r.link && <a className="link" href={r.link.href}>{r.link.label}</a>}
            </h4>
            {r.date && <ScrollWords as="div" className="date" text={r.date} />}
            {r.bullets && (
              <ul>
                {r.bullets.map((b, k) => <ScrollWords as="li" key={k} text={b} />)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
