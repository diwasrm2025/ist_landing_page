import {useState} from 'react';
import {institutionsForCity} from '../utils/institutions.js';
import {assetUrl} from '../utils/assetUrl.js';
import {useMediaQuery} from '../hooks/useMediaQuery.js';

export default function InstitutionStrip(){
 const [paused,setPaused]=useState(false),reduced=useMediaQuery('(prefers-reduced-motion: reduce)');
 const records=institutionsForCity('trichy');
 return <div className="marquee institution-strip" role="region" aria-label="Our institutions"><div className="institution-strip-controls"><button type="button" aria-pressed={paused} disabled={reduced} onClick={()=>setPaused(value=>!value)}>{reduced?'Motion off':paused?'Resume movement':'Pause movement'}</button></div><div className={'track'+(paused?' is-paused':'')}>{[false,true].map(duplicate=><div key={String(duplicate)} className="dup" aria-hidden={duplicate||undefined} inert={duplicate?true:undefined}>{records.map(institution=><a key={institution.id} href={institution.website} target="_blank" rel="noopener noreferrer"><figure><img src={assetUrl(institution.logo)} alt="" width="44" height="44" loading="lazy"/><figcaption>{institution.name}</figcaption></figure></a>)}</div>)}</div></div>;
}
