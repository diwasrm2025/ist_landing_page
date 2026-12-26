import { useLayoutEffect, useState } from 'react';
import { assets } from '../data/assets.js';
import { assetUrl } from '../utils/assetUrl.js';

export default function BootLoader() {
  const [finished, setFinished] = useState(false);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    let active = true;
    let removal;
    const finish = () => {
      if (!active || root.classList.contains('loaded')) return;
      root.classList.add('loaded');
      removal = setTimeout(() => setFinished(true), 950);
    };
    const limit = setTimeout(finish, 1800);
    const frame = requestAnimationFrame(() => {
      const hero = document.querySelector('main img[fetchpriority="high"], main img:not([loading="lazy"])');
      Promise.allSettled([hero?.decode?.(), document.fonts?.ready]).then(finish);
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      setFinished(true);
    }
    return () => {
      active = false;
      clearTimeout(limit);
      clearTimeout(removal);
      cancelAnimationFrame(frame);
      root.classList.remove('js', 'loaded');
    };
  }, []);
  return finished ? null : <div id="loader" aria-hidden="true">
    <div className="seal"><img src={assetUrl(assets.emblem)} alt="" width="104" height="104" /></div>
  </div>;
}
