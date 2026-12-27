import { Arrow, Reveal, SectionHeading } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { assetUrl } from '../utils/assetUrl.js';
import SiteLink from '../components/SiteLink.jsx';

export default function ApplicantAdvantages({ node, international }) {
  const cards = descendants(node, n => n.tag === 'a' && n.attrs.class === 'u');
  const links = international
    ? [['#categories', 'Explore applicant categories'], ['#travel', 'Plan your arrival'], ['#heritage', 'Explore Trichy']]
    : [['/programmes', 'Explore programmes'], ['/programmes', 'Find a course'], ['/trichy#campus-institutions', 'Explore campus institutions']];
  const picture = international
    ? ['img/international/advantages/rockfort.jpg', 'Tiruchirappalli city and Rockfort']
    : ['img/building/SRM Institute of Science and Technology - Tiruchirappalli.jpeg', 'SRM Institute of Science and Technology - Tiruchirappalli'];

  return <section id="advantages" className={'applicant-advantages advantage--' + (international ? 'international' : 'national')}>
    <div className="wrap">
      <SectionHeading eyebrow="More room to grow" title={international
        ? 'Your Advantage as an International Applicant'
        : 'Your Advantage as a National Applicant'}>
        <p>{international
          ? 'Check your applicant category, plan your arrival and get to know Tiruchirappalli.'
          : 'Get to know the place, the academic choices, and the next steps in your application.'}</p>
      </SectionHeading>
      <div className="advantage-composition">
        <Reveal className="advantage-feature">
          <img src={assetUrl(picture[0])} alt={picture[1]} loading="lazy" width="1100" height="800" />
          <div>
            <span className="editorial-label">Tiruchirappalli</span>
            <h3>{international ? 'A new perspective. A place to belong.' : 'Your ambition has a home.'}</h3>
            <SiteLink to="/programmes">Find your programme<Arrow /></SiteLink>
          </div>
        </Reveal>
        <div className="advantage-stories">
          {cards.map((card,index) => <Reveal as={SiteLink} key={index} className="advantage-story"
            to={links[index][0]} index={index}>
            <span className="advantage-number">{String(index+1).padStart(2,'0')}</span>
            <div>
              <h3>{textContent(first(card,'h3'))}</h3>
              <p>{textContent(first(card,'p'))}</p>
              <span className="text-link">{links[index][1]}<Arrow diagonal /></span>
            </div>
          </Reveal>)}
        </div>
      </div>
    </div>
  </section>;
}
