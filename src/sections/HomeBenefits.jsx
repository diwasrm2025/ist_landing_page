import { Arrow, Reveal } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import SiteLink from '../components/SiteLink.jsx';
import {applicationLink} from '../utils/institutions.js';

const symbols = ['M3 9l9-5 9 5-9 5-9-5Zm4 3v6c3 2 7 2 10 0v-6M21 9v8','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18Z','M4 20V8l8-5 8 5v12H4Zm4-8h2m4 0h2m-8 4h2m4 0h2'];
export default function HomeBenefits({node}) {
  const cards=descendants(node,item=>item.tag==='a'&&item.attrs.class==='u');
  return <section className="home-benefits" aria-labelledby="home-benefits-title"><div className="wrap">
    <Reveal className="home-benefits-heading"><div><span className="editorial-label">Your next chapter</span><h2 id="home-benefits-title">{textContent(first(node,'h2'))}</h2></div><span className="benefits-heading-mark" aria-hidden="true">SRM<span>TRICHY</span></span></Reveal>
    <div className="home-benefits-cards">{cards.map((card,index)=><Reveal as={SiteLink} to={applicationLink} className={'home-benefit-card'+(index===0?' home-benefit-card--featured':'')} key={textContent(first(card,'h3'))} index={index}><div className="home-benefit-top"><span className="home-benefit-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={symbols[index]}/></svg></span><span className="home-benefit-number">{String(index+1).padStart(2,'0')}</span></div><h3>{textContent(first(card,'h3'))}</h3><p>{textContent(first(card,'p'))}</p><span className="home-benefit-action">Apply Now<Arrow diagonal/></span></Reveal>)}</div>
  </div></section>;
}
