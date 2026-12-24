import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [scroll, setScroll] = useState({ solid: false, progress: 0 });
  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      const solid = window.scrollY > 40;
      setScroll(previous => previous.solid === solid && previous.progress === progress ? previous : { solid, progress });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    paint();
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return scroll;
}
