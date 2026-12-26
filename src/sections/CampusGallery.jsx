import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectFade, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import RotationTimer from '../components/RotationTimer.jsx';
import ActionLink from '../components/ActionLink.jsx';
import { Reveal, SectionHeading } from '../components/InteriorUI.jsx';
import { useLocation, useSearchParams } from 'react-router';
import { institutionsForCity } from '../utils/institutions.js';
import { galleryPhotos } from '../data/interiorDesign.js';
import { assetUrl } from '../utils/assetUrl.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import '../styles/campus-institutions.css';


function Actions({ campus }) {
  return <div className="campus-gallery-actions">
    <ActionLink to={campus.website} variant="ghost" size="sm" aria-label={'Website: ' + campus.name}>Website</ActionLink>
    {campus.applyNowLink && <ActionLink to={campus.applyNowLink} size="sm" aria-label={'Apply now: ' + campus.name}>Apply Now</ActionLink>}
  </div>;
}

function InstitutionPicker({ campuses, index, onChoose }) {
  return <div className="school-picker" role="group" aria-label="Choose an institution">
    <label className="school-select">Choose an institution
      <select value={index} onChange={event => onChoose(Number(event.target.value))}>
        {campuses.map((item, i) => <option key={item.id} value={i}>{item.name}</option>)}
      </select>
    </label>
    {campuses.map((item, i) => <button key={item.id} type="button" aria-label={item.name}
      aria-pressed={index === i} onClick={() => onChoose(i)}>
      <img src={assetUrl(item.logo)} alt="" width="40" height="40" loading="lazy" />
      <strong>{item.name}</strong>
    </button>)}
  </div>;
}

export default function CampusGallery({ city = 'trichy' }) {
  const trichy = city === 'trichy';
  const swiper = useRef(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const campuses = institutionsForCity(city).map(item => ({
    ...item, image: galleryPhotos[item.id] ?? item.image,
  }));
  const { key } = useLocation();
  const [params] = useSearchParams();
  const initial = Math.max(0, campuses.findIndex(item => item.id === params.get('institution')));
  const [index, setIndex] = useState(initial);
  const active = campuses[index];
  const choose = i => swiper.current?.slideTo(i);
  const timer = <RotationTimer showProgress={false} label="Institutions" seconds={6} index={index}
    onAdvance={() => choose((index + 1) % campuses.length)} />;

  return <section id="campus-institutions" className="campus-schools">
    <div className="wrap">
      <SectionHeading eyebrow={trichy ? 'Tiruchirappalli' : 'Chennai'} title="Campus Institutions" />
      <Reveal className="school-layout">
        <div className="school-feature">
          <Swiper key={key} initialSlide={initial} rewind effect="fade" fadeEffect={{ crossFade:true }} modules={[A11y, EffectFade, Keyboard]}
            keyboard={{ enabled: true, onlyInViewport: true }} speed={reduced ? 0 : 720}
            onSwiper={instance => { swiper.current = instance; setIndex(instance.activeIndex); }}
            onSlideChange={instance => setIndex(instance.activeIndex)}>
            {campuses.map((item, i) => <SwiperSlide key={item.id} inert={i !== index}>
              <div className="campus-frame">
                <img src={assetUrl(item.image)} alt={item.name} loading={i === index ? 'eager' : 'lazy'} decoding="async" />
              </div>
            </SwiperSlide>)}
          </Swiper>
          <div className="school-details">
            <div className="campus-identity" key={active.id}>
              <img src={assetUrl(active.logo)} alt="" width="68" height="68" />
              <h3>{active.name}</h3>
            </div>
            <Actions campus={active} />
          </div>
          <div className="school-controls">
            {timer}
          </div>
        </div>
        <InstitutionPicker campuses={campuses} index={index} onChoose={choose} />
      </Reveal>
    </div>

  </section>;
}
