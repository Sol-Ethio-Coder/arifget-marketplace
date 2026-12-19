import { useState } from 'react';

export default function Avatar({ name, color, src, size, className = '' }) {
  const [failed, setFailed] = useState(false);
  const style = size ? { width: size, height: size, fontSize: size * 0.38 } : {};
  if (src && !failed) {
    return (
      <img
        className={`avatar-img ${className}`}
        src={src}
        alt={name}
        style={style}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('');
  return (
    <div className={`avatar ${className}`} style={{ background: color, ...style }} role="img" aria-label={name}>
      {initials}
    </div>
  );
}
