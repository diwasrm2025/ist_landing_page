import { footerGroups, site } from '../data/site.js';
import { assets } from '../data/assets.js';
import { assetUrl } from '../utils/assetUrl.js';
import SiteLink from './SiteLink.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div><img className="flogo" src={assetUrl(assets.logo)} alt="SRM IST Tiruchirappalli" width="640" height="284" /><p>{site.name}</p><a href={assetUrl("photo-credits.txt")}>Photo credits</a></div>
        {footerGroups.map(group => <div key={group.title}><h3>{group.title}</h3>
          {group.links.map(link => <SiteLink key={`${link.to}:${link.label}`} to={link.to}>{link.label}</SiteLink>)}
        </div>)}
        <div><h3>Contact Us</h3><SiteLink to={site.phone.href}>{site.phone.label}</SiteLink>
          <SiteLink to={`mailto:${site.email}`}>{site.email}</SiteLink><p>{site.address}</p></div>
      </div>
    </footer>
  );
}
