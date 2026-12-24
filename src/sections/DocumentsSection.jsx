import { useState } from 'react';
import { Arrow, Reveal } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { assetUrl } from '../utils/assetUrl.js';
import { site } from '../data/site.js';

export default function DocumentsSection({ node, international }) {
  const labels = descendants(node, item => item.tag === 'label').map(textContent);
  const [checked, setChecked] = useState({});
  const count = labels.filter((_, index) => checked[index]).length;
  const download = () => {
    const text = [textContent(first(node, 'h2')), '', ...labels.map((label,index) => `[${checked[index] ? 'x' : ' '}] ${label}`), '', textContent(first(node, 'p')), '', 'Personal preparation checklist. Confirm current document requirements with admissions.', site.email].join('\r\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `srm-${international?'international':'national'}-document-checklist.txt`; document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <section id="documents" className="document-readiness"><div className="wrap document-readiness-grid">
    <Reveal className="document-introduction"><span className="editorial-label">Prepare with confidence</span><h2>{textContent(first(node,'h2'))}</h2><p>{textContent(first(node,'p'))}</p><figure><img src={assetUrl('img/experience/students.jpg')} alt="SRM students preparing their academic work together" loading="lazy" width="1031" height="866"/><figcaption>A little preparation.<br/>A clearer way forward.</figcaption></figure><a className="text-link" href={'mailto:'+site.email+'?subject=Admission%20document%20requirements'}>Ask about your documents<Arrow diagonal/></a></Reveal>
    <div className="document-checklist"><div className="document-progress-heading"><span className="editorial-label">Your preparation checklist</span><p role="status"><output>{count}</output><span> of {labels.length} ready</span></p></div><progress max={labels.length} value={count} aria-label={`${count} of ${labels.length} documents ready`}/><div className="document-items">{labels.map((label,index)=><label key={label} className={checked[index]?'is-ready':''}><span className="document-item-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 3h7l4 4v14H6V3h1Zm7 0v5h4M9 12h6m-6 4h6"/></svg></span><span><small>{/photograph|signature/i.test(label)?'Images':/academic|mark sheets/i.test(label)?'Academic records':'Identification'}</small><strong>{label}</strong></span><input type="checkbox" checked={!!checked[index]} onChange={event=>setChecked(previous=>({...previous,[index]:event.target.checked}))}/></label>)}</div><button className="btn navy" type="button" onClick={download}>Download your checklist<Arrow diagonal/></button><p className="document-local-note">A personal preparation list, saved as a text file. Request official forms and current requirements from admissions.</p></div>
  </div></section>;
}
