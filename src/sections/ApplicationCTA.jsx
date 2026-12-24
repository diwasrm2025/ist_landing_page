import ActionLink from '../components/ActionLink.jsx';
import { assets } from '../data/assets.js';
import { site } from '../data/site.js';
import { assetUrl } from '../utils/assetUrl.js';
import { useReveal } from '../hooks/useReveal.js';

export default function ApplicationCTA() {
  const reveal = useReveal();
  return (
    <section className="finale" aria-labelledby="application-heading">
      <div className="orb o1" /><div className="orb o2" />
      <div ref={reveal.ref} className={`wrap ${reveal.className}`} data-reveal="zoom">
        <img src={assetUrl(assets.emblem)} alt="" width="96" height="96" />
        <h2 id="application-heading">Ready to Start Your Journey?</h2>
        <p>Begin your application today and take the first step towards studying at SRM IST Trichy.</p>
        <ActionLink to={site.portal} size="xl" magnetic>Apply Now</ActionLink>
      </div>
    </section>
  );
}
