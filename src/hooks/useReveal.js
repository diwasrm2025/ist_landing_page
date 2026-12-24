import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from './useMediaQuery.js';

export function useReveal() {
  const ref = useRef(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) { setRevealed(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setRevealed(true); observer.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reduced]);
  return { ref, className: revealed || reduced ? 'in' : '' };
}
