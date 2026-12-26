import { useState } from 'react';
import DetailDialog from '../components/DetailDialog.jsx';
import { Arrow, Reveal, SectionHeading } from '../components/InteriorUI.jsx';
import { destinationAssets } from '../data/interiorDesign.js';
import { assetUrl } from '../utils/assetUrl.js';
import '../styles/galleries.css';

const photo = place => assetUrl(place.image);

export default function DestinationGallery({ city = 'trichy' }) {
  const [place, select] = useState(null);
  return <section id="heritage" className="destination-section">
    <div className="wrap">
      <SectionHeading eyebrow={city === 'chennai' ? 'In and around Chennai' : 'In and around Trichy'} title="Discover Life Beyond the Campus" />
      <div className="place-grid">
        {destinationAssets[city].map((item, index) => <Reveal as="button" index={index % 5} key={item.image} type="button" className="place-tile"
          aria-haspopup="dialog" onClick={() => select(item)}>
          <img src={photo(item)} alt="" loading="lazy" />
          <span className="place-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span className="place-expand"><Arrow diagonal /></span>
          <span className="place-label">
          <span className="place-kind">{item.subtitle}</span>
          <strong>{item.title}</strong>
          <span className="place-address">
            <svg width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
            </svg>{item.address}
          </span>
          </span>
        </Reveal>)}
      </div>
    </div>
    {place && <DetailDialog title={place.title} onDismiss={() => select(null)} className="destination-detail">
      <img className="place-full" src={photo(place)} alt={place.title} />
      <div className="dialog-body">
        <span className="editorial-label">{place.subtitle}</span>
        <p>{place.address}</p>
        <div className="detail-actions">
          <a className="btn navy" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(
            (['Thanjavur','Samayapuram','Srirangam'].includes(place.title) ? place.subtitle : place.title) + ', ' + place.address
          )} target="_blank" rel="noopener noreferrer">View on map<Arrow diagonal /></a>
        </div>
      </div>
    </DetailDialog>}
  </section>;
}
