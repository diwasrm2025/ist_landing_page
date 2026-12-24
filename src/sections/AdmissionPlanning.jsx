import SiteLink from '../components/SiteLink.jsx';
import { Arrow, SectionHeading } from '../components/InteriorUI.jsx';
import { site } from '../data/site.js';

export function ApplicantSwitch({ path }) {
  return <div className="applicant-switch"><div className="wrap"><span>Admission guidance for</span><nav aria-label="Applicant admission guidance"><SiteLink to="/national#programmes" aria-current={path==='/national'?'page':undefined}>National applicants<Arrow diagonal/></SiteLink><SiteLink to="/international#categories" aria-current={path==='/international'?'page':undefined}>International applicants<Arrow diagonal/></SiteLink></nav></div></div>;
}

export default function AdmissionPlanning() {
  const topics=[
    {title:'Tuition & payment',body:'Request the current programme-wise fee schedule, payment instructions and financial documentation requirements.',questions:['What is the total fee for my programme?','Which payment methods and deadlines apply?','Which financial documents are required?']},
    {title:'Accommodation',body:'Discuss accommodation options, availability and the current hostel charges directly with admissions.',questions:['What accommodation is available for my intake?','What is included in the accommodation fee?','How do I apply for accommodation?']},
    {title:'Arrival & living costs',body:'Plan your arrival and ask for current guidance on transport, student support and day-to-day expenses.',questions:['Who can help me plan my arrival?','What should I budget for daily expenses?','What student support can I access?']},
  ];
  return <section id="financial-planning" className="planning-section"><div className="wrap"><SectionHeading eyebrow="Plan with confidence" title="Fees, Accommodation & Your Arrival"><p>Get the current details before you commit. Ask admissions for the current fee schedules and accommodation information.</p></SectionHeading><div className="planning-grid">{topics.map((topic,index)=><article key={topic.title}><span className="planning-index">0{index+1}</span><h3>{topic.title}</h3><p>{topic.body}</p><details><summary>Questions to ask admissions</summary><ul>{topic.questions.map(question=><li key={question}>{question}</li>)}</ul></details><a className="text-link" href={`mailto:${site.email}?subject=${encodeURIComponent('International admissions: '+topic.title)}`}>Request information<Arrow diagonal/></a></article>)}</div></div></section>;
}
