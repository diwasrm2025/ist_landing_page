import { useEffect, useRef, useState } from 'react';
import { Arrow, SectionHeading } from '../components/InteriorUI.jsx';
import { descendants, first, textContent } from '../utils/referenceContent.js';
import { assetUrl } from '../utils/assetUrl.js';
import { site } from '../data/site.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import '../styles/how-to-apply.css';

function stepGuidance(index, international) {
  return [
    { label: 'Begin here', description: 'Start your application through the SRM Trichy registration portal. Keep your contact details ready before you begin.', action: 'Open registration portal', href: site.portal },
    { label: 'Find your direction', description: 'Explore the programmes and their subject areas. Choose the academic path you want to discuss with admissions.', action: 'Explore programmes', href: '#programmes' },
    international
      ? { label: 'Check your qualifications', description: 'Review the eligibility in your course details. Confirm qualification equivalence and applicant-category requirements with admissions.', action: 'Review course eligibility', href: '#programmes' }
      : { label: 'Know the requirements', description: 'Review the official eligibility available through your course details. Confirm the current programme-specific requirements with admissions before applying.', action: 'Review eligibility guidance', href: '#programmes' },
    { label: 'Take the next step', description: 'Continue to the official registration portal to complete and submit your application. Check your details carefully before submission.', action: 'Continue to application portal', href: site.portal },
    { label: 'Get organised', description: 'Use the document checklist below to prepare your records. Confirm any additional documents and the submission process with admissions.', action: 'View document checklist', href: '#documents' },
    { label: 'Stay in touch', description: 'Speak with admissions to confirm any remaining requirements and the next steps for completing your admission.', action: 'Contact admissions', href: `mailto:${site.email}` },
  ][index];
}

export default function HowToApply({ node, international = false }) {
  const steps = descendants(node, n => n.tag === 'li').map(n => textContent(first(n, 'h3')));
  const [active, setActive] = useState(0);
  const buttons = useRef([]);
  const section=useRef(null);
  const reduced=useMediaQuery('(prefers-reduced-motion: reduce)');
  const [playing,setPlaying]=useState(true);
  const [visible,setVisible]=useState(false);
  const [pageVisible,setPageVisible]=useState(!document.hidden);
  const [hovered,setHovered]=useState(false);
  const [focused,setFocused]=useState(false);
  const automatic=playing&&!reduced&&visible&&pageVisible&&!hovered&&!focused;
  useEffect(()=>{
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>setVisible(entries.some(entry=>entry.isIntersecting)),{threshold:.2});
    if(section.current)observer.observe(section.current);
    return()=>observer.disconnect();
  },[]);
  useEffect(()=>{const change=()=>setPageVisible(!document.hidden);document.addEventListener('visibilitychange',change);return()=>document.removeEventListener('visibilitychange',change);},[]);
  useEffect(()=>{
    if(!automatic)return;
    const timer=setTimeout(()=>setActive(index=>(index+1)%steps.length),8000);
    return()=>clearTimeout(timer);
  },[automatic,active,steps.length]);
  const select = (index, moveFocus = false) => {
    setPlaying(false);
    setActive(index);
    if (moveFocus) buttons.current[index]?.focus({ preventScroll: true });
  };
  const keyDown = event => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? steps.length - 1
      : (active + (['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 1) + steps.length) % steps.length;
    select(next, true);
  };

  return <section ref={section} id="process" className="how-to-apply" aria-labelledby="how-to-apply-title" onPointerEnter={event=>{if(event.pointerType!=='touch')setHovered(true);}} onPointerLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false);}}>
    <div className="wrap">
      <SectionHeading eyebrow="Your next chapter starts here" title="How to apply" id="how-to-apply-title">
        <p>Six steps. One clear path. Explore each stage of your {international ? 'international' : 'national'} admission journey.</p>
      </SectionHeading>
      <div className="application-autoplay-controls"><span>{reduced?'Automatic changes are off for reduced motion.':'Steps change every 8 seconds. Pause or choose any step to explore.'}</span><button type="button" disabled={reduced} aria-pressed={playing&&!reduced} onClick={()=>setPlaying(value=>!value)}>{reduced?'Auto changes off':playing?'Pause automatic steps':'Resume automatic steps'}</button></div>
      <div className="application-auto-bar" aria-hidden="true"><i key={active} style={{animationPlayState:automatic?'running':'paused'}}/></div>
      <div className="application-journey">
        <div className="application-step-list" role="tablist" aria-label="Application steps" aria-orientation="vertical" onKeyDown={keyDown}>
          {steps.map((title, index) => <button key={title} type="button" role="tab"
            id={`application-step-${index}`} aria-controls={`application-panel-${index}`}
            aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            ref={element => { buttons.current[index] = element; }} onClick={() => select(index)}>
            <span className="application-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="application-step-name"><small>Step {String(index + 1).padStart(2, '0')}</small><span>{title}</span></span>
            <Arrow />
          </button>)}
        </div>
        <div className="application-detail-stage">
          <div className="application-photo-banner">
            <img src={assetUrl('img/experience/students.jpg')} alt="SRM Trichy students learning together on campus" loading="lazy" width="1031" height="866" />
            <div><span>SRM Trichy Admissions</span><p>A new chapter.<br />A clear way forward.</p></div>
          </div>
          {steps.map((title, index) => {
            const guidance = stepGuidance(index, international);
            const external = guidance.href.startsWith('https:');
            return <div key={title} role="tabpanel" id={`application-panel-${index}`} aria-labelledby={`application-step-${index}`}
              hidden={active !== index} tabIndex="0" className="application-detail-panel">
              <div className="application-detail-top"><span className="editorial-label">{guidance.label}</span><span className="application-step-count">{String(index + 1).padStart(2, '0')} <span>/ {String(steps.length).padStart(2, '0')}</span></span></div>
              <h3>{title}</h3>
              <p>{guidance.description}</p>
              <a className="btn gold application-action" href={guidance.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{guidance.action}<Arrow diagonal={external} /></a>
              <div className="application-panel-navigation">
                <button type="button" disabled={active === 0} onClick={() => select(active - 1, true)}><span className="application-back-arrow"><Arrow /></span>Previous step</button>
                <span aria-label={`Viewing step ${index + 1} of ${steps.length}`}>{steps.map((_, dot) => <i key={dot} className={active === dot ? 'current' : ''} />)}</span>
                <button type="button" disabled={active === steps.length - 1} onClick={() => select(active + 1, true)}>Next step<Arrow /></button>
              </div>
            </div>;
          })}
        </div>
      </div>
      <p className="application-help">A question along the way? <a href={site.phone.href}>Call {site.phone.label}</a><span aria-hidden="true"> · </span><a href={`mailto:${site.email}`}>Email admissions<Arrow diagonal /></a></p>
    </div>
  </section>;
}
