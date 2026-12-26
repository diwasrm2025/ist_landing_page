import SiteLink from '../components/SiteLink.jsx';
import { Arrow, Reveal } from '../components/InteriorUI.jsx';
import { assetUrl } from '../utils/assetUrl.js';
import { site } from '../data/site.js';

const experiences = [
 {image:'img/shared/students/students.jpg',alt:'SRM Trichy students learning together on campus',title:'Learn together.',description:'Explore the programmes and plan your learning journey.',href:'/programmes',action:'Explore programmes'},
 {image:'img/shared/campuses/medical-campus.jpg',alt:'Trichy SRM Medical College Hospital and Research Centre',title:'Find your institution.',description:'See the institutions in Tiruchirappalli and visit their websites.',href:'/trichy#campus-institutions',action:'Explore campus institutions'},
 {image:'img/shared/students/library.jpg',alt:'Books in the SRM Trichy library',title:'Explore new ideas.',description:'Get your documents ready and take your next step.',href:'#documents',action:'Prepare your documents'},
];
export default function StudentExperience() {
 return <section className="student-experience" aria-labelledby="student-experience-title"><div className="wrap">
  <Reveal className="experience-introduction"><span className="editorial-label">Study at SRM Trichy</span><h2 id="student-experience-title">First explore.<br/>Then take your next step.</h2><p>Picture your learning journey at SRM Trichy. Explore the programmes, get your documents ready, and speak with admissions about the next step.</p><div className="student-experience-actions"><SiteLink className="btn navy" to="/programmes">Explore Programmes<Arrow/></SiteLink><a className="text-link" href={site.portal} target="_blank" rel="noopener noreferrer">Apply Now<Arrow diagonal/></a></div></Reveal>
  <div className="experience-cards">{experiences.map((item,index)=><Reveal as={SiteLink} className="experience-card" to={item.href} key={item.image} index={index}><div className="experience-card-photo"><img src={assetUrl(item.image)} alt={item.alt} width="1000" height="750" loading="lazy"/><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span></div><div className="experience-card-copy"><h3>{item.title}</h3><p>{item.description}</p><span className="experience-card-action">{item.action}<Arrow diagonal/></span></div></Reveal>)}</div>
 </div></section>;
}
