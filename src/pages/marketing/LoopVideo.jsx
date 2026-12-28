import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { usePictureUrl } from '@/hooks/usePictureUrl';

// A silent looping clip. It plays only while on screen, and not at all when
// the visitor prefers reduced motion (they get the poster and the controls).
export default function LoopVideo({ video, poster, label, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const pictureUrl = usePictureUrl();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play()?.catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={video}
      poster={pictureUrl(poster)}
      muted
      loop
      playsInline
      preload="none"
      controls={reduced}
      aria-label={label}
      className={className}
    />
  );
}
