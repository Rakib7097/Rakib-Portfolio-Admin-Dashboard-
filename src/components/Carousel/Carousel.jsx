import { useEffect, useRef } from 'react';
import { useContent } from '../../context/ContentContext';

// 3D coverflow carousel — 9 designs from Md. Rakib's Drive folder, directly
// below the logo row. The carousel alone on the background gradient — no
// heading, no caption, no counter, no prev/next buttons. Drag or swipe to
// spin it. Rendered inside the hero section's .worked block (see Hero.jsx).
export default function Carousel() {
  const { carousel } = useContent();
  const stageRef = useRef(null);

  useEffect(() => {
    /* ---------- 3D coverflow carousel engine ----------
       A direct port of the original carousel.js. A single continuous
       position value gives every card a signed offset d from the centre;
       four curves place it (offsets in units of the card width W, anchors
       at whole steps, smoothstep-blended between):
         |d|     0     1      2      3      4      5
         x/W     0     0.61   0.82   0.97   1.05   1.09
         scale   1     0.61   0.47   0.35   0.26   0.20
         rotY    0°    73°    80°    85°    88°    89°
         opac.   1     1      1      1      0.5    0
       Motion is continuous: a slow auto-rotation, drag/swipe that throws
       with momentum, then a gentle ease back into the auto-rotation. It
       pauses on hover and while dragging, and never auto-rotates (or
       throws) under prefers-reduced-motion. Cards are positioned on the
       first frame, so they can never sit stuck invisible. */
    const stage = stageRef.current;
    if (!stage) return undefined;
    const cards = Array.prototype.slice.call(stage.querySelectorAll('.c3d-card'));
    const N = cards.length;
    if (!N) return undefined;
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }
    const AUTO = 0.00030;        /* cards per ms — one design glides through the centre ≈ every 3.3s */
    const AX = [0, 0.61, 0.82, 0.97, 1.05, 1.09];   /* centre offset, × card width */
    const AS = [1, 0.61, 0.47, 0.35, 0.26, 0.20];   /* scale (height follows) */
    const AR = [0, 73, 80, 85, 88, 89];             /* rotateY, degrees */
    const AO = [1, 1, 1, 1, 0.5, 0];                /* opacity */
    let pos = 0, vel = reduced ? 0 : AUTO;
    let target = null, tweenFrom = 0, tweenStart = 0, tweenDur = 600;
    let dragging = false, dragStartX = 0, dragStartPos = 0, dragMoved = 0, suppressClick = false;
    let dragVel = 0, lastMoveT = 0, lastMovePos = 0;
    let hovering = false, inView = true, resumeAt = 0, lastT = null;
    let rafId = 0, clickTimer = 0;
    function cardW() { return cards[0].offsetWidth || 500; }
    function stepPx() { return Math.max(cardW() * 0.61, 60); } /* screen px of drag per card step at the centre */
    function wrapD(d) { d = ((d % N) + N) % N; if (d > N / 2) d -= N; return d; }
    function curve(T, ad) {
      if (ad >= 5) return T[5];
      const k = Math.floor(ad), f = ad - k, s = f * f * (3 - 2 * f);
      return T[k] + (T[k + 1] - T[k]) * s;
    }
    function render() {
      const W = cardW();
      for (let i = 0; i < N; i++) {
        const d = wrapD(i - pos), ad = Math.abs(d), sgn = d < 0 ? -1 : 1;
        const x = sgn * curve(AX, ad) * W;
        const sc = curve(AS, ad);
        const rot = sgn * curve(AR, ad);
        const op = curve(AO, ad);
        cards[i].style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,0,0) rotateY(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
        cards[i].style.zIndex = String(300 - Math.round(ad * 20));
        cards[i].style.opacity = op.toFixed(3);
        cards[i].style.visibility = op <= 0.02 ? 'hidden' : 'visible';
        cards[i].style.pointerEvents = (ad > 3.4 || dragging) ? 'none' : 'auto';
        cards[i].classList.toggle('is-center', ad < 0.5);
      }
    }
    function tweenTo(newTarget) {
      if (reduced) { pos = newTarget; target = null; vel = 0; render(); return; }
      tweenFrom = pos; target = newTarget; tweenStart = performance.now();
      tweenDur = Math.min(1000, 420 + Math.abs(newTarget - pos) * 320);
    }
    function frame(ts) {
      if (lastT === null) lastT = ts;
      const dt = Math.min(ts - lastT, 64); lastT = ts;
      if (target !== null) {
        const t = (ts - tweenStart) / tweenDur;
        if (t >= 1) { pos = target; target = null; vel = 0; resumeAt = ts + 1600; }
        else { const e = 1 - Math.pow(1 - t, 3); pos = tweenFrom + (target - tweenFrom) * e; }
      } else if (!dragging) {
        /* Velocity eases toward the auto-rotation speed (or to a stop while
           hovering / off-screen / just after an interaction) — this is what
           gives a thrown drag its momentum glide and the rotation its gentle
           starts and stops. */
        const goal = (!reduced && !hovering && inView && ts >= resumeAt) ? AUTO : 0;
        vel += (goal - vel) * (1 - Math.exp(-dt / 900));
        if (Math.abs(vel) > 0.000001) pos += vel * dt;
      }
      render();
      rafId = requestAnimationFrame(frame);
    }
    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; };
    stage.addEventListener('mouseenter', onEnter);
    stage.addEventListener('mouseleave', onLeave);
    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => { es.forEach((en) => { inView = en.isIntersecting; }); }, { threshold: 0.15 });
      io.observe(stage);
    }
    const onDown = (e) => {
      dragging = true; dragMoved = 0; dragStartX = e.clientX; dragStartPos = pos; target = null;
      dragVel = 0; lastMoveT = performance.now(); lastMovePos = pos;
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      stage.classList.add('grabbing');
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > dragMoved) dragMoved = Math.abs(dx);
      pos = dragStartPos - dx / stepPx();
      const now = performance.now(), mdt = now - lastMoveT;
      if (mdt > 16) {
        const inst = (pos - lastMovePos) / mdt;
        dragVel = dragVel * 0.65 + inst * 0.35;
        lastMoveT = now; lastMovePos = pos;
      }
      render();
    };
    function endDrag() {
      if (!dragging) return;
      dragging = false; stage.classList.remove('grabbing');
      suppressClick = dragMoved > 8;
      /* Throw: hand the drag velocity to the frame loop, which decays it
         gently back into the auto-rotation — no hard snap to a card. */
      vel = reduced ? 0 : Math.max(-0.004, Math.min(0.004, dragVel));
      resumeAt = performance.now() + 400;
      if (suppressClick) { clickTimer = setTimeout(() => { suppressClick = false; }, 80); }
      render();
    }
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    const clickHandlers = cards.map((card) => {
      const h = () => {
        if (suppressClick) return;
        const i = parseInt(card.getAttribute('data-i'), 10) || 0;
        if (Math.abs(wrapD(i - pos)) < 0.05) return;
        tweenTo(pos + wrapD(i - pos));
      };
      card.addEventListener('click', h);
      return [card, h];
    });
    render();
    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(clickTimer);
      if (io) io.disconnect();
      stage.removeEventListener('mouseenter', onEnter);
      stage.removeEventListener('mouseleave', onLeave);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', endDrag);
      stage.removeEventListener('pointercancel', endDrag);
      clickHandlers.forEach(([card, h]) => card.removeEventListener('click', h));
    };
  }, [carousel]);

  return (
    <>
      <div className="c3d" id="designCarousel">
        <div className="c3d-stage" id="c3dStage" ref={stageRef} role="group" aria-roledescription="carousel" aria-label="Featured designs — drag or swipe to spin the carousel">
          {carousel.map((s, i) => (
            <div className="c3d-card" key={s.src} data-i={i} data-title={s.title}>
              <img src={s.src} alt={s.alt} draggable={false} {...(i > 0 ? { loading: 'lazy' } : {})} />
            </div>
          ))}
        </div>
      </div>
      <a className="scroll-hint" href="#projects" aria-label="Scroll down to see projects"><span className="lbl">Scroll down</span><span className="line"></span><span className="mouse" aria-hidden="true"></span><span className="line"></span><span className="lbl">to see projects</span></a>
    </>
  );
}
