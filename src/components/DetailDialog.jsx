import { useEffect, useRef } from 'react';

export default function DetailDialog({ title, children, onDismiss, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  }, []);
  return <dialog ref={ref} className={`editorial-dialog ${className}`} aria-labelledby="detail-dialog-title" onCancel={event => { event.preventDefault(); onDismiss(); }} onKeyDown={event => { if(event.key==='Escape'){event.preventDefault();event.stopPropagation();onDismiss();} }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onDismiss(); } }}>
    <div className="dialog-header"><h2 id="detail-dialog-title">{title}</h2><button type="button" className="dialog-close" aria-label="Close details" onClick={onDismiss}><span aria-hidden="true">×</span></button></div>
    {children}
  </dialog>;
}
