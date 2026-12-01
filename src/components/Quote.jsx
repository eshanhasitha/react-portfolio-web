import { SITE } from '../data/site';
import ScrollWords from './ScrollWords';

export default function Quote() {
  return (
    <section style={{ paddingBlock: 60 }}>
      <div className="quote glass reveal">
        <div className="q">&ldquo;</div>
        <ScrollWords text={SITE.quote.text} />
        <cite>{SITE.quote.cite}</cite>
      </div>
    </section>
  );
}
