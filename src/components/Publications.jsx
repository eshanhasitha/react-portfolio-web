import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import Carousel from './Carousel';

export default function Publications() {
  if (!CONFIG.publications?.length) return null;
  return (
    <section id="publications" className="pub">
      <span className="eyebrow reveal">Browse My Recent</span>
      <SplitText as="h2" className="title" text="Research Publications" />
      <Carousel>
        {CONFIG.publications.map((p, i) => (
          <article className="card glass" data-tilt="" key={i}>
            <div className="img"><SmartImg src={p.img} alt="Paper Preview" /></div>
            <div className="body">
              <div className="venue">
                <SmartImg src={p.logo} alt="Logo" />
                <div className="meta">{p.venue}<br />{p.date} · {p.place}</div>
              </div>
              <h3>{p.title}</h3>
              <h4 style={{ fontSize: '.8rem', color: 'var(--accent)' }}>Abstract</h4>
              <p className="abs">{p.abstract}</p>
              <h4 style={{ fontSize: '.8rem', color: 'var(--accent)' }}>Co-Authors</h4>
              <div className="authors">
                {p.authors.map((a, k) => (
                  <div className="author" key={k}>
                    <div className="av">
                      <SmartImg src={a[2]} alt={a[0][0]} />
                      <SmartImg className="af" src={a[3]} alt="" />
                    </div>
                    <div>{a[0]}<br /><small>{a[1]}</small></div>
                  </div>
                ))}
              </div>
              <div className="links">
                {p.links.map((l) => <a className="btn" href={l[1]} key={l[0]}>{l[0]}</a>)}
              </div>
            </div>
          </article>
        ))}
      </Carousel>
    </section>
  );
}
