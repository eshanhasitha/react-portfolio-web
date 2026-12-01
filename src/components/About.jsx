import { Fragment } from 'react';
import { SITE } from '../data/site';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import ScrollWords from './ScrollWords';

const Lines = ({ lines }) =>
  lines.map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {l.b ? <b>{l.t}</b> : l.t}
    </Fragment>
  ));

export default function About() {
  const a = SITE.about;
  return (
    <section id="about">
      <span className="eyebrow reveal">Get to Know More</span>
      <SplitText as="h2" className="title" text="About Me" />
      <div className="about-grid">
        <div className="about-pic glass reveal" data-tilt="">
          <div className="inner"><SmartImg data-par="" src="assets/me.jpeg" alt="Eshan Hasitha" /></div>
        </div>
        <div>
          <div className="cards2">
            {a.education.map((item) => (
              <article className="info-card education-card glass reveal" data-tilt="" key={item.title}>
                <div className="education-copy">
                  <h3>{item.title}</h3>
                  <p><b>{item.qualification}</b><br />{item.institution}<br />{item.dates}</p>
                </div>
              </article>
            ))}
            <div className="info-card glass reveal" data-tilt="">
              <SmartImg className="bgimg" src="assets/company-card.png" alt="" hideOnError />
              <h3>Experience</h3>
              <p><Lines lines={a.experience} /></p>
            </div>
          </div>
          <div className="about-text reveal">
            {a.paragraphs.map((p, i) => <ScrollWords key={i} text={p} />)}
          </div>
        </div>
      </div>
      <div className="tagline reveal">
        <span className="l1">{a.tagline[0]}</span>
        <span className="l2">{a.tagline[1]}</span>
      </div>
    </section>
  );
}
