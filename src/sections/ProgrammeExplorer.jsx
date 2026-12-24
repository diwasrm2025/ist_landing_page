import { useState } from 'react';
import catalogue from '../data/istCatalogue.json';
import ActionLink from '../components/ActionLink.jsx';
import DetailDialog from '../components/DetailDialog.jsx';
import CourseAcademicInfo from '../components/CourseAcademicInfo.jsx';
import { Arrow, SectionHeading, TabList } from '../components/InteriorUI.jsx';
import { filterIstCourses, groupIstCourses, courseLevels } from '../utils/istCatalogue.js';
import { site } from '../data/site.js';
import '../styles/ist-catalogue.css';
import '../styles/explorer-flow.css';

function CourseDialog({selection,onDismiss}) {
  const {programme,tab}=selection;
  return <DetailDialog title={programme.name} onDismiss={onDismiss} className="programme-detail"><div className="dialog-body"><p className="course-hierarchy">{[programme.faculty,programme.school,programme.division].filter(Boolean).join(' / ')}</p><CourseAcademicInfo key={programme.id+tab} programme={programme} initialTab={tab}/><div className="detail-actions"><ActionLink to={site.portal}>Apply Now</ActionLink><a className="text-link" href={programme.sourceUrl} target="_blank" rel="noopener noreferrer">Official course source<Arrow diagonal/></a></div></div></DetailDialog>;
}
function CourseCard({programme:p,onChoose}) {
  return <article className="programme-result" data-course-id={p.id}><h3>{p.name}</h3><div className="course-row-actions"><button className="text-link" type="button" onClick={()=>onChoose(p,'eligibility')} aria-label={`Course details: ${p.name}`}>Course details<Arrow diagonal/></button><ActionLink to={site.portal} size="sm" aria-label={`Apply now: ${p.name}`}>Apply Now</ActionLink></div></article>;
}
function CollegeAccordion({faculty,onChoose}) {
  const count=faculty.units.reduce((total,unit)=>total+unit.programmes.length,0);
  return <details className="college-accordion"><summary><span><strong>{faculty.name}</strong></span><span className="accordion-count">{count} {count===1?'course':'courses'}</span></summary><div className="college-departments">{faculty.units.map(unit=><details className="department-accordion" key={unit.id}><summary><span><span className="accordion-eyebrow">School / department</span><strong>{[unit.school,unit.division].filter(Boolean).join(' / ')||'College programmes'}</strong></span><span className="accordion-count">{unit.programmes.length} {unit.programmes.length===1?'course':'courses'}</span></summary><div className="department-courses">{unit.programmes.map(p=><CourseCard key={p.id} programme={p} onChoose={onChoose}/>)}</div></details>)}</div></details>;
}
export default function ProgrammeExplorer() {
  const [query,setQuery]=useState(''),[level,setLevel]=useState('all');
  const [faculty,setFaculty]=useState('all'),[school,setSchool]=useState('all'),[division,setDivision]=useState('all');
  const [selected,setSelected]=useState(null);
  const schools=catalogue.schools.filter(s=>faculty==='all'||s.facultyId===faculty);
  const divisions=catalogue.divisions.filter(d=>schools.some(s=>s.id===d.schoolId)&&(school==='all'||d.schoolId===school));
  const results=filterIstCourses(catalogue.programmes,{query,level,faculty,school,division});
  const groups=groupIstCourses(results);
  const tabs=[{id:'all',label:'All IST courses',count:catalogue.programmes.length},...Object.entries(courseLevels).map(([id,label])=>({id,label,count:catalogue.programmes.filter(p=>p.level===id).length}))];
  const reset=()=>{setQuery('');setLevel('all');setFaculty('all');setSchool('all');setDivision('all');};
  const choose=(programme,tab='eligibility')=>setSelected({programme,tab});
  return <><section id="programmes" className="programme-explorer ist-course-explorer"><div className="wrap"><SectionHeading eyebrow="SRM IST Tiruchirappalli" title="Explore IST Courses"><p>Choose a college, open a department, and find your course. Check the course details and apply through the admission portal.</p></SectionHeading><div className="ist-scope-note"><strong>IST courses only</strong><span>The Institutions directory includes the wider network. This course catalogue is limited to SRM IST Tiruchirappalli.</span></div><div className="ist-course-filters"><div className="course-search-field"><label htmlFor="programme-search">Search IST courses</label><input id="programme-search" type="search" placeholder="Search AI, MBA, Physiotherapy, Hotel Management..." value={query} onChange={e=>{setQuery(e.target.value);}}/></div><div><label htmlFor="programme-faculty">Faculty / college</label><select id="programme-faculty" value={faculty} onChange={e=>{setFaculty(e.target.value);setSchool('all');setDivision('all');}}><option value="all">All faculties & colleges</option>{catalogue.faculties.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></div><div><label htmlFor="programme-school">School / department</label><select id="programme-school" value={school} onChange={e=>{setSchool(e.target.value);setDivision('all');}}><option value="all">All schools & departments</option>{schools.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div><div><label htmlFor="programme-division">Division</label><select id="programme-division" value={division} onChange={e=>{setDivision(e.target.value);}}><option value="all">All divisions</option>{divisions.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></div></div><TabList tabs={tabs} selected={level} onSelect={id=>{setLevel(id);}} label="IST course level" prefix="explorer"/>{tabs.map(tab=><div key={tab.id} role="tabpanel" id={`explorer-panel-${tab.id}`} aria-labelledby={`explorer-tab-${tab.id}`} hidden={level!==tab.id}>{level===tab.id&&<><div className="programme-results-line"><p role="status">{results.length} IST course {results.length===1?'entry':'entries'}</p><button type="button" className="reset-filters" onClick={reset}>Reset filters</button></div>{groups.map(f=><CollegeAccordion key={f.id} faculty={f} onChoose={choose}/>)}{results.length===0&&<div className="empty-state"><h3>No published courses match this selection.</h3><p>Some academic divisions do not yet have course records in the official directory. Change your filters or contact admissions.</p><button type="button" className="btn navy" onClick={reset}>Reset search</button></div>}</>}</div>)}<p className="programme-official-note">Official directory snapshot: {new Date(catalogue.checkedAt).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}. Specializations are labelled separately. Confirm current intake and applicant-category requirements with admissions.</p></div></section>{selected&&<CourseDialog selection={selected} onDismiss={()=>setSelected(null)}/>}</>;
}
