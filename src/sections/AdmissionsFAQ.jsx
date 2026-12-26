import { site } from '../data/site.js';
import { useMemo, useState } from 'react';
import { descendants, first, textContent } from '../utils/referenceContent.js';

function questionCategory(question) {
  if (/BPT|BOT|NEET/.test(question)) return 'Eligibility';
  if (/visa/i.test(question)) return 'International support';
  if (/date|deadline/i.test(question)) return 'Dates';
  return 'Application process';
}

export default function AdmissionsFAQ({ node }) {
  const questions=useMemo(()=>descendants(node,n=>n.tag==='details').map(detail=>{
    const title=textContent(first(detail,'summary'));
    const paragraphs=/BPT|BOT|NEET/.test(title)?['Review the current eligibility published for your IST course and confirm entrance-examination, equivalence and applicant-category requirements with admissions.']:detail.children.filter(n=>n.tag==='p').map(textContent);
    return {title,category:questionCategory(title),paragraphs};
  }),[node]);
  const [category,setCategory]=useState('All questions');
  const categories=['All questions',...new Set(questions.map(q=>q.category))];
  return <section id="faq" className="admissions-faq-section"><div className="wrap"><div className="title"><span className="editorial-label">A little more clarity</span><h2>Your Questions,<br/>Answered.</h2><p>Find guidance for the next step in your application.</p></div><div className="faq-layout"><div className="faq"><div className="faq-topics" role="group" aria-label="Question category">{categories.map(topic=><button key={topic} type="button" aria-pressed={category===topic} onClick={()=>setCategory(topic)}>{topic}</button>)}</div>{questions.filter(q=>category==='All questions'||q.category===category).map(q=><details key={q.title} name="admissions-questions"><summary>{q.title}</summary>{q.paragraphs.map((paragraph,index)=><p key={index}>{paragraph.startsWith('Sample:')?(/visa/i.test(q.title) ? 'Contact international admissions to confirm what visa documentation the university can provide.' : 'Confirm the current application deadline for your programme with admissions.'):paragraph}</p>)}</details>)}</div><aside className="faq-support"><span className="editorial-label">SRM Trichy admissions</span><h3>Need a little guidance?</h3><p>Speak with admissions about programmes, documents and your next step.</p><a href={site.phone.href}>{site.phone.label}</a><a href={"mailto:"+site.email}>{site.email}</a></aside></div></div></section>;
}
