import { assetUrl } from '../utils/assetUrl.js';
import {Arrow,Reveal,SectionHeading} from '../components/InteriorUI.jsx';
import {descendants,first,textContent} from '../utils/referenceContent.js';

const destinations=['Tiruchirappalli International Airport','Tiruchirappalli Junction railway station','SRM Nagar Trichy Chennai Highway near Samayapuram 621105'];
const photos = [
  ['shared/travel/trichy-airport.jpg','Airport terminal'],
  ['shared/travel/cauvery-rail-hd.jpg','Cauvery railway bridge'],
  ['building/SRM Institute of Science and Technology - Tiruchirappalli.jpeg','SRM IST Tiruchirappalli campus'],
];
function TravelPhoto({index}) {
  const [path,alt]=photos[index];
  return <figure className="travel-photo">
    <img src={assetUrl('img/'+path)} loading="lazy" alt={alt}/>
  </figure>;
}
function TravelIcon({index}){
 return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{index===0?<><path d="m28 4-6 24-6-10-12-5L28 4ZM16 18l7-8M12 21l-4 7"/></>:index===1?<><rect x="8" y="3" width="16" height="22" rx="5"/><path d="M8 14h16M16 4v10M11 25l-3 5m13-5 3 5M10 29h12M12 19h.1m7.9 0h.1"/></>:<><path d="m10 3-6 26M22 3l6 26M16 4v5m0 5v4m0 5v5"/></>}</svg>;
}
export default function TravelSection({node}){
 const cards=descendants(node,item=>item.tag==='article');
 return <section id="travel" className="travel-section"><div className="wrap"><SectionHeading eyebrow="Plan your arrival" title={textContent(first(node,'h2'))}/><div className="travel-grid">{cards.map((card,index)=><Reveal as="article" className="travel-card" key={textContent(first(card,'h3'))} index={index}><TravelPhoto index={index}/><div className="travel-card-top"><span className="travel-icon"><TravelIcon index={index}/></span><span className="travel-number">{String(index+1).padStart(2,'0')}</span></div><h3>{textContent(first(card,'h3'))}</h3><p>{textContent(first(card,'p'))}</p><a className="travel-map-link" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(destinations[index])} target="_blank" rel="noopener noreferrer">View location<Arrow diagonal/></a></Reveal>)}</div></div></section>;
}
