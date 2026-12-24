import { useReveal } from '../hooks/useReveal.js';

export function Arrow({ diagonal = false }) {
  return <svg className="interior-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

export function Reveal({ as: Tag = 'div', className = '', children, index = 0, ...props }) {
  const reveal = useReveal();
  return <Tag {...props} ref={reveal.ref} className={`${className} ${reveal.className}`.trim()} data-reveal style={{ '--i': index }}>{children}</Tag>;
}

export function SectionHeading({ eyebrow, title, children, id }) {
  return <div className="interior-heading"><div>{eyebrow && <span className="editorial-label">{eyebrow}</span>}<h2 id={id}>{title}</h2></div>{children && <div className="interior-heading-copy">{children}</div>}</div>;
}

export function TabList({ tabs, selected, onSelect, label, prefix }) {
  return <div className="editorial-tabs" role="tablist" aria-label={label} onKeyDown={event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = tabs.findIndex(tab => tab.id === selected);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
    onSelect(tabs[next].id);
    document.getElementById(`${prefix}-tab-${tabs[next].id}`)?.focus();
  }}>{tabs.map(tab => <button key={tab.id} type="button" role="tab" id={`${prefix}-tab-${tab.id}`} aria-controls={`${prefix}-panel-${tab.id}`} aria-selected={selected === tab.id} tabIndex={selected === tab.id ? 0 : -1} onClick={() => onSelect(tab.id)}>{tab.label}{tab.count !== undefined && <span>{tab.count}</span>}</button>)}</div>;
}
