import { useCallback, useEffect, useRef, useState } from 'react';
import { useBooking } from '../../context/BookingContext';
import { PLAN_OPTIONS } from '../../data/packages';
import { useContent } from '../../context/ContentContext';

// Contact / booking modal + toast — a port of the original contact.js:
// open/close (with optional plan pre-selection), "Copy details", and the
// WhatsApp button whose link is built live from the form fields.
export default function ContactModal() {
  const { registerOpener } = useBooking();
  const { settings } = useContent();
  const WHATSAPP_NUMBER = settings.whatsapp;
  const [open, setOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const [waHref, setWaHref] = useState('https://wa.me/' + WHATSAPP_NUMBER);
  const backRef = useRef(null);
  const nameRef = useRef(null);
  const planRef = useRef(null);
  const msgRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 3200);
  }, []);

  const openModal = useCallback((plan) => {
    if (plan && planRef.current) {
      const sel = planRef.current;
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].text === plan) { sel.selectedIndex = i; break; }
      }
    }
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => setOpen(false), []);

  useEffect(() => { registerOpener(openModal); }, [registerOpener, openModal]);

  // Open/close side effects: lock body scroll, focus the name field.
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => { if (nameRef.current) nameRef.current.focus(); }, 60);
    return () => {
      document.body.style.overflow = '';
      clearTimeout(t);
    };
  }, [open ]);

  // Escape closes the modal.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeModal]);

  const computeWaHref = useCallback(() => {
    const name = nameRef.current ? nameRef.current.value.trim() : '';
    const details = msgRef.current ? msgRef.current.value.trim() : '';
    const plan = planRef.current ? planRef.current.value : '';
    const lines = [];
    lines.push(name ? "Hi Md. Rakib, I'm " + name + '.' : 'Hi Md. Rakib,');
    lines.push('Package / project type: ' + plan);
    if (details) { lines.push(''); lines.push('About my project:'); lines.push(details); }
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }, [WHATSAPP_NUMBER]);

  const refreshWa = useCallback(() => setWaHref(computeWaHref()), [computeWaHref]);

  // Save the enquiry to the Admin Dashboard inbox (fire-and-forget; the
  // WhatsApp flow below is unchanged). Silently skipped if API is offline.
  const saveInquiry = useCallback(() => {
    refreshWa();
    const payload = {
      name: nameRef.current ? nameRef.current.value.trim() : '',
      packageType: planRef.current ? planRef.current.value : '',
      message: msgRef.current ? msgRef.current.value.trim() : '',
    };
    if (!payload.name) return;
    fetch('/api/public/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  }, [refreshWa]);

  const briefText = useCallback(() => {
    const name = nameRef.current ? nameRef.current.value : '';
    const plan = planRef.current ? planRef.current.value : '';
    const msg = msgRef.current ? msgRef.current.value : '';
    return 'Name: ' + name + '\nPlan: ' + plan + '\n\nAbout my project:\n' + (msg || '—');
  }, []);

  const onCopy = () => {
    const txt = 'Design project enquiry\n\n' + briefText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(
        () => showToast('Details copied — paste them anywhere.'),
        () => showToast('Copy failed — please copy from the form.')
      );
    } else {
      showToast('Copy is not available in this browser.');
    }
  };

  return (
    <>
      {/* Booking modal */}
      <div
        className={'modal-back' + (open ? ' open' : '')}
        id="modalBack"
        ref={backRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => { if (e.target === backRef.current) closeModal(); }}
      >
        <div className="modal">
          <button className="m-close" id="modalClose" aria-label="Close" onClick={closeModal}>✕</button>
          <h3 id="modalTitle">Contact Md. Rakib</h3>
          <p className="sub">Tell me a little about your design project. Send it straight to me on WhatsApp, or copy the details to use anywhere.</p>
          <form id="bookForm" onSubmit={(e) => e.preventDefault()}>
            <div className="field"><label htmlFor="fName">Your name</label><input id="fName" ref={nameRef} required placeholder="Jane Smith" autoComplete="name" onInput={refreshWa} /></div>
            <div className="field"><label htmlFor="fPlan">Package / project type</label>
              <select id="fPlan" ref={planRef} onChange={refreshWa}>
                {PLAN_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select></div>
            <div className="field"><label htmlFor="fMsg">About your project</label><textarea id="fMsg" ref={msgRef} placeholder="What do you need designed — logo, brand identity, social posts, print? And when do you need it?" onInput={refreshWa}></textarea></div>
            <div className="m-actions">
              <button type="button" className="btn btn-light" id="copyBtn" style={{ paddingRight: '20px' }} onClick={onCopy}>Copy details</button>
              <a className="btn btn-wa" id="waBtn" href={waHref} target="_blank" rel="noopener noreferrer" aria-label="Send on WhatsApp to Md. Rakib" onClick={saveInquiry}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>Send on WhatsApp</a>
            </div>
            <div className="success-box" id="successBox"><b>Your brief is ready ✓</b><p id="successText">Use “Send on WhatsApp” to send these details straight to Md. Rakib, or “Copy details” to paste them anywhere.</p></div>
          </form>
        </div>
      </div>
      <div className={'toast' + (toastShow ? ' show' : '')} id="toast" role="status">{toastMsg}</div>
    </>
  );
}
