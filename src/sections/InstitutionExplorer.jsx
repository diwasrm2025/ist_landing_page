import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import ActionLink from '../components/ActionLink.jsx';
import { SectionHeading, TabList } from '../components/InteriorUI.jsx';
import { institutionDiscipline } from '../utils/referenceContent.js';
import { institutionLocations } from '../utils/institutions.js';
import { assetUrl } from '../utils/assetUrl.js';
import '../styles/explorer-flow.css';

export default function InstitutionExplorer({ initialLocation }) {
  const locations = institutionLocations;
  const [selected,setSelected] = useState(initialLocation);
  const [query,setQuery] = useState('');
  const [searchParams] = useSearchParams();
  const navigate=useNavigate();
  const disciplineOptions=[['all','All academic fields'],['health','Health sciences'],['engineering','Engineering & technology'],['arts','Arts, science & hospitality'],['other','Other institutions']];
  const discipline=disciplineOptions.some(([id])=>id===searchParams.get('discipline'))?searchParams.get('discipline'):'all';
  const changeDiscipline=id=>{const next=new URLSearchParams(searchParams);if(id==='all')next.delete('discipline');else next.set('discipline',id);navigate({search:next.size?'?'+next.toString():'',hash:'#institutions'},{replace:true});};
  const tabs = locations.map(l=>({id:l.id,label:l.label,count:l.institutions.length}));
  return <section id="institutions" className="institution-explorer"><div className="wrap"><SectionHeading eyebrow="Find your place" title="Explore Our Institutions"><p>Browse by location, discover the institutions, and take the next step through the admission portal.</p></SectionHeading><TabList tabs={tabs} selected={selected} onSelect={setSelected} label="Institution location" prefix="institutions"/><div className="institution-filters"><div className="institution-search"><label htmlFor="institution-search">Search institutions in this location</label><input id="institution-search" type="search" placeholder="Search by institution name..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="institution-field"><label htmlFor="institution-field">Academic field</label><select id="institution-field" value={discipline} onChange={e=>changeDiscipline(e.target.value)}>{disciplineOptions.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></div></div>{locations.map(location=>{
    const results=location.institutions.filter(i=>(discipline==='all'||institutionDiscipline(i.name)===discipline)&&query.toLowerCase().trim().split(/\s+/).every(term=>i.name.toLowerCase().includes(term)));
    return <div key={location.id} id={`institutions-panel-${location.id}`} role="tabpanel" aria-labelledby={`institutions-tab-${location.id}`} hidden={selected!==location.id}>{selected===location.id&&<><div className="programme-results-line"><p role="status">{results.length} {results.length===1?'institution':'institutions'} / {location.label}</p></div><div className="institution-grid">{results.map((institution,index)=><article key={institution.id} className="institution-card"><div className="institution-image"><img src={assetUrl(institution.image)} alt={institution.name} loading="lazy" width="650" height="400"/><span className="institution-index">{String(index+1).padStart(2,'0')}</span></div><div className="institution-card-body"><div className="institution-card-title"><img src={assetUrl(institution.logo)} alt="" loading="lazy" width="56" height="56"/><span>{location.label}</span></div><h3>{institution.name}</h3>{institution.note&&<p className="source-sample">{institution.note}</p>}<div className="institution-actions">{institution.website&&<ActionLink to={institution.website} variant="ghost" size="sm" aria-label={`Visit website: ${institution.name}`}>Website</ActionLink>}{institution.applyNowLink&&<ActionLink to={institution.applyNowLink} size="sm" aria-label={`Apply now: ${institution.name}`}>Apply Now</ActionLink>}</div></div></article>)}</div>{results.length===0&&<div className="empty-state"><h3>No institutions match your search.</h3><p>Try another name or choose a different location.</p><button className="btn navy" type="button" onClick={()=>{setQuery('');changeDiscipline('all');}}>Clear search</button></div>}</>}</div>;
  })}<p className="programme-official-note">Figures marked "Sample" are retained from the source and need confirmation from admissions.</p></div></section>;
}

