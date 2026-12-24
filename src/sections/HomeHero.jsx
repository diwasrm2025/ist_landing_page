import ActionLink from '../components/ActionLink.jsx';
import HeroMedia from '../components/HeroMedia.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { heroWords } from '../data/heroWords.js';
import catalogue from '../data/istCatalogue.json';
import { site } from '../data/site.js';

export default function HomeHero({ node }) {
  const photo = first(node, 'img');
  const pill = descendants(node, n => n.attrs.class === 'pill')[0];
  const courseCount = catalogue.programmes.length;
  const facultyCount = catalogue.faculties.length;
  return <section className="hero premium-home-hero hero-layout--cinematic" aria-labelledby="home-title" data-hero-layout="cinematic">
    <HeroMedia className="shot" image={photo.attrs.src} alt={photo.attrs.alt} word={heroWords.home} />
    <div className="wrap premium-home-copy">
      <div><span className="pill">{textContent(pill)}</span><h1 id="home-title">Vanakkam, Begin Your<br/>Educational Journey<br/>at <span>SRM IST Trichy</span></h1></div>
      <div className="premium-home-aside"><p>Explore {courseCount} IST courses across {facultyCount} faculties and colleges.</p><div className="actions"><ActionLink to={site.portal}>Apply Now</ActionLink><ActionLink to="/trichy" variant="glass" className="home-explore-institutions">Explore Institutions</ActionLink></div></div>
    </div>
    <a className="hero-scroll-link" href="#numbers">Scroll to discover <span aria-hidden="true">↓</span></a>
  </section>;
}
