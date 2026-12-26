import { useEffect, useRef, useState } from 'react';

const pending = new Map();
let observer;

export function useReveal() {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || revealed) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reveal = () => setRevealed(true);
    if (motion.matches || !window.IntersectionObserver) {
      reveal();
      return;
    }
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) pending.get(entry.target)?.();
      }
    }, { rootMargin: '0px 0px 40px' });
    pending.set(node, reveal);
    observer.observe(node);
    node.addEventListener('focusin', reveal);
    motion.addEventListener('change', reveal);
    return () => {
      observer.unobserve(node);
      pending.delete(node);
      node.removeEventListener('focusin', reveal);
      motion.removeEventListener('change', reveal);
    };
  }, [revealed]);
  return { ref, className: revealed ? 'in' : '' };
}
