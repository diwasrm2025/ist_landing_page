import { useState } from 'react';
import { useMediaQuery } from './useMediaQuery.js';

export function useMagneticMotion(enabled) {
  const allowed = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const [offset, setOffset] = useState('');
  return {
    style: { translate: enabled && allowed ? offset : undefined },
    onPointerMove: event => {
      if (!enabled || !allowed) return;
      const rect = event.currentTarget.getBoundingClientRect();
      setOffset(`${(event.clientX - rect.left - rect.width / 2) * 0.18}px ${(event.clientY - rect.top - rect.height / 2) * 0.3}px`);
    },
    onPointerLeave: () => setOffset(''),
  };
}
