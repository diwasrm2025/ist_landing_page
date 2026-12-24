import { createElement, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import pages from '../data/referencePages.json';
import SiteLink from '../components/SiteLink.jsx';
import IllustrationFallback from '../components/IllustrationFallback.jsx';
import { assetUrl } from '../utils/assetUrl.js';
import { useReveal } from '../hooks/useReveal.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import InteriorContent from './InteriorContent.jsx';
import HomeHero from '../sections/HomeHero.jsx';
import HomeBenefits from '../sections/HomeBenefits.jsx';
import InstitutionStrip from '../sections/InstitutionStrip.jsx';
import {applicationLink} from '../utils/institutions.js';

const IndiaMap = lazy(() => import('../components/IndiaMap.jsx'));

const names = { class:'className', for:'htmlFor', tabindex:'tabIndex', viewbox:'viewBox', 'stroke-width':'strokeWidth', 'stroke-linecap':'strokeLinecap', 'stroke-linejoin':'strokeLinejoin', 'fill-rule':'fillRule', 'clip-rule':'clipRule', fetchpriority:'fetchPriority', colspan:'colSpan', rowspan:'rowSpan' };
function attributes(attrs) {
  const props = {};
  for (const [key,value] of Object.entries(attrs)) {
    if(key==='style') props.style=Object.fromEntries(value.split(';').filter(Boolean).map(pair=>{const i=pair.indexOf(':');return [pair.slice(0,i).trim().replace(/-([a-z])/g,(m,c)=>c.toUpperCase()),pair.slice(i+1).trim()];}));
    else props[names[key]||key] = ['hidden','disabled','checked','open','multiple','required'].includes(key) ? true : value;
  }
  // CSS variables must retain their exact source spelling.
  if(attrs.style) for(const pair of attrs.style.split(';')) {const i=pair.indexOf(':');if(pair.trim().startsWith('--')){delete props.style[pair.slice(0,i).trim().replace(/-([a-z])/g,(m,c)=>c.toUpperCase())];props.style[pair.slice(0,i).trim()]=pair.slice(i+1).trim();}}
  return props;
}
function ReferenceNode({ node, context }) {
  const reveal=useReveal();
  const fine=useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const [motion,setMotion]=useState({});
  const [count,setCount]=useState(null);
  const reduced=useMediaQuery('(prefers-reduced-motion: reduce)');
  const attrs=typeof node==='string'?{}:node.attrs;
  const end=attrs['data-count'];
  useEffect(()=>{
    if(end===undefined||!reveal.className||reduced)return;
    let frame;const start=performance.now();const tick=now=>{const p=Math.min((now-start)/1600,1);setCount(Math.round(Number(end)*(1-(1-p)**4)));if(p<1)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
  },[end,reveal.className,reduced]);
  if(typeof node==='string')return node;
  if(attrs.class==='india')return <Suspense fallback={<div className="section-loading" role="status">Loading the institution map...</div>}><IndiaMap /></Suspense>;
  if(node.tag==='img'&&attrs.src?.startsWith('img/art/'))return context.interior ? null : <IllustrationFallback className={attrs.class||''} />;
  const props=attributes(attrs);
  if(attrs['data-reveal']!==undefined||end!==undefined){props.ref=reveal.ref;props.className=`${props.className||''} ${reveal.className}`;}
  if(attrs.src?.startsWith('img/'))props.src=assetUrl(attrs.src);
  if(attrs['data-tab']) {
    const id=attrs['data-tab'];const selected=context.tab===id;
    props.id=`tab-${id}`;props.tabIndex=selected?0:-1;props['aria-selected']=selected;props['aria-controls']=id;
    props.onClick=()=>context.setTab(id);
    props.onKeyDown=e=>{const keys=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'];if(!keys.includes(e.key))return;e.preventDefault();const tabs=[...e.currentTarget.parentElement.querySelectorAll('[data-tab]')];let i=tabs.indexOf(e.currentTarget);i=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+tabs.length)%tabs.length;context.setTab(tabs[i].dataset.tab);tabs[i].focus();};
  }
  if(attrs.role==='tabpanel'){props.hidden=context.tab!==attrs.id;props['aria-labelledby']=`tab-${attrs.id}`;}
  if(node.tag==='input'&&attrs.type==='checkbox'){props.checked=!!context.checks[context.path];props.onChange=e=>{const checked=e.target.checked;context.setChecks(old=>({...old,[context.path]:checked}));};}
  if(node.tag==='progress'&&attrs.max)props.value=Object.values(context.checks).filter(Boolean).length;
  if(/\b(tilt|spot|magnet)\b/.test(attrs.class||'')){
    props.style={...props.style,...motion};
    props.onPointerMove=e=>{if(!fine)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;setMotion({'--mx':`${x*100}%`,'--my':`${y*100}%`,...(/\btilt\b/.test(attrs.class)?{transform:`perspective(900px) rotateX(${(.5-y)*8}deg) rotateY(${(x-.5)*8}deg) translateY(-6px)`}:{}),...(/\bmagnet\b/.test(attrs.class)?{translate:`${(x-.5)*r.width*.18}px ${(y-.5)*r.height*.3}px`}:{})});};props.onPointerLeave=()=>setMotion({});
  }
  let children=node.children.map((child,i)=><ReferenceNode key={i} node={child} context={{...context,path:`${context.path}.${i}`}} />);
  if(end!==undefined&&count!==null&&!reduced)children=count;
  if(node.tag==='output')children=Object.values(context.checks).filter(Boolean).length;
  if(node.tag==='a'){
    let to=attrs.href||'#';if(to.startsWith('https://registration.srmtrichy.edu.in'))to=applicationLink;to=to.replace(/^(index|national|international|trichy|chennai)\.html/,(_,name)=>name==='index'?'/':'/'+name);
    delete props.href;if(!/^(https?:|mailto:|tel:)/.test(to)){delete props.target;delete props.rel;}
    return <SiteLink {...props} to={to}>{children}</SiteLink>;
  }
  return /^(img|input|br|hr|meta|link|source|wbr)$/.test(node.tag) ? createElement(node.tag,props) : createElement(node.tag,props,children);
}
function findTab(nodes){for(const n of nodes){if(typeof n==='string')continue;if(n.attrs['aria-selected']==='true')return n.attrs['data-tab'];const found=findTab(n.children);if(found)return found;}}
export default function ReferencePage({page}) {
  const sourceNodes=pages[page.path];
  // Keep the supplied reference opening flow while retaining the benefits content.
  const nodes=page.path==='/'?sourceNodes.flatMap(node=>node.attrs?.class==='usp'?[]:node.attrs?.id==='why'?[node,sourceNodes.find(item=>item.attrs?.class==='usp')]:[node]):sourceNodes;const [tab,setTab]=useState(()=>findTab(nodes));const [checks,setChecks]=useState({});const ref=useRef(null);const location=useLocation();
  useEffect(()=>{document.title=page.documentTitle||`${page.title} | SRM IST Trichy`;},[page]);
  useEffect(()=>{
    const root=ref.current;let frame;
    const paint=()=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches;const shot=root.querySelector('.hero .shot');if(shot)shot.style.translate=still?'':`0 ${Math.min(scrollY,innerHeight)*.25}px`;for(const line of root.querySelectorAll('.timeline .line')){const r=line.parentElement.getBoundingClientRect();line.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.2))));}};
    const scroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);};addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);paint();
    const spy=new IntersectionObserver(entries=>entries.forEach(e=>document.querySelectorAll(`[data-spy="${e.target.id}"]`).forEach(link=>link.classList.toggle('active',e.isIntersecting))),{rootMargin:'-45% 0px -50% 0px'});root.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
    return()=>{removeEventListener('scroll',scroll);removeEventListener('resize',scroll);cancelAnimationFrame(frame);spy.disconnect();document.querySelectorAll('[data-spy]').forEach(link=>link.classList.remove('active'));};
  },[location.pathname]);
  const interior=page.path!=='/';
  const renderReference=(node,i)=><ReferenceNode key={i} node={node} context={{tab,setTab,checks,setChecks,path:String(i),interior}}/>;
  return <div ref={ref} className={`reference-page${interior?' interior-page interior-page--'+page.path.slice(1):''}`}>{interior?<InteriorContent page={page} nodes={nodes} renderReference={renderReference}/>:nodes.map((node,index)=>node.attrs?.class==='hero'?<HomeHero key={index} node={node}/>:node.attrs?.class==='usp'?<HomeBenefits key={index} node={node}/>:node.attrs?.class==='marquee'?<InstitutionStrip key={index}/>:renderReference(node,index))}</div>;
}


