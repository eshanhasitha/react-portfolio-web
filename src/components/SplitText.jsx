import { Fragment } from 'react';

// Heading whose words slide up one by one when it enters the viewport.
export default function SplitText({ as: Tag = 'span', text, className = '', ...rest }) {
  return (
    <Tag className={className} {...rest}>
      {text.split(/\s+/).map((w, i, arr) => (
        <Fragment key={i}>
          <span className="w"><span style={{ '--i': i }}>{w}</span></span>
          {i < arr.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  );
}
