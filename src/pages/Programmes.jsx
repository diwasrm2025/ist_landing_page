import { useEffect } from 'react';
import ProgrammeExplorer from '../sections/ProgrammeExplorer.jsx';

export default function Programmes() {
  useEffect(() => { document.title = 'SRM IST Trichy Programmes | SRM IST, Tiruchirappalli'; }, []);
  return <div className="reference-page interior-page programmes-page">
    <ProgrammeExplorer />
  </div>;
}
