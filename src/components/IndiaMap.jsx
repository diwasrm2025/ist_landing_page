import { useEffect, useRef, useState } from 'react';
import { india } from '../data/india.js';
import { institutionLocations } from '../utils/institutions.js';
import { assetUrl } from '../utils/assetUrl.js';
import ActionLink from './ActionLink.jsx';
import '../styles/map-institutions.css';
const locations=institutionLocations;

const places=[['Trichy',78.70,10.79],['Chennai',80.27,13.08]];
export default function IndiaMap(){
 const [zoomed,setZoomed]=useState(false),[selected,setSelected]=useState('Trichy'),[bounds,setBounds]=useState(null),[view,setView]=useState(india.v);const tn=useRef(null),frame=useRef(null);
 useEffect(()=>{const b=tn.current.getBBox();setBounds({x:b.x,y:b.y,width:b.width,height:b.height});},[]);
 useEffect(()=>{if(!bounds)return;const from=view.split(' ').map(Number),to=zoomed?[bounds.x-15,bounds.y-10,bounds.width+30,bounds.height+20]:india.v.split(' ').map(Number);const start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:800;const tick=now=>{const p=Math.min((now-start)/duration,1),e=1-(1-p)**3;setView(from.map((n,i)=>n+(to[i]-n)*e).join(' '));if(p<1)frame.current=requestAnimationFrame(tick);};frame.current=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame.current);},[zoomed,bounds]);
 const zoom=()=>{setZoomed(v=>!v);};const press=fn=>e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};
 const entries=locations.filter(location=>location.city===selected.toLowerCase())
   .flatMap(location=>location.institutions.map(item=>({...item,location:location.label})));
 return <div className={`india ${zoomed?'zoomed':''}`}><div className="map-stage"><button type="button" className="btn glass sm zoom" onClick={zoom} aria-pressed={zoomed}>{zoomed?'Back to India':'Show Tamil Nadu'}</button><svg viewBox={view} role="group" aria-label="Map of India">{india.l.map(([id,name,d])=><path key={id} ref={id==='tn'?tn:undefined} d={d} className={id==='tn'?'tn':'state'} {...(id==='tn'?{tabIndex:0,role:'button','aria-label':'Show Tamil Nadu',onClick:()=>{if(!zoomed)zoom();},onKeyDown:press(()=>{if(!zoomed)zoom();})}:{})}><title>{name}</title></path>)}<g className="pins">{bounds&&places.map(p=><g key={p[0]} role="button" tabIndex={zoomed?0:-1} aria-label={p[0]} aria-pressed={zoomed&&selected===p[0]} transform={`translate(${bounds.x+(p[1]-76.23)/4.12*bounds.width} ${bounds.y+(13.56-p[2])/5.49*bounds.height})`} onClick={()=>setSelected(p[0])} onKeyDown={press(()=>setSelected(p[0]))}><circle r="3.5"/><text x="-6" y="2.5" textAnchor="end">{p[0]}</text></g>)}</g></svg></div><div className="map-institutions">
   <div className="map-institutions-heading">
     <span className="editorial-label">Find your institution</span>
     <h3>{selected==='Trichy'?'Tiruchirappalli':'Chennai'}</h3>
     <p>Explore the institutions and take your next step.</p>
   </div>
   <div className="map-city-controls" role="group" aria-label="Choose institution city">
     {places.map(([city])=><button key={city} type="button" aria-pressed={selected===city} onClick={()=>setSelected(city)}>{city}</button>)}
   </div>
   <p className="map-institution-status" role="status">{entries.length} institutions in {selected==='Trichy'?'Tiruchirappalli':'Chennai'}</p>
   <div key={selected} className="map-institution-list" role="region" aria-label={'Institutions in '+selected} tabIndex={0}>
     {entries.map(item=><article className="map-institution-card" key={item.id}>
       <div className="map-institution-card-copy">
         <div className="map-school">
           <img src={assetUrl(item.logo)} width="48" height="48" alt="" loading="lazy"/>
           <div><small>{item.location}</small><h4>{item.name}</h4></div>
         </div>
         <div className="map-institution-actions">
           <ActionLink to={item.website} variant="glass" size="sm" className="institution-website" aria-label={'Website: '+item.name}>Website</ActionLink>
           {item.applyNowLink&&<ActionLink to={item.applyNowLink} size="sm" aria-label={'Apply now: '+item.name}>Apply Now</ActionLink>}
         </div>
       </div>
     </article>)}
   </div>
 </div></div>;
}
