import SiteLink from '../components/SiteLink.jsx';
import ActionLink from '../components/ActionLink.jsx';
import { Arrow, Reveal } from '../components/InteriorUI.jsx';
import { site } from '../data/site.js';
import { assetUrl } from '../utils/assetUrl.js';

export default function InteriorCTA({ path }) {
  const isDirectory=['/trichy','/chennai'].includes(path);
  return <section className="interior-closing"><img className="interior-closing-photo" src={assetUrl('img/shared/students/banner.jpg')} alt="SRM students working together around a laptop" loading="lazy" width="1800" height="1197"/><Reveal className="wrap"><span className="editorial-label">A world of possibilities awaits</span><h2>Your Next Chapter<br/>Begins at SRM</h2><p>Explore your options. Ask your questions. Take your next step.</p><div className="interior-closing-actions"><ActionLink to={site.portal} size="xl">Apply Now</ActionLink><SiteLink className="btn glass" to={isDirectory?'#campus-institutions':path==='/programmes'?'#programmes':'/programmes'}>{isDirectory?'Explore Institutions':'Explore Programmes'}<Arrow/></SiteLink><a className="closing-contact" href={`mailto:${site.email}`}>Contact Admissions<Arrow diagonal/></a></div></Reveal></section>;
}
