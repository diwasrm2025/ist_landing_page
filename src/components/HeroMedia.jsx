import { assetUrl } from '../utils/assetUrl.js';
import { Arrow } from './InteriorUI.jsx';

// One visual for Home and for the shared inner-page hero.
export default function HeroMedia({ image, alt, caption, word, airport = false, className = '' }) {
  return <div className={`hero-media hero-media--single ${className}`} data-hero-images="1">
    <figure className="hero-single-photo"><img src={assetUrl(image)} alt={alt} width="1600" height="1100" fetchPriority="high" decoding="async"/></figure>
    <span className="hero-outline" aria-hidden="true">{Array.from(word).map((letter,index)=><span key={index} className={index===0?'hero-letter hero-letter--solid':'hero-letter'}>{letter}</span>)}</span>
    {caption && <div className="hero-media-caption"><span>{caption}</span><Arrow diagonal /></div>}
    {airport && <p className="hero-photo-credit">Airport photo: <a href="https://commons.wikimedia.org/wiki/File:TRZ_NITB_Roof.jpg" target="_blank" rel="noopener noreferrer">Deepu051993</a> / <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p>}
  </div>;
}
