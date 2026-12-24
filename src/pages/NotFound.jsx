import { useEffect } from 'react';
import ActionLink from '../components/ActionLink.jsx';

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | SRM IST Trichy'; }, []);
  return (
    <section className="foundation-page">
      <div className="wrap"><span className="kicker">404</span><h1 tabIndex="-1">Page not found</h1>
        <p>The page you requested could not be found.</p><ActionLink to="/">Return home</ActionLink></div>
    </section>
  );
}
