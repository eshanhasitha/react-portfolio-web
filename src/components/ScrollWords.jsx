import { Fragment } from 'react';

// Text split into words that light up as it scrolls into view (driven by useScrollFx).
// Use "\n" in text for line breaks.
export default function ScrollWords({ as: Tag = 'p', text, className = '', ...rest }) {
  return (
    <Tag className={className} data-sw="" {...rest}>
      {text.split('\n').map((line, li) => {
        const words = line.split(/\s+/).filter(Boolean);
        return (
          <Fragment key={li}>
            {li > 0 && <br />}
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="sw">{w}</span>
                {i < words.length - 1 && ' '}
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </Tag>
  );
}
