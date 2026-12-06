/* GSAP timelines for the two additional hero characters (raster collage
   cut-outs). Pauses when the hero leaves the viewport; returns a full cleanup. */
import gsap from 'gsap';

export function initHeroStudio(): () => void {
  const layer = document.querySelector('.hero-studio-layer');
  const hero = document.querySelector('.section-hero');
  if (!layer || !hero) return () => {};

  const q = (sel: string) => layer.querySelector(sel);
  const qa = (sel: string) => Array.from(layer.querySelectorAll(sel));

  const boyBody = q('[data-hs="boy-body"]');
  const boyFlash = q('[data-hs="boy-flash"]');
  const boyShot = q('[data-hs="boy-shot"]');

  const devBody = q('[data-hs="dev-body"]');
  const devTerminal = q('[data-hs="dev-terminal"]');
  const devCodeLines = qa('[data-hs="dev-code-line"]');
  const devBadge = q('[data-hs="dev-badge"]');

  const editorBody = q('[data-hs="editor-body"]');
  const editorTimeline = q('[data-hs="editor-timeline"]');
  const editorClips = qa('[data-hs="editor-clip"]');
  const editorPlayhead = q('[data-hs="editor-playhead"]');
  const editorPlay = q('[data-hs="editor-play"]');

  const girlBody = q('[data-hs="girl-body"]');
  const girlSheet = q('[data-hs="girl-sheet"]');
  const girlLines = qa('[data-hs="girl-line"]');
  const girlBulb = q('[data-hs="girl-bulb"]');
  const girlNotes = qa('[data-hs="girl-note"]');

  if (!boyBody || !girlBody) return () => {};

  /* ---------------- initial states ---------------- */
  gsap.set(boyBody, { svgOrigin: '512 1480', y: 0, scale: 1 });
  gsap.set(boyFlash, { svgOrigin: '760 256', scale: 0, opacity: 0 });
  gsap.set(boyShot, { svgOrigin: '768 128', scale: 0.3, opacity: 0, x: 0, y: 0, rotation: 0 });

  if (devBody) {
    gsap.set(devBody, { svgOrigin: '512 1480', y: 0, scale: 1 });
    gsap.set(devTerminal, { svgOrigin: '820 260', scale: 0, opacity: 0, rotation: -8 });
    gsap.set(devCodeLines, { transformOrigin: '0% 50%', scaleX: 0 });
    gsap.set(devBadge, { svgOrigin: '816 90', scale: 0, opacity: 0, y: 20 });
  }

  if (editorBody) {
    gsap.set(editorBody, { svgOrigin: '512 1480', y: 0, scale: 1 });
    gsap.set(editorTimeline, { svgOrigin: '204 250', scale: 0, opacity: 0, rotation: 8 });
    gsap.set(editorClips, { transformOrigin: '0% 50%', scaleX: 0 });
    gsap.set(editorPlayhead, { x: 0 });
    gsap.set(editorPlay, { svgOrigin: '188 86', scale: 0, opacity: 0, y: 20 });
  }

  gsap.set(girlBody, { svgOrigin: '512 1480', y: 0, rotation: 0 });
  gsap.set(girlSheet, { svgOrigin: '190 250', scale: 0, opacity: 0, rotation: 10 });
  gsap.set(girlLines, { transformOrigin: '0% 50%', scaleX: 0 });
  gsap.set(girlBulb, { svgOrigin: '190 88', scale: 0, opacity: 0 });
  gsap.set(girlNotes, { transformOrigin: '50% 50%', scale: 0, opacity: 0, y: 40 });

  /* ---------------- role-specific studio choreography (replaces uniform bounce) ---------------- */
  // Boy (Photographer): steady aim lean-in -> crisp shutter recoil
  const idleBoy = gsap
    .timeline({ repeat: -1 })
    .to(boyBody, { y: -6, x: 7, rotation: 2.0, duration: 0.9, ease: 'power2.out' })
    .to(boyBody, { y: -3, x: 9, rotation: 2.4, duration: 0.5, ease: 'sine.inOut' })
    .to(boyBody, { y: 0, x: -4, rotation: -1.4, duration: 0.55, ease: 'power2.inOut' })
    .to(boyBody, { y: 0, x: 0, rotation: 0, duration: 0.45, ease: 'sine.out' });

  // Dev (Developer): crisp typing micro-cadence -> upright ship pop
  const idleDev = devBody
    ? gsap
        .timeline({ repeat: -1 })
        .to(devBody, { y: -5, rotation: 1.4, duration: 0.22, ease: 'power1.inOut' })
        .to(devBody, { y: -1, rotation: 0.8, duration: 0.22, ease: 'power1.inOut' })
        .to(devBody, { y: -6, rotation: 1.7, duration: 0.22, ease: 'power1.inOut' })
        .to(devBody, { y: -1, rotation: 0.6, duration: 0.22, ease: 'power1.inOut' })
        .to(devBody, { y: -14, rotation: -1.6, scale: 1.018, duration: 0.45, ease: 'back.out(2)' })
        .to(devBody, { y: 0, rotation: 0, scale: 1, duration: 0.65, ease: 'sine.inOut' })
    : null;

  // Editor (Video Editor): smooth rhythmic beat-scrubbing groove
  const idleEditor = editorBody
    ? gsap
        .timeline({ repeat: -1 })
        .to(editorBody, { y: -10, x: -6, rotation: -2.0, duration: 0.55, ease: 'sine.inOut' })
        .to(editorBody, { y: -2, x: 4, rotation: 1.5, duration: 0.55, ease: 'sine.inOut' })
        .to(editorBody, { y: -12, x: -3, rotation: -1.2, scale: 1.02, duration: 0.5, ease: 'power2.out' })
        .to(editorBody, { y: 0, x: 0, rotation: 0, scale: 1, duration: 0.55, ease: 'sine.inOut' })
    : null;

  // Girl (Strategist): thoughtful writing sway -> eureka lift
  const idleGirl = gsap
    .timeline({ repeat: -1 })
    .to(girlBody, { y: -4, x: -5, rotation: -2.2, duration: 1.1, ease: 'sine.inOut' })
    .to(girlBody, { y: -15, x: 3, rotation: 1.6, scale: 1.015, duration: 0.65, ease: 'back.out(1.8)' })
    .to(girlBody, { y: 0, x: 0, rotation: 0, scale: 1, duration: 0.95, ease: 'sine.inOut' });

  /* ---------------- BOY: focus → shutter → flash → print ---------------- */
  const boyTl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.inOut' } });

  boyTl
    // raise / steady the camera
    .to(boyBody, { scale: 1.02, duration: 0.5, ease: 'power2.out' }, 0)
    // shutter press
    .to(boyBody, { scale: 0.985, x: -10, duration: 0.09, ease: 'power2.in' }, 1.15)
    .to(boyFlash, { scale: 1, opacity: 1, duration: 0.07, ease: 'power4.out' }, 1.22)
    .to(boyBody, { scale: 1, x: 0, duration: 0.3, ease: 'power2.out' }, 1.27)
    .to(boyFlash, { scale: 1.55, opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.32)
    // the shot prints and floats away
    .to(boyShot, { opacity: 1, scale: 1, duration: 0.24, ease: 'back.out(2.2)' }, 1.36)
    .to(boyShot, { x: 120, y: -170, rotation: 16, opacity: 0, duration: 1.1, ease: 'power2.in' }, 1.75)
    .to(boyBody, { scale: 1, duration: 0.4 }, 2.9)
    .to({}, { duration: 0.8 }, 3.3);

  /* ---------------- GIRL: script → brainstorm → strategy ---------------- */
  const girlTl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });

  girlTl
    // the script page appears
    .to(girlSheet, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, 0)
    // writing, line by line
    .to(girlLines[0], { scaleX: 1, duration: 0.45, ease: 'none' }, 0.45)
    .to(girlLines[1], { scaleX: 1, duration: 0.5, ease: 'none' }, 0.95)
    .to(girlLines[2], { scaleX: 1, duration: 0.42, ease: 'none' }, 1.5)
    .to(girlLines[3], { scaleX: 1, duration: 0.5, ease: 'none' }, 1.97)
    .to(girlLines[4], { scaleX: 1, duration: 0.38, ease: 'none' }, 2.52)
    // brainstorm
    .to(girlBody, { rotation: -1.6, duration: 0.6, ease: 'power2.inOut' }, 3.0)
    .to(girlBulb, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(3)' }, 3.65)
    // content strategy
    .to(girlNotes[0], { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'back.out(2.5)' }, 4.15)
    .to(girlNotes[1], { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'back.out(2.5)' }, 4.35)
    .to(girlBody, { rotation: 0, duration: 0.6 }, 4.9)
    // reset
    .to([girlBulb, girlNotes], { scale: 0, opacity: 0, duration: 0.35, ease: 'power2.in' }, 6.1)
    .to(girlSheet, { scale: 0, opacity: 0, rotation: 10, duration: 0.35, ease: 'power2.in' }, 6.2)
    .to({}, { duration: 0.6 }, 6.6);

  /* ---------------- DEV: terminal opens → types code → build ships ---------------- */
  let devTl: gsap.core.Timeline | null = null;
  if (devBody && devTerminal && devBadge) {
    devTl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });
    devTl
      .to(devTerminal, { scale: 1, opacity: 1, rotation: 0, duration: 0.48, ease: 'back.out(2)' }, 0)
      .to(devCodeLines[0], { scaleX: 1, duration: 0.35, ease: 'none' }, 0.42)
      .to(devCodeLines[1], { scaleX: 1, duration: 0.42, ease: 'none' }, 0.82)
      .to(devCodeLines[2], { scaleX: 1, duration: 0.32, ease: 'none' }, 1.28)
      .to(devCodeLines[3], { scaleX: 1, duration: 0.4, ease: 'none' }, 1.65)
      .to(devCodeLines[4], { scaleX: 1, duration: 0.28, ease: 'none' }, 2.1)
      .to(devBadge, { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'back.out(2.6)' }, 2.55)
      .to(devBadge, { y: -12, duration: 0.6, ease: 'sine.inOut' }, 3.1)
      .to([devBadge, devTerminal], { scale: 0, opacity: 0, duration: 0.35, ease: 'power2.in' }, 4.6)
      .to({}, { duration: 0.6 }, 5.0);
  }

  /* ---------------- EDITOR: timeline opens → clips snap → playhead scrubs → render ---------------- */
  let editorTl: gsap.core.Timeline | null = null;
  if (editorBody && editorTimeline && editorPlayhead && editorPlay) {
    editorTl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });
    editorTl
      .to(editorTimeline, { scale: 1, opacity: 1, rotation: 0, duration: 0.48, ease: 'back.out(2)' }, 0.25)
      .to(editorClips, { scaleX: 1, duration: 0.28, stagger: 0.18, ease: 'power2.out' }, 0.72)
      .to(editorPlayhead, { x: 186, duration: 1.85, ease: 'none' }, 1.45)
      .to(editorPlay, { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'back.out(2.6)' }, 2.75)
      .to(editorPlay, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 3.35)
      .to([editorPlay, editorTimeline], { scale: 0, opacity: 0, duration: 0.35, ease: 'power2.in' }, 4.75)
      .set(editorPlayhead, { x: 0 }, 5.2)
      .to({}, { duration: 0.5 }, 5.25);
  }

  /* ---------------- interactive hover pop + pointer parallax ---------------- */
  const chars = qa('.hero-studio-char');
  const depths = [14, 7, -7, -14];
  const cleanups: Array<() => void> = [];

  chars.forEach((el) => {
    gsap.set(el, { transformOrigin: '50% 100%' });
    const onEnter = () => {
      gsap.to(el, { scale: 1.055, y: -12, duration: 0.35, ease: 'back.out(2.2)', overwrite: 'auto' });
    };
    const onLeave = () => {
      gsap.to(el, { scale: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    });
  });

  if (window.matchMedia('(pointer: fine)').matches) {
    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const rect = hero.getBoundingClientRect();
      const nx = ((pe.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      chars.forEach((el, i) => {
        gsap.to(el, { x: nx * (depths[i] ?? 10), duration: 0.6, ease: 'power2.out', overwrite: 'auto' });
      });
    };
    const onReset = () => {
      chars.forEach((el) => {
        gsap.to(el, { x: 0, duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
      });
    };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onReset);
    cleanups.push(() => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onReset);
    });
  }

  /* ---------------- viewport pause / resume ---------------- */
  const allTimelines = [idleBoy, idleDev, idleEditor, idleGirl, boyTl, devTl, editorTl, girlTl].filter(
    (t): t is gsap.core.Timeline => Boolean(t),
  );
  let visible = true;
  const setRunning = (run: boolean) => {
    if (run === visible) return;
    visible = run;
    allTimelines.forEach((t) => (run ? t.play() : t.pause()));
  };

  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => setRunning(entry.isIntersecting)),
    { threshold: 0.02 },
  );
  io.observe(hero);

  const onVisibility = () => setRunning(!document.hidden && visible);
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    cleanups.forEach((fn) => fn());
    allTimelines.forEach((t) => t.kill());
    gsap.killTweensOf(
      [
        ...chars,
        boyBody,
        boyFlash,
        boyShot,
        devBody,
        devTerminal,
        devBadge,
        ...devCodeLines,
        editorBody,
        editorTimeline,
        editorPlayhead,
        editorPlay,
        ...editorClips,
        girlBody,
        girlSheet,
        girlBulb,
        ...girlLines,
        ...girlNotes,
      ].filter(Boolean),
    );
  };
}
