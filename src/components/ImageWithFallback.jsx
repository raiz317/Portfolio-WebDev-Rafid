import { useState } from 'react';

export default function ImageWithFallback({ src, alt, className = '', fallback = '/images/placeholder.svg', ...props }) {
  const [imageSrc, setImageSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? fallback : imageSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (!failed) {
          setImageSrc(fallback);
          setFailed(true);
        }
      }}
      {...props}
    />
  );
}
