import { Link } from 'react-router';

export default function SiteLink({ to, children, ...props }) {
  if (/^https?:\/\//.test(to)) {
    return <a href={to} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  }
  if (/^(mailto:|tel:)/.test(to)) return <a href={to} {...props}>{children}</a>;
  return <Link to={to} {...props}>{children}</Link>;
}
