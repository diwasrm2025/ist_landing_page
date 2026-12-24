import { useEffect } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { assets } from '../data/assets.js';
import { assetUrl } from '../utils/assetUrl.js';

export default function BootLoader() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const timeout = setTimeout(() => root.classList.add('loaded'), reduced ? 0 : 600);
    return () => { clearTimeout(timeout); root.classList.remove('js', 'loaded'); };
  }, [reduced]);
  return <div id="loader" aria-hidden="true"><div className="seal"><img src={assetUrl(assets.emblem)} alt="" width="104" height="104" /></div></div>;
}
