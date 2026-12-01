import { CONFIG } from '../data/config';
import { SITE } from '../data/site';
import ScrollWords from './ScrollWords';

export default function Footer() {
  return (
    <footer>
      <ScrollWords as="div" className="stay" text="E S H A N" />
      <div className="morse">Information Systems · Software Development</div>
      <ul>
        {CONFIG.nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>)}
      </ul>
      <small>{SITE.copyright}</small>
    </footer>
  );
}
