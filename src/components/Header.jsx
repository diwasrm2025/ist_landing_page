import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { site, institutionLinks } from '../data/site.js';
import { assets } from '../data/assets.js';
import { assetUrl } from '../utils/assetUrl.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import SiteLink from './SiteLink.jsx';
import ActionLink from './ActionLink.jsx';

const admissions = [{label:'National Admission',to:'/national'},{label:'International Admission',to:'/international'}];
export default function Header({ solid }) {
  const [menuOpen,setMenuOpen]=useState(false);
  const [open,setOpen]=useState(null);
  const mobile=useMediaQuery('(max-width: 1080px)');
  const {pathname:route,hash,key}=useLocation();
  const pathname=route.replace(/\/$/,'')||'/';
  const root=useRef(null),burger=useRef(null),keyboardOpen=useRef(false);
  useEffect(()=>{setMenuOpen(false);setOpen(null);},[key,mobile]);
  useEffect(()=>{if(menuOpen&&mobile)root.current?.querySelector('#menu a')?.focus();},[menuOpen,mobile]);
  useEffect(()=>{if(open&&keyboardOpen.current){root.current?.querySelector(`#${open}-links a`)?.focus();keyboardOpen.current=false;}},[open]);
  useEffect(()=>{
    const outside=e=>{if(!root.current?.contains(e.target)){setOpen(null);setMenuOpen(false);}};
    const escape=e=>{if(e.key!=='Escape')return;if(open){setOpen(null);root.current?.querySelector(`[aria-controls="${open}-links"]`)?.focus();}else if(menuOpen){setMenuOpen(false);burger.current?.focus();}};
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[open,menuOpen]);
  const active=to=>to.includes('#')?pathname+hash===to:pathname===to;
  const link=(item)=><SiteLink key={item.to} to={item.to} className={active(item.to)?'active':undefined} aria-current={active(item.to)?(item.to.includes('#')?'location':'page'):undefined}>{item.label}</SiteLink>;
  const disclosure=(id,label,items)=><div className="shared-nav-disclosure"><button className="institution-trigger" type="button" aria-expanded={open===id} aria-controls={`${id}-links`} onClick={()=>setOpen(open===id?null:id)} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();keyboardOpen.current=true;setOpen(id);}}}>{label}<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></button><div className="institution-links" id={`${id}-links`} hidden={open!==id}>{items.map(link)}</div></div>;
  return <header ref={root} className={`over shared-header${solid?' solid':''}${menuOpen?' menu-open':''}`} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)){setOpen(null);setMenuOpen(false);}}}><div className="bar"><SiteLink className="brand" to="/" aria-label="SRM IST Tiruchirappalli home"><img src={assetUrl(assets.logo)} alt={site.name} width="640" height="284"/></SiteLink><nav id="menu" aria-label="Main" className={menuOpen?'open':''} inert={mobile&&!menuOpen?true:undefined} onClick={e=>{if(e.target.closest('a')){setOpen(null);setMenuOpen(false);}}}>{link({label:'Home',to:'/'})}{disclosure('admissions','Admission',admissions)}{link({label:'Programme',to:'/programmes'})}{disclosure('institution','Institution',institutionLinks.map(item=>({...item,label:item.to==='/trichy'?'Trichy':'Chennai'})))}<div className="drawer"><ActionLink to={site.portal} variant="ghost">Register</ActionLink><ActionLink to={site.portal} variant="ghost">Log in</ActionLink></div></nav><div className="cta"><ActionLink to={site.portal} size="sm">Apply Now</ActionLink><button ref={burger} type="button" className="burger" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="menu" onClick={()=>setMenuOpen(!menuOpen)}><span/><span/></button></div></div></header>;
}
