import SiteLink from '../components/SiteLink.jsx';
import { lazy, Suspense } from 'react';
import DocumentsSection from '../sections/DocumentsSection.jsx';
import InteriorHero from '../sections/InteriorHero.jsx';
import ApplicantAdvantages from '../sections/ApplicantAdvantages.jsx';
import CareerFields from '../sections/CareerFields.jsx';
import DestinationGallery from '../sections/DestinationGallery.jsx';
import { interiorPages } from '../data/interiorDesign.js';
import AdmissionPlanning, { ApplicantSwitch } from '../sections/AdmissionPlanning.jsx';
import AdmissionsFAQ from '../sections/AdmissionsFAQ.jsx';
import StudentExperience from '../sections/StudentExperience.jsx';
import HowToApply from '../sections/HowToApply.jsx';
import TravelSection from '../sections/TravelSection.jsx';

const CampusGallery = lazy(() => import('../sections/CampusGallery.jsx'));

function withEducationPhoto(node, page) {
  const photo = {categories:['img/shared/students/students.jpg','SRM Trichy students learning together'],support:['img/shared/students/culture.jpg','Students celebrating culture at SRM Trichy']}[node.attrs.id];
  if(!photo)return node;
  const figure={tag:'figure',attrs:{class:'section-education-photo'},children:[{tag:'img',attrs:{src:photo[0],alt:photo[1],loading:'lazy',width:'1100',height:'800'},children:[]}]};
  return {...node,attrs:{...node.attrs,class:`${node.attrs.class||''} education-split education-split--${page.path.slice(1)}`},children:node.children.map(child=>child.tag==='div'&&child.attrs.class==='wrap'?{...child,children:[...child.children,figure]}:child)};
}

export default function InteriorContent({ page, nodes, renderReference }) {
  const config=interiorPages[page.path];
  const isDirectory=!!page.initialLocation;
  return <>{nodes.map((node,index)=>{
    if(typeof node==='string')return null;
    if(node.attrs.class==='subhero')return <div key={index} className="interior-introduction"><InteriorHero node={node} config={config} isDirectory={isDirectory}/>{!isDirectory&&<ApplicantSwitch path={page.path}/>}</div>;
    if(node.attrs.class==='usp')return <div key={index}>
      {isDirectory ? <CareerFields city={config.variant}/> : <>
        <StudentExperience/>
        <DestinationGallery/>
        <ApplicantAdvantages node={node} international={config.variant === "international"}/>
      </>}
    </div>;
    if(node.attrs.id==='programmes')return null;
    if(node.attrs.id==='eligibility')return null;
    if(node.attrs.id==='who')return null;
    if(node.children.some(child=>child.tag==='div'&&child.children?.some(item=>item.tag==='aside'&&item.attrs.class==='notice')))return <section key={index} className="clinical-eligibility-guidance"><div className="wrap"><aside className="notice"><h2>BPT and BOT applicants</h2><p>Review the current course-specific eligibility in the IST catalogue. Confirm entrance-examination, qualification-equivalence and applicant-category requirements directly with admissions before applying.</p><SiteLink className="text-link" to="/programmes#programmes">Review course requirements</SiteLink></aside></div></section>;
    if(node.attrs.id==='documents')return <DocumentsSection key={index} node={node} international={page.path==='/international'}/>;
    if(node.attrs.id==='process')return <HowToApply key={index} node={node} international={page.path==='/international'}/>;
    if(node.attrs.id==='travel')return <TravelSection key={index} node={node}/>;
    if(node.attrs.id==='faq')return <AdmissionsFAQ key={index} node={node}/>;
    if(node.attrs.id==='heritage')return page.path==='/international' ? <AdmissionPlanning key={index}/> : null;
    if(node.attrs.class==='light list')return <div key={index}>
      <DestinationGallery city={config.variant}/>
      <Suspense fallback={<div className="section-loading" role="status">Loading campus photographs...</div>}>
        <CampusGallery city={config.variant}/>
      </Suspense>
    </div>;
    return renderReference(withEducationPhoto(node,page),index);
  })}</>;
}
