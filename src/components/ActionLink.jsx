import SiteLink from './SiteLink.jsx';
import { useMagneticMotion } from '../hooks/useMagneticMotion.js';

export default function ActionLink({ to, children, variant = 'gold', size = '', className = '', magnetic = false, ...props }) {
  const motion = useMagneticMotion(magnetic);
  return (
    <SiteLink to={to} className={`btn ${variant} ${size} ${className}`.trim()} {...motion} {...props}>
      <span>{children}</span>
      <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </SiteLink>
  );
}
