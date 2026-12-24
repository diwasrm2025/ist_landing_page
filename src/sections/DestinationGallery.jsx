import { useMemo, useState } from 'react';
import DetailDialog from '../components/DetailDialog.jsx';
import { Arrow, Reveal, SectionHeading } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { destinationAssets } from '../data/interiorDesign.js';
import { assetUrl } from '../utils/assetUrl.js';

export default function DestinationGallery({ node }) {
  const [selected,setSelected] = useState(null);
  const destinations = useMemo(()=>{
    const cards=descendants(node,n=>n.tag==='article');
    return destinationAssets.map(asset=>{
      const card=cards.find(item=>textContent(first(item,'h3')).toLowerCase().includes(asset.sourceTitle.toLowerCase()));
      return {...asset,title:asset.displayTitle,description:textContent(first(card,'p'))};
    });
  },[node]);
  return <section id="heritage" className="destination-section"><div className="wrap"><SectionHeading eyebrow="Make room for discovery" title="Discover Life Beyond the Campus"><p>{textContent(first(node,'p'))}</p></SectionHeading><div className="destination-grid">{destinations.map((d,index)=><Reveal as="button" key={d.image} type="button" className={`destination-card destination-card--${index}`} index={Math.min(index,3)} onClick={()=>setSelected(d)} aria-label={`Explore ${d.title}`}><img src={assetUrl(`img/destinations/${d.image}.jpg`)} alt={d.title} loading="lazy" width="1000" height="700"/><div className="destination-copy"><span>{d.label}</span><h3>{d.title}</h3><p>{d.description}</p><span className="destination-open">Explore destination<Arrow diagonal /></span></div></Reveal>)}</div><p className="image-credit">Destination photography: District Administrations, Government of Tamil Nadu. Select a place for its official visitor information.</p></div>{selected&&<DetailDialog title={selected.title} onDismiss={()=>setSelected(null)} className="destination-detail"><img className="destination-detail-photo" src={assetUrl(`img/destinations/${selected.image}.jpg`)} alt={selected.title} width="1000" height="700"/><div className="dialog-body"><span className="editorial-label">{selected.label}</span><p>{selected.description}</p><div className="detail-actions"><a className="btn navy" href={selected.source} target="_blank" rel="noopener noreferrer">Official visitor information<Arrow diagonal /></a><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.title==='Thanjavur'?'Brihadeeswarar Temple Thanjavur':selected.title+' Tamil Nadu')}`} target="_blank" rel="noopener noreferrer">View on map<Arrow /></a></div><p className="image-credit">Photography: District Administration, Government of Tamil Nadu.</p></div></DetailDialog>}</section>;
}
