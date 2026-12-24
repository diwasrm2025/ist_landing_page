import {useRef,useState} from 'react';
import {Swiper,SwiperSlide} from 'swiper/react';
import {A11y,Keyboard} from 'swiper/modules';
import 'swiper/css';
import DetailDialog from '../components/DetailDialog.jsx';
import ActionLink from '../components/ActionLink.jsx';
import {Arrow,SectionHeading} from '../components/InteriorUI.jsx';
import {institutionsForCity} from '../utils/institutions.js';
import {assetUrl} from '../utils/assetUrl.js';
import SiteLink from '../components/SiteLink.jsx';
import {useMediaQuery} from '../hooks/useMediaQuery.js';

export default function CampusGallery({city='trichy'}){
 const swiper=useRef(null),reduced=useMediaQuery('(prefers-reduced-motion: reduce)');
 const [selected,setSelected]=useState(null),[position,setPosition]=useState({index:0,end:false});
 const campuses=institutionsForCity(city);
 const update=instance=>setPosition({index:instance.activeIndex,end:instance.isEnd});
 return <section id="campus-life" className="campus-gallery"><div className="wrap"><SectionHeading eyebrow="Picture your next chapter" title="A Closer Look at Campus"><p>Explore all {campuses.length} institution entries in {city==='chennai'?'Chennai':'Tiruchirappalli'}.</p></SectionHeading>
 <div className="gallery-controls"><span aria-live="polite">{String(position.index+1).padStart(2,'0')} / {String(campuses.length).padStart(2,'0')} · Swipe to explore</span><div><button type="button" aria-label="Previous campus photos" disabled={position.index===0} onClick={()=>swiper.current?.slidePrev()}><span className="reverse-arrow"><Arrow/></span></button><button type="button" aria-label="Next campus photos" disabled={position.end} onClick={()=>swiper.current?.slideNext()}><Arrow/></button></div></div>
 <Swiper className="campus-photo-rail campus-swiper" modules={[A11y,Keyboard]} keyboard={{enabled:true,onlyInViewport:true}} a11y={{containerMessage:'Institution campus photographs',slideLabelMessage:'Institution {{index}} of {{slidesLength}}'}} speed={reduced?0:500} slidesPerView={1.05} spaceBetween={16} breakpoints={{560:{slidesPerView:1.4,spaceBetween:20},860:{slidesPerView:2,spaceBetween:24},1920:{slidesPerView:3,spaceBetween:28},2560:{slidesPerView:4,spaceBetween:28}}} onSwiper={instance=>{swiper.current=instance;update(instance)}} onSlideChange={update} onResize={update}>{campuses.map((institution,index)=><SwiperSlide key={institution.id}><article className="campus-institution-slide" data-institution-id={institution.id}><button className="campus-photo" type="button" onClick={()=>setSelected(institution)} aria-label={'Enlarge photograph: '+institution.name}><img src={assetUrl(institution.image)} alt={institution.name} loading="lazy" width="1100" height="750"/><div><span>{String(index+1).padStart(2,'0')} / {String(campuses.length).padStart(2,'0')}</span><h3>{institution.name}</h3><Arrow diagonal/></div></button><div className="campus-gallery-actions"><ActionLink to={institution.website} variant="ghost" size="sm" aria-label={'Website: '+institution.name}>Website</ActionLink><ActionLink to={institution.applyNowLink} size="sm" aria-label={'Apply now: '+institution.name}>Apply Now</ActionLink></div></article></SwiperSlide>)}</Swiper>
 <SiteLink className="text-link" to={'/'+city+'#institutions'}>Explore the institution directory<Arrow/></SiteLink></div>
 {selected&&<DetailDialog title={selected.name} onDismiss={()=>setSelected(null)}><img className="campus-dialog-photo" src={assetUrl(selected.image)} alt={selected.name} width="1100" height="750"/><div className="dialog-body"><div className="campus-gallery-actions"><ActionLink to={selected.website} variant="ghost">Website</ActionLink><ActionLink to={selected.applyNowLink}>Apply Now</ActionLink></div></div></DetailDialog>}</section>;
}
