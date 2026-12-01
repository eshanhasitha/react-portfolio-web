import { SITE } from '../data/site';
import SmartImg from './SmartImg';
import SplitText from './SplitText';

export default function Contact() {
  const c = SITE.contact;
  return (
    <section id="contact">
      <span className="eyebrow reveal">Get in Touch</span>
      <SplitText as="h2" className="title" text="Contact Me" />
      <div className="contact-grid">
        <div className="c-list">
          {c.items.map((it) => (
            <a className="c-item glass reveal" href={it.href} key={it.label} target={it.href.startsWith('http') ? '_blank' : undefined} rel={it.href.startsWith('http') ? 'noreferrer' : undefined}>
              {it.iconType === 'phone' ? (
                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" aria-label={it.alt} role="img">
                  <path d="M5 3.5h3.2l1.6 4.1-2 1.5a15.7 15.7 0 0 0 7.1 7.1l1.5-2 4.1 1.6V19a2 2 0 0 1-2.2 2A17.3 17.3 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : <SmartImg src={it.icon} alt={it.alt} />}
              <div><small>{it.label}</small>{it.value}</div>
            </a>
          ))}
        </div>
        <div className="map glass reveal">
          <iframe loading="lazy" title={`Map showing ${c.city}`} src={c.mapEmbedUrl} />
          <div className="loc"><small>Based in</small>{c.city}</div>
        </div>
      </div>
    </section>
  );
}
