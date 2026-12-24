import { Arrow, Reveal, SectionHeading } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { assetUrl } from '../utils/assetUrl.js';
import { campusImages } from '../data/interiorDesign.js';
import {institutionsForCity} from '../utils/institutions.js';
import {institutionDiscipline} from '../utils/referenceContent.js';
import SiteLink from '../components/SiteLink.jsx';

export default function ApplicantAdvantages({ node, config, isDirectory }) {
  const cards = descendants(node, n => n.tag === 'a' && n.attrs.class === 'u');
  const titles = { national: 'Your Advantage as a National Applicant', international: 'Why International Students Choose Trichy', trichy: 'One City, Many Career Fields', chennai: 'Why Study at SRM in Chennai' };
  const image = config.variant === 'chennai' ? campusImages.chennai : config.variant === 'international' ? 'img/destinations/rockfort.jpg' : config.variant === 'national' ? 'img/building/College-Photo-for-Governing-Council-2-1024x680-1.webp' : campusImages.trichy;
  const alt = config.variant === 'chennai' ? 'SRM Institute of Science and Technology in Chennai' : config.variant === 'international' ? 'Tiruchirappalli city and Rockfort' : config.variant === 'national' ? 'SRM Trichy Arts and Science College' : 'SRM IST campus in Tiruchirappalli';
  const cityInstitutions=institutionsForCity(config.variant==='chennai'?'chennai':'trichy');
  const fields=['health','engineering','arts'].map(filter=>{const institution=cityInstitutions.find(item=>institutionDiscipline(item.name)===filter)||cityInstitutions[0];return {image:institution.image,alt:institution.name,filter};});
  return <section id="advantages" className={`applicant-advantages advantage--${isDirectory?'directory':config.variant}`}>
    <div className="wrap">
      <SectionHeading eyebrow={isDirectory ? 'A destination to discover' : 'More room to grow'} title={titles[config.variant]}><p>{isDirectory ? 'Find a learning environment that fits your interests.' : 'Get to know the place, the academic choices, and the next steps in your application.'}</p></SectionHeading>
      <div className="advantage-composition">
        <Reveal className="advantage-feature"><img src={assetUrl(image)} alt={alt} loading="lazy" width="1100" height="800" /><div><span className="editorial-label">{config.variant === 'chennai' ? 'Chennai' : 'Tiruchirappalli'}</span><h3>{config.variant === 'international' ? 'A new perspective. A place to belong.' : config.variant === 'national' ? 'Your ambition has a home.' : 'Explore your next chapter.'}</h3><a href={isDirectory ? '#institutions' : '#programmes'}>{isDirectory ? 'Find your institution' : 'Find your programme'}<Arrow /></a></div></Reveal>
        <div className="advantage-stories">{cards.map((card,index)=><Reveal as={isDirectory?SiteLink:'a'} key={index} className="advantage-story" {...(isDirectory?{to:`/${config.variant}?discipline=${fields[index].filter}#institutions`}:{href:['#programmes','#programmes','#campus-life'][index]})} index={index}>{isDirectory&&<img className="advantage-card-image" src={assetUrl(fields[index].image)} alt={fields[index].alt} loading="lazy" width="650" height="400"/>}<span className="advantage-number">{String(index+1).padStart(2,'0')}</span><div><h3>{textContent(first(card,'h3'))}</h3><p>{textContent(first(card,'p'))}</p><span className="text-link">{isDirectory ? 'Explore institutions' : index === 2 ? 'Explore campus' : 'Explore programmes'}<Arrow diagonal /></span></div></Reveal>)}</div>
      </div>
    </div>
  </section>;
}
