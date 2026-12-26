import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

// The progress animation is the clock. Pausing it preserves the time remaining.
export default function RotationTimer({ index, seconds, label, showProgress = true, onAdvance }) {
  const ref = useRef(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const section = ref.current.closest('section');
    const visibility = () => setHidden(document.hidden);
    const focus = event => setReading(event.target !== section && !ref.current.contains(event.target)
      && event.target.matches('select, :focus-visible'));
    const blur = () => setReading(false);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section);
    document.addEventListener('visibilitychange', visibility);
    section.addEventListener('focusin', focus);
    section.addEventListener('focusout', blur);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      section.removeEventListener('focusin', focus);
      section.removeEventListener('focusout', blur);
    };
  }, []);

  const running = !reduced && !paused && !reading && visible && !hidden;
  const clock = {
    style: { animationDuration:seconds+'s', animationPlayState:running?'running':'paused' },
    onAnimationEnd: event => { if (event.target === event.currentTarget && running) onAdvance(); },
  };
  return <div ref={ref} className="rotation-timer">
    {showProgress && <>
      <span>{reduced ? 'Manual navigation' : label + ' / ' + seconds + 's'}</span>
      <div className="rotation-track" aria-hidden="true"><i key={index} {...clock} /></div>
    </>}
    {!showProgress && <span key={index} className="rotation-clock" aria-hidden="true" {...clock} />}
    {!reduced && <button type="button" onClick={() => setPaused(value => !value)}
      aria-label={(paused ? 'Resume ' : 'Pause ') + label.toLowerCase()}>
      {paused ? '▶ Resume' : 'Ⅱ Pause'}
    </button>}
  </div>;
}
