import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router';

export default function RouteEffects() {
  const { key, pathname, search, hash } = useLocation();
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);
  useLayoutEffect(() => {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { id = ''; }
    if (['campus-life','institutions'].includes(id)) id = 'campus-institutions';
    if (id === 'campus-institutions' && /^\/(national|international)\/?$/.test(pathname)) id = 'advantages';
    let observer, timeout;
    const move = target => {
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const focusTarget = target || document.querySelector('main h1') || document.getElementById('main-content');
      if (focusTarget) {
        if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
        focusTarget.focus({ preventScroll: true });
      }
    };
    const target = id ? document.getElementById(id) : null;
    if (id && !target) {
      // Course, gallery and map code may still be loading on a direct deep link.
      observer = new MutationObserver(() => {
        const ready = document.getElementById(id);
        if (ready) { observer.disconnect(); clearTimeout(timeout); move(ready); }
      });
      observer.observe(document.getElementById('main-content'), { childList: true, subtree: true });
      timeout = setTimeout(() => { observer.disconnect(); move(null); }, 5000);
    } else move(target);
    return () => { observer?.disconnect(); clearTimeout(timeout); };
  }, [key, pathname, search, hash]);
  return null;
}
