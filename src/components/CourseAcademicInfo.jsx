import { useState } from 'react';
import { Arrow, TabList } from './InteriorUI.jsx';
import { publishedValue } from '../utils/istCatalogue.js';
import { site } from '../data/site.js';

export const academicTabs=[{id:'eligibility',label:'Eligibility'},{id:'curriculum',label:'Curriculum'},{id:'syllabus',label:'Syllabus'}];
export function CourseFacts({programme}){
  return <dl className="course-facts"><div><dt>Duration</dt><dd>{publishedValue(programme.duration)||'Not published'}</dd></div><div><dt>Qualification / course</dt><dd>{programme.shortName||programme.name}</dd></div><div><dt>Curriculum academic year</dt><dd>{programme.academicYear||'Not specified in the official record'}</dd></div></dl>;
}
export function CourseInformation({programme,tab}){
  if(tab==='eligibility')return <div className="course-information"><h3>Eligibility criteria</h3><p className="official-eligibility">{publishedValue(programme.eligibility)||'Eligibility criteria have not been published in this course record. Please confirm the current requirements with admissions.'}</p><p className="course-confirmation">Confirm current intake and applicant-category requirements with admissions, including any entrance-examination or qualification-equivalence requirements.</p></div>;
  const url=tab==='curriculum'?programme.curriculumUrl:programme.syllabusUrl;
  return <div className="course-information academic-document"><span className="editorial-label">{tab==='curriculum'?'Curriculum & academic structure':'Course syllabus'}</span><h3>{url?'Official academic document':'Official document not published'}</h3><p>{url?`View the published ${tab} for ${programme.name}.`:`The official course record for ${programme.name} does not currently include a ${tab} file or its academic-year version. Request the course-specific document from admissions.`}</p><div className="document-year"><span>Academic year / regulation</span><strong>{programme.academicYear||'Not specified by the official course record'}</strong></div>{url?<a className="btn navy" href={url} target="_blank" rel="noopener noreferrer">Open {tab}<Arrow diagonal/></a>:<a className="btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(`${programme.name}: ${tab} and academic-year version`)}&body=${encodeURIComponent(`Please share the official ${tab}, applicable academic year/regulation, and eligibility requirements for ${programme.name}.\nFaculty/college: ${programme.faculty}\nSchool/division: ${[programme.school,programme.division].filter(Boolean).join(' / ')||'College programme'}`)}`}>Request {tab}<Arrow/></a>}</div>;
}
export default function CourseAcademicInfo({programme,initialTab='eligibility',prefix='course-detail'}){
  const [tab,setTab]=useState(initialTab);
  return <><CourseFacts programme={programme}/><TabList tabs={academicTabs} selected={tab} onSelect={setTab} label="Course information" prefix={prefix}/>{academicTabs.map(item=><div key={item.id} id={`${prefix}-panel-${item.id}`} role="tabpanel" aria-labelledby={`${prefix}-tab-${item.id}`} hidden={tab!==item.id}><CourseInformation programme={programme} tab={item.id}/></div>)}</>;
}
