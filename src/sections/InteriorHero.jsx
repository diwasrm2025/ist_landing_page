import SiteLink from '../components/SiteLink.jsx';
import ActionLink from '../components/ActionLink.jsx';
import HeroMedia from '../components/HeroMedia.jsx';
import { Arrow } from '../components/InteriorUI.jsx';
import { textContent, first } from '../utils/referenceContent.js';
import { site } from '../data/site.js';
import { heroWords } from '../data/heroWords.js';

export default function InteriorHero({ node, config, isDirectory }) {
  const layout = 'standard';
  const national = config.variant === 'national';
  return <section className="interior-hero hero-layout--standard" aria-labelledby="interior-title" data-hero-layout={layout}>
    <div className="wrap interior-hero-grid">
      <div className="interior-hero-copy">
        <div className="interior-breadcrumb"><SiteLink to="/">Home</SiteLink><span aria-hidden="true">/</span><span>{config.label}</span></div>
        <span className="editorial-label">{national ? 'National Admissions / Your future starts here' : config.eyebrow}</span>
        <h1 id="interior-title">{national ? 'Your next chapter' : config.title || textContent(first(node, 'h1'))}</h1>
        {national && <p className="hero-intro-statement">A little direction.<br/><strong>A world of possibilities.</strong></p>}
        <p>{isDirectory ? 'Explore the institutions, academic fields and landmarks in ' + (config.variant === 'chennai' ? 'Chennai.' : 'Tiruchirappalli.') : config.description || textContent(first(node, 'p'))}</p>
        <div className="interior-hero-actions"><SiteLink className="btn gold" to={isDirectory ? '#campus-institutions' : '/programmes'}>{isDirectory ? 'Explore Institutions' : 'Explore Programmes'}<Arrow /></SiteLink><ActionLink to={site.portal} variant="ghost">Apply Now</ActionLink></div>
        {config.airport && <a className="airport-arrival-link text-link" href="#travel">Plan your arrival in Trichy<Arrow /></a>}
        <div className="hero-guidance"><span className="hero-guidance-dot" />{isDirectory ? 'Find your campus. Explore your options.' : 'Explore. Prepare. Take your next step.'}</div>
      </div>
      <HeroMedia className="interior-hero-visual" image={config.image} alt={config.imageAlt} caption={config.caption} word={heroWords[config.variant]} />
    </div>
  </section>;
}
