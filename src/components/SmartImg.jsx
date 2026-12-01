import { useState } from 'react';

const base = import.meta.env.BASE_URL;
export const asset = (s) => (/^(https?:)?\/\//.test(s) ? s : base + s.replace(/^\//, ''));

// <img> that falls back to a labelled placeholder when the file is missing.
export default function SmartImg({ src, alt = '', className = '', style, hideOnError = false, ...rest }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) {
    if (hideOnError) return null;
    return (
      <div className={`ph ${className}`} style={style} {...rest}>
        {alt}
      </div>
    );
  }
  return <img src={asset(src)} alt={alt} className={className} style={style} onError={() => setBad(true)} {...rest} />;
}
