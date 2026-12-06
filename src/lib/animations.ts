/* eslint-disable @typescript-eslint/no-explicit-any */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import { initHeroStudio } from './heroStudio';

gsap.registerPlugin(SplitText, ScrollTrigger, DrawSVGPlugin);

const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  ctx.querySelector(sel) as T | null;
const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  Array.from(ctx.querySelectorAll(sel)) as T[];

const hasDrawSVG = true;

/* =====================================================================
   LENIS + SCROLLTRIGGER PROXY  (port of reference script_35)
===================================================================== */
function initLenis() {
  const wrapper = $('.page');
  if (!wrapper) return null;

  const content =
    wrapper.children && wrapper.children.length > 1 ? wrapper : wrapper.firstElementChild || wrapper;

  const isTouch = matchMedia('(pointer: coarse)').matches;

  ScrollTrigger.config({ ignoreMobileResize: true });

  let resizeTimer: ReturnType<typeof setTimeout> | null = null;
  function updateViewportHeight(immediate = false) {
    const run = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', vh + 'px');
      wrapper!.style.height = window.innerHeight + 'px';
      ScrollTrigger.refresh();
    };
    if (immediate) {
      run();
      return;
    }
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(run, 150);
  }

  updateViewportHeight(true);
  window.addEventListener('resize', () => updateViewportHeight(false), { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(() => updateViewportHeight(true), 200), { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => updateViewportHeight(false), { passive: true });
  }

  const lenis = new Lenis({
    wrapper: wrapper as HTMLElement,
    content: content as HTMLElement,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    infinite: false,
    duration: isTouch ? 1.0 : 1.15,
    wheelMultiplier: 1.0,
    touchMultiplier: isTouch ? 1.6 : 2.2,
    touchInertiaMultiplier: isTouch ? 18 : 40,
    syncTouch: true,
    syncTouchLerp: isTouch ? 0.1 : 0.35,
    touchInertiaExponent: 2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  } as any);

  (window as any).lenis = lenis;

  let imgResizeTimer: ReturnType<typeof setTimeout> | null = null;
  const onImgLoad = () => {
    if (imgResizeTimer) clearTimeout(imgResizeTimer);
    imgResizeTimer = setTimeout(() => {
      if ((window as any).lenis) (window as any).lenis.resize();
    }, 100);
  };
  $$('img', wrapper).forEach((img) => {
    if (!(img as HTMLImageElement).complete) {
      img.addEventListener('load', onImgLoad, { once: true });
    }
  });

  lenis.on('scroll', ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(wrapper, {
    scrollTop(value?: number) {
      if (arguments.length) lenis.scrollTo(value as number, { immediate: true });
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: (wrapper as HTMLElement).clientWidth || window.innerWidth,
        height: (wrapper as HTMLElement).clientHeight || window.innerHeight,
      };
    },
    pinType: 'transform',
  });

  ScrollTrigger.defaults({ scroller: wrapper });
  ScrollTrigger.addEventListener('refresh', () => lenis.resize());
  ScrollTrigger.refresh();
  window.addEventListener('load', () => {
    updateViewportHeight();
    ScrollTrigger.refresh();
  });

  gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

/* =====================================================================
   LOADER  (port of reference script_01)
===================================================================== */
function notifyLoaderComplete() {
  (window as any).__two26LoaderDone = true;
  document.body.setAttribute('data-two26-loader-done', 'true');
  document.dispatchEvent(new CustomEvent('two26:loaderComplete'));
}

function initLoader() {
  const loader = $('.loader');
  if (!loader) {
    notifyLoaderComplete();
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    loader.style.display = 'none';
    loader.style.pointerEvents = 'none';
    notifyLoaderComplete();
    return;
  }

  const navEntries = performance.getEntriesByType('navigation') as any[];
  const navigationEntry = navEntries.length > 0 ? navEntries[0] : null;
  const isReload = navigationEntry && navigationEntry.type === 'reload';
  const isReloadLegacy =
    typeof (performance as any).navigation !== 'undefined' && (performance as any).navigation.type === 1;
  const wasNavigated = sessionStorage.getItem('two26_navigated') === 'true';

  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute('href');
    if (
      href &&
      !href.startsWith('#') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      link.target !== '_blank' &&
      !link.hasAttribute('download') &&
      link.origin === window.location.origin
    ) {
      sessionStorage.setItem('two26_navigated', 'true');
    }
  });

  if (wasNavigated && !(isReload || isReloadLegacy)) {
    sessionStorage.removeItem('two26_navigated');
    loader.style.display = 'none';
    loader.style.pointerEvents = 'none';
    notifyLoaderComplete();
    return;
  }

  const bgStrokeContainer = $('.svg-bg-stroke', loader);
  const bgSvg = bgStrokeContainer ? bgStrokeContainer.querySelector('svg') : null;
  const bgPaths = bgSvg ? Array.from(bgSvg.querySelectorAll('path')) : [];
  const pathOrangeBg: any = bgPaths[0] || null;
  const pathPinkBg: any = bgPaths[1] || null;

  const logoContainer = $('.loader-inner', loader);
  const logoSvg: any = loader.querySelector('.two26-logo-svg');
  const shadowWordmark: any = loader.querySelector('.shadow-loader-wordmark');

  const originalOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const BG_STROKE_WIDTH_START = 3000;
  const BG_STROKE_WIDTH_END = 1000;

  [pathOrangeBg, pathPinkBg].forEach((p) => {
    if (!p) return;
    p.style.strokeLinecap = 'round';
    p.setAttribute('stroke-linecap', 'round');
    gsap.set(p, { x: 0, y: 0, drawSVG: '0% 100%', strokeWidth: BG_STROKE_WIDTH_START });
  });

  let logoTimeline: any = null;

  if (shadowWordmark) {
    gsap.set(shadowWordmark, { opacity: 0, scale: 0.78, y: 24, transformOrigin: '50% 50%' });
    logoTimeline = gsap.timeline({ delay: 0.15 });
    logoTimeline
      .to(shadowWordmark, { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'back.out(1.8)' })
      .to({}, { duration: 0.35 });
  } else if (logoSvg) {
    const paths = Array.from(logoSvg.querySelectorAll('path')) as any[];
    if (paths.length >= 6) {
      const pathRibbon = paths[0];
      const letter2 = paths[1];
      const letter6 = paths[2];
      const pathW = paths[3];
      const letterT = paths[4];
      const letterO = paths[5];
      const letters = [letterT, letterO, letter2, letter6];

      pathRibbon.style.strokeLinecap = 'round';
      pathRibbon.style.strokeLinejoin = 'round';
      gsap.set(pathRibbon, { drawSVG: '0% 0%', strokeWidth: 0 });

      pathW.style.strokeLinecap = 'butt';
      pathW.style.strokeLinejoin = 'miter';
      pathW.setAttribute('stroke-linecap', 'butt');
      pathW.setAttribute('stroke-linejoin', 'miter');
      gsap.set(pathW, { drawSVG: '0%', strokeWidth: 19 });

      letters.forEach((letter) => {
        const randomAngle = gsap.utils.random(-25, 25);
        letter.setAttribute('stroke', '#F1EFAC');
        letter.setAttribute('stroke-linejoin', 'round');
        const bbox = letter.getBBox();
        const cx = bbox.x + bbox.width / 2;
        const cy = bbox.y + bbox.height / 2;
        gsap.set(letter, { scale: 0, rotation: randomAngle, strokeWidth: 6, svgOrigin: `${cx} ${cy}` });
      });

      logoSvg.style.visibility = 'visible';
      $$('.two26-logo-svg', loader).forEach((el) => ((el as HTMLElement).style.visibility = 'visible'));

      logoTimeline = gsap.timeline({ delay: 0.25 }).timeScale(1.25);

      logoTimeline
        .to(pathRibbon, { strokeWidth: 19, duration: 1, ease: 'power2.in' }, 0)
        .to(pathRibbon, { drawSVG: '0% 7%', duration: 0.7, ease: 'power2.in' }, 0)
        .to(pathRibbon, { drawSVG: '40% 47%', duration: 1.2, ease: 'none' }, 0.7);

      logoTimeline.to(pathW, { drawSVG: '100%', duration: 1.1, ease: 'power2.out' }, '-=0.4');

      logoTimeline.to(
        pathRibbon,
        { drawSVG: '100% 100%', duration: 1.1, ease: 'power2.inOut' },
        '-=0.5',
      );
      logoTimeline.to(pathRibbon, { strokeWidth: 0, duration: 0.5, ease: 'power2.in' }, '-=0.55');

      const allContentPaths = [pathW, letterT, letterO, letter2, letter6];
      let minY = Infinity;
      let maxY = -Infinity;
      allContentPaths.forEach((p) => {
        const b = p.getBBox();
        if (b.y < minY) minY = b.y;
        if (b.y + b.height > maxY) maxY = b.y + b.height;
      });
      const viewBoxHeight = 1004;
      const contentCenterY = (minY + maxY) / 2;
      const viewBoxCenterY = viewBoxHeight / 2;
      const offsetSVGUnits = contentCenterY - viewBoxCenterY;
      const svgRect = logoSvg.getBoundingClientRect();
      const scaleRatio = svgRect.height > 0 ? svgRect.height / viewBoxHeight : 1;
      const offsetPx = offsetSVGUnits * scaleRatio;

      logoTimeline.to(logoSvg, { y: -offsetPx, duration: 0.8, ease: 'power2.inOut' }, '+=0.1');

      logoTimeline.to(
        letters,
        { scale: 1, rotation: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(3)' },
        '-=0.2',
      );
      logoTimeline.to(
        letters,
        { strokeWidth: 0, duration: 0.6, stagger: 0.1, ease: 'power1.in' },
        '<',
      );
    }
  }

  let isWindowLoaded = document.readyState === 'complete';
  let isLogoDone = false;
  let exitTriggered = false;

  if (!isWindowLoaded) {
    window.addEventListener('load', () => {
      isWindowLoaded = true;
      checkAndTriggerExit();
    });
  }

  if (logoTimeline) {
    logoTimeline.eventCallback('onComplete', () => {
      isLogoDone = true;
      checkAndTriggerExit();
    });
  } else {
    setTimeout(() => {
      isLogoDone = true;
      checkAndTriggerExit();
    }, 2000);
  }

  setTimeout(() => {
    if (!exitTriggered) {
      isWindowLoaded = true;
      isLogoDone = true;
      checkAndTriggerExit();
    }
  }, 6000);

  function checkAndTriggerExit() {
    if (isLogoDone && isWindowLoaded && !exitTriggered) {
      exitTriggered = true;
      runLoaderExitSequence();
    }
  }

  function runLoaderExitSequence() {
    const exitTl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = originalOverflow;
        loader!.style.display = 'none';
        loader!.style.pointerEvents = 'none';
        ScrollTrigger.refresh();
        notifyLoaderComplete();
      },
    });

    exitTl.to({}, { duration: 0.2 });

    const SWEEP_DURATION = 0.65;

    if (pathPinkBg) {
      exitTl.to(
        pathPinkBg,
        {
          drawSVG: '50% 100%',
          strokeWidth: BG_STROKE_WIDTH_END,
          y: 1800,
          x: 900,
          duration: SWEEP_DURATION,
          ease: 'power2.inOut',
        },
        'pinkStart',
      );
    }

    if (logoContainer || logoSvg) {
      exitTl.to(
        logoContainer || logoSvg,
        { opacity: 0, duration: 0.15, ease: 'power1.out' },
        'pinkStart+=' + SWEEP_DURATION * 0.2,
      );
    }

    if (pathOrangeBg) {
      exitTl.to(
        pathOrangeBg,
        {
          drawSVG: '50% 100%',
          strokeWidth: BG_STROKE_WIDTH_END,
          y: 1800,
          x: -900,
          duration: SWEEP_DURATION,
          ease: 'power2.inOut',
        },
        'pinkStart+=' + SWEEP_DURATION * 0.25,
      );
    }
  }
}

/* =====================================================================
   NAVBAR LINK STROKE  (script_02)
===================================================================== */
function initNavbarBtns() {
  $$('.navbar-link-btn').forEach((btn) => {
    $$('svg', btn).forEach((svg) => {
      const el = svg as unknown as SVGElement;
      el.style.overflow = 'visible';
      el.style.width = '100%';
      el.style.height = '100%';
    });
    const paths = $$('.stroke-fill path, .stroke-fill-code path, svg path', btn);
    if (!paths.length) return;
    const strokeFill = $('.stroke-fill', btn);
    if (strokeFill) strokeFill.style.pointerEvents = 'none';

    paths.forEach((path: any) => {
      path.style.strokeLinecap = 'round';
      path.style.strokeLinejoin = 'round';
      const targetStrokeWidth = parseFloat(path.getAttribute('stroke-width')) || 36;
      gsap.set(path, { drawSVG: '0%', strokeWidth: 0 });
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power1.inOut' } });
      tl.to(path, { drawSVG: '100%', strokeWidth: targetStrokeWidth, duration: 0.5 });
      btn.addEventListener('mouseenter', () => tl.timeScale(1).play());
      btn.addEventListener('mouseleave', () => tl.timeScale(1.4).reverse());
    });
  });
}

/* =====================================================================
   MAGNETIC CTA BUTTONS  (script_04)
===================================================================== */
function initCTAButtons(selector = '.cta-btn') {
  $$(selector).forEach((btn) => {
    const text = $('.cta-text', btn);
    const arrow = $('.cta-btn-arrow, .svg-arrow-cta', btn);
    const fillHover = $('.cta-btn-fill-hover', btn);
    let arrowLoop: any = null;

    btn.addEventListener('mouseenter', () => {
      if (fillHover) {
        gsap.to(fillHover, { scale: 10, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
      }
      if (arrow) {
        gsap.set(arrow, { transformOrigin: 'center center' });
        if (arrowLoop) arrowLoop.kill();
        arrowLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
        arrowLoop
          .to(arrow, { rotation: -25, duration: 0.22, ease: 'power2.out' })
          .to(arrow, { rotation: 0, duration: 0.4, ease: 'back.out(2.5)' });
      }
    });

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const currentX = (gsap.getProperty(btn, 'x') as number) || 0;
      const currentY = (gsap.getProperty(btn, 'y') as number) || 0;
      const originCenterX = rect.left - currentX + rect.width / 2;
      const originCenterY = rect.top - currentY + rect.height / 2;
      const deltaX = e.clientX - originCenterX;
      const deltaY = e.clientY - originCenterY;

      gsap.to(btn, {
        x: deltaX * 0.35,
        y: deltaY * 0.35,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      const innerElements = [text, arrow].filter(Boolean);
      if (innerElements.length) {
        gsap.to(innerElements, {
          x: deltaX * 0.15,
          y: deltaY * 0.15,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });

    btn.addEventListener('mouseleave', () => {
      if (arrowLoop) {
        arrowLoop.kill();
        arrowLoop = null;
      }
      if (arrow) {
        gsap.to(arrow, { rotation: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      }
      gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1.1, 0.4)', overwrite: 'auto' });
      const innerElements = [text, arrow].filter(Boolean);
      if (innerElements.length) {
        gsap.to(innerElements, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto',
        });
      }
      if (fillHover) {
        gsap.to(fillHover, { scale: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
      }
    });
  });
}

/* =====================================================================
   MAGNETIC DUAL HEADING  (script_00)
===================================================================== */
function initMagneticHeading() {
  const headingWrappers = $$('.section-heading-wrapper');
  if (!headingWrappers.length) return;

  headingWrappers.forEach((headingWrapper) => {
    const headings = $$('.section-heading', headingWrapper);
    if (headings.length < 2) return;
    const primaryHeading = headings[0];
    const orangeHeading =
      headingWrapper.querySelector('.section-heading.orange, .section-heading.is-orange') ||
      headings[1];
    if (!orangeHeading || orangeHeading === primaryHeading) return;

    (headingWrapper as HTMLElement).style.position = 'relative';
    (primaryHeading as HTMLElement).style.position = 'relative';
    (primaryHeading as HTMLElement).style.zIndex = '2';
    (primaryHeading as HTMLElement).style.pointerEvents = 'none';
    const oh = orangeHeading as HTMLElement;
    oh.style.position = 'absolute';
    oh.style.top = '0';
    oh.style.left = '0';
    oh.style.width = '100%';
    oh.style.height = '100%';
    oh.style.zIndex = '1';
    oh.style.pointerEvents = 'none';
    oh.style.margin = '0';
    oh.style.willChange = 'transform';

    const hoverZone =
      headingWrapper.closest('.section-projects-header') ||
      headingWrapper.parentElement ||
      headingWrapper;
    const MAX_OFFSET = 4;

    const handlePointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      const rect = headingWrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = pe.clientX - centerX;
      const dy = pe.clientY - centerY;
      const distance = Math.hypot(dx, dy);
      const maxRadius = Math.max(rect.width, rect.height) / 2 || 100;
      const intensity = Math.min(1, Math.max(0.25, distance / maxRadius));
      const angle = Math.atan2(dy, dx);
      gsap.to(orangeHeading, {
        x: Math.cos(angle) * (intensity * MAX_OFFSET),
        y: Math.sin(angle) * (intensity * MAX_OFFSET),
        duration: 0.2,
        ease: 'power1.out',
        overwrite: 'auto',
      });
    };
    const handlePointerLeave = () => {
      gsap.to(orangeHeading, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto',
      });
    };

    hoverZone.addEventListener('pointermove', handlePointerMove, { passive: true });
    hoverZone.addEventListener('pointerleave', handlePointerLeave);
  });
}

/* =====================================================================
   HERO  (script_10)
===================================================================== */
function initHeroAnimation() {
  const heroSection = $('.section-hero');
  if (!heroSection) return;

  const headings = $$('.hero-text h1, .hero-text .heading, h1', heroSection);
  const pills = $$('.hero-pill', heroSection);
  const allSvgPaths = $$(
    '.hero-path-svg-left svg path, .hero-path-svg-right svg path',
    heroSection,
  ) as any[];

  let linesList: any[] = [];

  headings.forEach((heading) => {
    let lines: any[] = [];
    const split = new SplitText(heading, { type: 'lines', linesClass: 'hero-line' });
    split.lines.forEach((line: any) => {
      const mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.style.display = 'block';
      mask.style.overflow = 'hidden';
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });
    lines = split.lines as any[];
    gsap.set(heading, { opacity: 1 });
    gsap.set(lines, { y: '115%', opacity: 0, display: 'block' });
    linesList = linesList.concat(lines);
  });

  if (pills.length) {
    gsap.set(pills, {
      opacity: 0,
      scale: 0.4,
      y: 20,
      transformOrigin: 'center center',
      willChange: 'transform, opacity',
      backfaceVisibility: 'hidden',
    });
  }

  const pathData: { path: any; originalStrokeWidth: number }[] = [];
  allSvgPaths.forEach((path) => {
    path.style.strokeLinecap = 'round';
    path.style.strokeLinejoin = 'round';
    const originalStrokeWidth =
      parseFloat(path.getAttribute('stroke-width') || window.getComputedStyle(path).strokeWidth) || 12;
    pathData.push({ path, originalStrokeWidth });
    gsap.set(path, { drawSVG: '0%', strokeWidth: 0 });
  });

  const heroTl = gsap
    .timeline({ paused: true, defaults: { ease: 'power2.out' } })
    .timeScale(0.75);

  if (linesList.length) {
    heroTl.to(
      linesList,
      { y: '0%', opacity: 1, duration: 0.85, stagger: 0.12, ease: 'back.out(1.4)' },
      0,
    );
  }

  const totalLinesTime = linesList.length ? linesList.length * 0.12 + 0.5 : 1.2;

  pills.forEach((pill, i) => {
    const pillStart = 0.2 + (i / Math.max(1, pills.length)) * totalLinesTime * 0.7;
    const pillTextEl = pill.querySelector('.hero-pill-text');
    if (pillTextEl && !pillTextEl.closest('.hero-pill-text-mask')) {
      const mask = document.createElement('span');
      mask.className = 'hero-pill-text-mask';
      mask.style.overflow = 'hidden';
      mask.style.display = 'block';
      pillTextEl.parentNode!.insertBefore(mask, pillTextEl);
      mask.appendChild(pillTextEl);
      gsap.set(pillTextEl, { y: '105%', opacity: 0 });
    }
    heroTl.to(
      pill,
      { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(2.5)' },
      pillStart,
    );
    if (pillTextEl) {
      heroTl.to(
        pillTextEl,
        { y: '0%', opacity: 1, duration: 0.5, ease: 'back.out(1.6)' },
        pillStart + 0.15,
      );
    }
  });

  pathData.forEach((item, pIdx) => {
    const startTime = totalLinesTime * 0.4 + pIdx * 0.15;
    heroTl
      .to(item.path, { drawSVG: '100%', duration: 0.9, ease: 'power2.out' }, startTime)
      .to(
        item.path,
        { strokeWidth: item.originalStrokeWidth, duration: 0.9, ease: 'power2.out' },
        startTime,
      );
  });

  let heroPlayed = false;
  function playHero() {
    if (heroPlayed) return;
    heroPlayed = true;
    heroTl.play();
  }

  if ((window as any).__two26LoaderDone) {
    playHero();
  } else {
    document.addEventListener('two26:loaderComplete', playHero, { once: true });
    if ((window as any).__two26LoaderDone) playHero();
    setTimeout(playHero, 8000);
  }
}

/* =====================================================================
   HERO MARQUEE  (script_11)
===================================================================== */
function initHeroMarquee() {
  const bgPath: any = document.querySelector('.hero-marquee-bg');
  const maskPath: any = document.querySelector('.hero-marquee-mask-path');
  const textPath: any = document.querySelector('.hero-marquee-tp');
  const textGroup: any = document.querySelector('.hero-marquee-text-group');
  const unit: any = document.querySelector('.marquee-unit');
  const container = $('.hero-marquee') || (bgPath ? bgPath.closest('svg') : null);
  if (!bgPath || !maskPath || !textPath) return;

  gsap.set([bgPath, maskPath], { drawSVG: '100% 100%' });

  const startInfiniteMarquee = () => {
    const unitLength = unit ? unit.getComputedTextLength() : 1600;
    const speedDuration = unitLength / 75;
    gsap.to(textPath, {
      attr: { startOffset: -unitLength },
      duration: speedDuration,
      ease: 'none',
      repeat: -1,
    });
  };
  startInfiniteMarquee();

  const scrollerEl = $('.page') || window;

  gsap.to([bgPath, maskPath], {
    drawSVG: '0% 100%',
    delay: window.innerWidth < 991 ? 0.3 : 0,
    duration: 1.3,
    ease: 'power2.out',
    scrollTrigger: { trigger: container, scroller: scrollerEl as any, start: 'top 85%', once: true },
    onComplete: () => {
      if (textGroup) textGroup.removeAttribute('mask');
    },
  });
}

/* =====================================================================
   ABOUT PINNED  (script_12)
===================================================================== */
function initAboutPinned() {
  const sections = $$('.section-about');
  if (!sections.length) return;
  const scrollerEl = $('.page') || window;

  const getPinDistance = () => {
    const width = window.innerWidth;
    if (width < 480) return 1150;
    if (width < 992) return 1550;
    return 2200;
  };

  sections.forEach((section) => {
    const aboutPara = $('.about-para', section);
    const pills = $$('.about-pill', section);
    if (!aboutPara) return;

    gsap.set(section, { willChange: 'transform', backfaceVisibility: 'hidden', force3D: true });

    const split = new SplitText(aboutPara, { type: 'chars, words', charsClass: 'about-char' });
    const chars = split.chars as any[];
    if (!chars.length) return;

    gsap.set(chars, {
      color: 'rgba(238, 238, 238, 0.45)',
      scale: 1,
      rotation: 0,
      display: 'inline-block',
      transformOrigin: 'center center',
      textShadow: '0px 0px 0px rgba(241,239,172,0)',
      willChange: 'transform, color',
      backfaceVisibility: 'hidden',
    });

    if (pills.length) {
      gsap.set(pills, {
        opacity: 0,
        scale: 0.6,
        y: 24,
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
        backfaceVisibility: 'hidden',
      });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        scroller: scrollerEl as any,
        start: 'top top',
        end: () => `+=${getPinDistance()}`,
        pin: section,
        pinSpacing: true,
        scrub: window.innerWidth < 992 ? 0.6 : 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        preventOverlaps: true,
      },
    });

    const totalChars = chars.length;
    const letterAnimSpan = 85;

    chars.forEach((char, i) => {
      const startTime = (i / totalChars) * letterAnimSpan;
      tl.to(
        char,
        {
          color: '#F1EFAC',
          scale: 1.12,
          rotation: () => gsap.utils.random(-4, 4),
          textShadow:
            '0.6px 0.6px 0 #F1EFAC, -0.6px -0.6px 0 #F1EFAC, 0.6px -0.6px 0 #F1EFAC, -0.6px 0.6px 0 #F1EFAC',
          duration: 3.5,
          ease: 'power1.out',
        },
        startTime,
      );
      tl.to(
        char,
        {
          color: '#EEEEEE',
          scale: 1,
          rotation: 0,
          textShadow: '0px 0px 0px rgba(0,0,0,0)',
          duration: 3.5,
          ease: 'power1.inOut',
        },
        startTime + 3.5,
      );
    });

    if (pills[0])
      tl.to(pills[0], { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' }, 35);
    if (pills[1])
      tl.to(pills[1], { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' }, 72);
    if (pills[2])
      tl.to(pills[2], { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' }, 96);
  });
}

/* =====================================================================
   SHOWCASE MARQUEE  (script_13)
===================================================================== */
function initShowcaseMarquee() {
  const allWrappers = $$('.section-slider-wrapper');
  if (!allWrappers.length) return;
  const scrollerEl = $('.page') || window;

  allWrappers.forEach((wrapper) => {
    if (wrapper.dataset.marqueeInitialized === 'true') return;
    wrapper.dataset.marqueeInitialized = 'true';

    const track = $('.showcase-slider', wrapper);
    if (!track) return;
    const initialSlides = $$('.showcase-slide', track);
    if (!initialSlides.length) return;

    wrapper.style.overflow = 'hidden';
    wrapper.style.position = 'relative';
    wrapper.style.width = '100%';

    track.style.display = 'flex';
    track.style.flexDirection = 'row';
    track.style.willChange = 'transform';
    track.style.width = 'max-content';

    const speedMultiplier = 1;
    const BASE_SPEED = 1.5 * speedMultiplier;

    const numInitial = initialSlides.length;
    const setsNeeded = Math.max(
      3,
      Math.ceil((window.innerWidth * 3.5) / ((initialSlides[0] as HTMLElement).offsetWidth * numInitial || 1000)),
    );

    for (let s = 1; s < setsNeeded; s++) {
      initialSlides.forEach((slide) => {
        const clone = slide.cloneNode(true) as HTMLElement;
        clone.classList.add('is-marquee-clone');
        clone.style.flexShrink = '0';
        clone.style.willChange = 'transform';
        clone.style.transformOrigin = 'center center';
        const vids = clone.querySelectorAll('video');
        vids.forEach((v) => {
          (v as HTMLVideoElement).muted = true;
          (v as HTMLVideoElement).play().catch(() => {});
        });
        track.appendChild(clone);
      });
    }

    const allSlides = $$('.showcase-slide', track) as HTMLElement[];
    let setWidth = 0;

    function measureSetWidth() {
      if (allSlides.length > numInitial) {
        const firstSlide = allSlides[0];
        const firstClone = allSlides[numInitial];
        if (firstSlide && firstClone) {
          const exactDistance = firstClone.offsetLeft - firstSlide.offsetLeft;
          if (exactDistance > 0) {
            setWidth = exactDistance;
            return;
          }
        }
      }
      const trackStyle = window.getComputedStyle(track!);
      const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
      let total = 0;
      initialSlides.forEach((slide) => {
        const style = window.getComputedStyle(slide);
        const margin = parseFloat(style.marginLeft || '0') + parseFloat(style.marginRight || '0');
        total += (slide.offsetWidth || slide.getBoundingClientRect().width) + margin + gap;
      });
      if (total > 0) setWidth = total;
    }

    measureSetWidth();
    $$('img', track).forEach((img) => {
      if (!(img as HTMLImageElement).complete)
        img.addEventListener('load', measureSetWidth, { once: true });
    });
    window.addEventListener('load', measureSetWidth);
    window.addEventListener('resize', measureSetWidth);

    let currentX = 0;
    let targetDirection = -1;
    let currentDirection = -1;
    let scrollVelocityBoost = 0;

    ScrollTrigger.create({
      trigger: document.body,
      scroller: scrollerEl as any,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self: any) => {
        const dir = self.direction === 1 ? -1 : 1;
        targetDirection = dir;
        const vel = Math.abs(self.getVelocity() || 0);
        scrollVelocityBoost = Math.min(vel / 220, 10 * speedMultiplier) * dir;
      },
    });

    function tick() {
      currentDirection += (targetDirection - currentDirection) * 0.06;
      scrollVelocityBoost *= 0.92;
      const delta = BASE_SPEED * currentDirection + scrollVelocityBoost;
      currentX += delta;
      if (setWidth > 0) {
        while (currentX <= -setWidth) currentX += setWidth;
        while (currentX > 0) currentX -= setWidth;
      }
      gsap.set(track!, { x: currentX, force3D: true });

      const wrapperRect = wrapper!.getBoundingClientRect();
      const wrapperCenter = wrapperRect.left + wrapperRect.width / 2;
      const halfWidth = wrapperRect.width * 0.45 || 400;

      allSlides.forEach((slide) => {
        const slideRect = slide.getBoundingClientRect();
        const slideCenter = slideRect.left + slideRect.width / 2;
        const distFromCenter = Math.abs(slideCenter - wrapperCenter);
        const normDist = Math.min(1, distFromCenter / halfWidth);
        const targetScale = 0.95 + (1 - 0.95) * normDist;
        gsap.set(slide, { scale: targetScale, transformOrigin: 'center center' });
      });
    }

    gsap.ticker.add(tick);
  });
}

/* =====================================================================
   PROJECTS SECTION  (script_14)
===================================================================== */
function initProjectsSection() {
  const section = $('.section-projects');
  if (!section) return;
  const scrollerEl = $('.page') || window;

  const projectCards = $$('.project-card', section);

  projectCards.forEach((card, index) => {
    let maskWrapper = card.parentElement as HTMLElement;
    if (!maskWrapper.classList.contains('project-card-clip-mask')) {
      maskWrapper = document.createElement('div');
      maskWrapper.className = 'project-card-clip-mask';
      card.parentNode!.insertBefore(maskWrapper, card);
      maskWrapper.appendChild(card);
    }

    gsap.set(maskWrapper, {
      clipPath: 'inset(42.5% 42.5% 42.5% 42.5%)',
      webkitClipPath: 'inset(42.5% 42.5% 42.5% 42.5%)',
      borderRadius: '36px',
      overflow: 'hidden',
      willChange: 'clip-path, border-radius',
    });

    const horizontalTilt = index % 2 === 0 ? -16 : 16;
    const zTilt = index % 2 === 0 ? -4 : 4;
    gsap.set(card, {
      scale: 1.45,
      rotationX: 25,
      rotationY: horizontalTilt,
      rotation: zTilt,
      transformPerspective: 800,
      transformOrigin: 'center center',
      willChange: 'transform',
    });

    const cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: maskWrapper,
        scroller: scrollerEl as any,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        invalidateOnRefresh: true,
      },
    });

    cardTl.to(
      maskWrapper,
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        webkitClipPath: 'inset(0% 0% 0% 0%)',
        borderRadius: '0px',
        duration: 1.25,
        ease: 'power3.out',
      },
      0,
    );
    cardTl.to(
      card,
      {
        scale: 1,
        rotationX: 0,
        rotationY: 0,
        rotation: 0,
        duration: 1.25,
        ease: 'power3.out',
      },
      0,
    );
  });

  const projectsEnd = $('.projects-end', section);
  if (!projectsEnd) return;
  const endPara = $('.projects-end-para', projectsEnd);
  const pills = $$(
    '.projects-pill-first, .projects-pill-second, .projects-pill-third, .projects-pill-fourth',
    projectsEnd,
  );
  const projectBtn = $('.project-btn', projectsEnd);
  if (!endPara) return;

  const split = new SplitText(endPara, { type: 'lines', linesClass: 'project-line' });
  split.lines.forEach((line: any) => {
    const mask = document.createElement('span');
    mask.className = 'project-line-mask';
    line.parentNode.insertBefore(mask, line);
    mask.appendChild(line);
  });
  const linesList = split.lines as any[];

  gsap.set(endPara, { opacity: 1 });
  gsap.set(linesList, { y: '115%', opacity: 0 });

  pills.forEach((pill) => {
    gsap.set(pill, { opacity: 0, scale: 0.4, y: 20, transformOrigin: 'center center' });
    const pillInner = pill.querySelector('.hero-pill-text');
    if (pillInner) gsap.set(pillInner, { opacity: 0, y: 15, display: 'inline-block' });
  });

  if (projectBtn) {
    gsap.set(projectBtn, { opacity: 0, scale: 0.4, y: 20, transformOrigin: 'center center' });
    const btnText = projectBtn.querySelector('.cta-text');
    if (btnText) gsap.set(btnText, { opacity: 0, y: 15, display: 'inline-block' });
  }

  const masterTl = gsap.timeline({
    paused: true,
    scrollTrigger: {
      trigger: projectsEnd,
      scroller: scrollerEl as any,
      start: 'top 80%',
      toggleActions: 'play none none none',
      invalidateOnRefresh: true,
      onEnter: () => masterTl.play(),
    },
  });
  masterTl.timeScale(0.75);

  masterTl.to(
    linesList,
    { y: '0%', opacity: 1, duration: 0.85, stagger: 0.12, ease: 'back.out(1.4)' },
    0,
  );

  const totalLinesTime = linesList.length * 0.12 + 0.5;

  pills.forEach((pill, i) => {
    const pillStart = 0.2 + (i / Math.max(1, pills.length)) * totalLinesTime * 0.7;
    const pillInner = pill.querySelector('.hero-pill-text');
    masterTl.to(
      pill,
      { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(2.5)' },
      pillStart,
    );
    if (pillInner)
      masterTl.to(
        pillInner,
        { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' },
        pillStart + 0.15,
      );
  });

  if (projectBtn) {
    const btnStart = totalLinesTime + 0.15;
    const btnText = projectBtn.querySelector('.cta-text');
    masterTl.to(
      projectBtn,
      { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(2.5)' },
      btnStart,
    );
    if (btnText)
      masterTl.to(btnText, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' }, btnStart + 0.15);
  }
}

/* =====================================================================
   PROJECT CARD BRUSH HOVER  (script_15)
===================================================================== */
function initProjectCardHover() {
  const cards = $$('.project-card');
  if (!cards.length) return;

  const MASK_PATH_D =
    'M25.007 729.507C25.007 729.507 136.507 1065.7 290.007 969.007C506.711 832.495 -164.765 175.16 89.5069 44.5066C315.057 -71.3883 462.507 559.507 615.507 515.007C768.507 470.507 615.507 25.0068 615.507 25.0068';
  const TARGET_STROKE_WIDTH = 1200;

  cards.forEach((card, index) => {
    const imgWrapper = $('.project-card-img-wrapper', card);
    if (!imgWrapper) return;

    imgWrapper.style.position = 'relative';
    imgWrapper.style.overflow = 'hidden';

    const baseImg = $('.project-img', imgWrapper);
    const hoverImg = $('.project-img-hover', imgWrapper) as HTMLImageElement | null;
    const svgContainer = $('.project-img-svg', imgWrapper);

    if (baseImg) {
      baseImg.style.display = 'block';
      baseImg.style.width = '100%';
      baseImg.style.height = '100%';
      baseImg.style.objectFit = 'cover';
      baseImg.style.objectPosition = 'center';
    }

    let foregroundStrokePath: any = null;
    if (svgContainer) {
      svgContainer.style.position = 'absolute';
      svgContainer.style.top = '0';
      svgContainer.style.left = '0';
      svgContainer.style.width = '100%';
      svgContainer.style.height = '100%';
      svgContainer.style.pointerEvents = 'none';
      svgContainer.style.zIndex = '2';

      const innerSvg = svgContainer.querySelector('svg') as SVGElement | null;
      if (innerSvg) {
        innerSvg.style.width = '100%';
        innerSvg.style.height = '100%';
        innerSvg.style.display = 'block';
        innerSvg.style.overflow = 'visible';
        if (!innerSvg.getAttribute('viewBox')) innerSvg.setAttribute('viewBox', '0 0 709 1012');
        innerSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      }
      foregroundStrokePath = svgContainer.querySelector('path');
      if (foregroundStrokePath) {
        foregroundStrokePath.style.strokeLinecap = 'round';
        foregroundStrokePath.style.strokeLinejoin = 'round';
        foregroundStrokePath.style.willChange = 'stroke-dashoffset, stroke-width';
      }
    }

    let maskStrokePath: any = null;
    if (hoverImg) {
      const imgSrc = hoverImg.currentSrc || hoverImg.getAttribute('src') || '';
      hoverImg.style.display = 'none';
      const maskId = `project-mask-${index}`;

      const maskSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      maskSvg.setAttribute('class', 'project-card-mask-overlay');
      maskSvg.setAttribute('viewBox', '0 0 709 1012');
      maskSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      maskSvg.style.position = 'absolute';
      maskSvg.style.top = '0';
      maskSvg.style.left = '0';
      maskSvg.style.width = '100%';
      maskSvg.style.height = '100%';
      maskSvg.style.pointerEvents = 'none';
      maskSvg.style.zIndex = '3';
      maskSvg.style.overflow = 'visible';

      maskSvg.innerHTML = `
        <defs>
          <mask id="${maskId}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1109" height="1412">
            <path class="mask-brush-path" d="${MASK_PATH_D}" stroke="#FFFFFF" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          </mask>
        </defs>
        <image href="${imgSrc}" xlink:href="${imgSrc}" x="0" y="0" width="709" height="1012" preserveAspectRatio="xMidYMid slice" mask="url(#${maskId})" />
      `;
      imgWrapper.appendChild(maskSvg);

      const svgImg = maskSvg.querySelector('image');
      if (!hoverImg.complete) {
        hoverImg.addEventListener('load', () => {
          const freshSrc = hoverImg.currentSrc || hoverImg.getAttribute('src') || hoverImg.src;
          if (freshSrc && svgImg) {
            svgImg.setAttribute('href', freshSrc);
            svgImg.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', freshSrc);
          }
        });
      }
      maskStrokePath = maskSvg.querySelector('.mask-brush-path');
      if (maskStrokePath) maskStrokePath.style.willChange = 'stroke-dashoffset, stroke-width';
    }

    const arrow = $('.projects-arrow', card);
    const arrowTarget: any = arrow ? arrow.querySelector('svg') || arrow : null;
    if (arrowTarget) {
      gsap.set(arrowTarget, {
        transformOrigin: 'center center',
        rotation: 0,
        scale: 1,
        willChange: 'transform',
      });
    }

    if (foregroundStrokePath) gsap.set(foregroundStrokePath, { drawSVG: '100% 100%', strokeWidth: 0 });
    if (maskStrokePath) gsap.set(maskStrokePath, { drawSVG: '100% 100%', strokeWidth: 0 });

    const hoverTl = gsap.timeline({ paused: true, defaults: { ease: 'power1.inOut' } });

    if (foregroundStrokePath) {
      hoverTl.to(
        foregroundStrokePath,
        { drawSVG: '0% 100%', strokeWidth: TARGET_STROKE_WIDTH, duration: 0.95 },
        0,
      );
    }
    if (maskStrokePath) {
      hoverTl.to(
        maskStrokePath,
        { drawSVG: '0% 100%', strokeWidth: TARGET_STROKE_WIDTH, duration: 1.05 },
        0.35,
      );
    }
    if (arrowTarget) {
      hoverTl
        .to(arrowTarget, { rotation: -45, duration: 0.28, ease: 'power2.out' }, 0)
        .to(
          arrowTarget,
          { rotation: 0, duration: 0.65, ease: 'elastic.out(1.15, 0.35)' },
          0.28,
        );
    }

    card.addEventListener('mouseenter', () => hoverTl.timeScale(1).play());
    card.addEventListener('mouseleave', () => hoverTl.timeScale(1.3).reverse());
  });
}

/* =====================================================================
   SERVICES PATH  (script_17)
===================================================================== */
function initServicesPathAnimation() {
  const section =
    $('.section-services-body') || $('.services-layers')?.closest('section') || null;
  if (!section) return;

  const layers = $$('.service-layer', section);

  const desktopDarkPath: any = section.querySelector('.services-path-svg-dark path');
  const mobileDarkPath: any = section.querySelector('.service-path-mobile-dark path');
  const allDarkPaths = [desktopDarkPath, mobileDarkPath].filter(Boolean);
  const scrollerEl = $('.page') || window;

  allDarkPaths.forEach((path) => {
    path.style.strokeLinecap = 'round';
    path.style.strokeLinejoin = 'round';
    gsap.set(path, { drawSVG: '0%' });
  });

  layers.forEach((layer) => {
    const block = $('.service-block', layer) || layer;
    const centerSvg = $('.service-svg', block) as HTMLElement | null;
    const paraWrapper = $('.service-block-para-wrapper', block) as HTMLElement | null;

    if (centerSvg) {
      const naturalWidth =
        centerSvg.getBoundingClientRect().width ||
        parseFloat(getComputedStyle(centerSvg).width) ||
        parseFloat(getComputedStyle(centerSvg).fontSize) * 2.5 ||
        40;
      centerSvg.dataset.targetWidth = String(naturalWidth);
      centerSvg.style.transformOrigin = 'center center';
      centerSvg.style.willChange = 'transform, width, opacity';
      centerSvg.style.flexShrink = '0';

      const innerMedia = centerSvg.querySelectorAll('img, svg, .service-img');
      innerMedia.forEach((media) => {
        const m = media as HTMLElement;
        m.style.width = '100%';
        m.style.height = '100%';
        m.style.maxWidth = '100%';
        m.style.maxHeight = '100%';
        m.style.objectFit = 'contain';
        m.style.display = 'block';
      });

      gsap.set(centerSvg, { width: 0, scale: 0, opacity: 0, overflow: 'hidden', margin: '0px' });
    }

    if (paraWrapper) {
      paraWrapper.style.transformOrigin = 'center center';
      paraWrapper.style.willChange = 'transform, opacity';
      gsap.set(paraWrapper, { scale: 0, rotation: 0, opacity: 0 });
    }
  });

  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      scroller: scrollerEl as any,
      start: 'top 70%',
      end: 'bottom 70%',
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  });

  allDarkPaths.forEach((path) => {
    masterTl.to(path, { drawSVG: '100%', ease: 'none', duration: 1 }, 0);
  });

  const totalLayers = layers.length;
  layers.forEach((layer, index) => {
    const block = $('.service-block', layer) || layer;
    const centerSvg = $('.service-svg', block) as HTMLElement | null;
    const paraWrapper = $('.service-block-para-wrapper', block) as HTMLElement | null;

    const point = totalLayers > 1 ? index / (totalLayers - 1) : 0;
    const stepDuration = 0.14;
    const startTime = Math.max(0, point - 0.04);

    if (centerSvg) {
      masterTl.to(
        centerSvg,
        {
          width: () => parseFloat(centerSvg.dataset.targetWidth || '0') || 40,
          scale: 1,
          opacity: 1,
          duration: stepDuration,
          ease: 'back.out(3.5)',
        },
        startTime,
      );
    }
    if (paraWrapper) {
      masterTl.to(
        paraWrapper,
        {
          scale: 1,
          rotation: -5,
          opacity: 1,
          duration: stepDuration,
          ease: 'back.out(3.5)',
        },
        startTime + 0.02,
      );
    }
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* =====================================================================
   TESTIMONIAL STACK  (script_18)
===================================================================== */
function initTestimonialsStack() {
  const bodyBg = $('.testimonials-body-bg');
  if (!bodyBg) return;

  const cardElements = (
    $$('.testimonial-item', bodyBg).length ? $$('.testimonial-item', bodyBg) : $$('.testimonial-card', bodyBg)
  ) as HTMLElement[];
  const totalCards = cardElements.length;
  if (totalCards === 0) return;

  cardElements.forEach((card) => {
    const innerCard = card.querySelector('.testimonial-card');
    if (innerCard && innerCard !== card) {
      (innerCard as HTMLElement).style.transform = 'none';
      (innerCard as HTMLElement).style.position = 'relative';
      (innerCard as HTMLElement).style.top = 'auto';
      (innerCard as HTMLElement).style.left = 'auto';
      (innerCard as HTMLElement).style.margin = '0 auto';
    }
  });

  const sidebar = $('.side-bar', bodyBg);
  const navArrow = $('.nav-arrow', bodyBg);

  let currentIndex = 0;
  let isAnimating = false;

  const anglePalette = [-7.5, 6.8, -5.5, 8.2, -8.5, 6.2, -7.0, 7.8];
  const cardRotations = cardElements.map((_, i) => anglePalette[i % anglePalette.length]);

  function applyCardStackPositions() {
    cardElements.forEach((card, i) => {
      const order = (i - currentIndex + totalCards) % totalCards;
      card.style.zIndex = String(totalCards - order);
      card.style.willChange = 'transform';
      card.style.backfaceVisibility = 'hidden';
      gsap.set(card, {
        xPercent: 0,
        yPercent: 0,
        x: 0,
        y: 0,
        rotation: i === currentIndex ? 0 : cardRotations[i],
        opacity: 1,
        scale: 1,
        force3D: true,
        transformOrigin: 'center center',
      });
    });
  }
  applyCardStackPositions();

  let sidebarTicks: HTMLElement[] = [];
  if (sidebar) {
    sidebar.innerHTML = '';
    sidebar.style.display = 'flex';
    sidebar.style.alignItems = 'center';
    sidebar.style.justifyContent = 'center';
    sidebar.style.gap = '1em';
    sidebar.style.pointerEvents = 'none';

    for (let i = 0; i < totalCards; i++) {
      const tick = document.createElement('div');
      tick.className = 'sidebar-tick';
      tick.style.height = '2px';
      tick.style.borderRadius = '2px';
      tick.style.backgroundColor = '#FFFFFF';
      tick.style.transformOrigin = 'right center';
      sidebar.appendChild(tick);
      sidebarTicks.push(tick);
    }
    updateSidebar(currentIndex, false);
  }

  function updateSidebar(activeIdx: number, animate = true) {
    if (!sidebarTicks.length) return;
    sidebarTicks.forEach((tick, idx) => {
      const isActive = idx === activeIdx;
      const targetWidth = isActive ? 34 : 14;
      const targetOpacity = isActive ? 1 : 0.35;
      if (animate) {
        gsap.to(tick, {
          width: targetWidth,
          opacity: targetOpacity,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else {
        gsap.set(tick, { width: targetWidth, opacity: targetOpacity });
      }
    });
  }

  const isTouch = matchMedia('(pointer: coarse)').matches || window.innerWidth < 992;

  if (navArrow) {
    if (isTouch) {
      navArrow.style.display = 'none';
    } else {
      navArrow.style.position = 'absolute';
      navArrow.style.top = '0px';
      navArrow.style.left = '0px';
      navArrow.style.right = 'auto';
      navArrow.style.bottom = 'auto';
      navArrow.style.margin = '0px';
      navArrow.style.pointerEvents = 'none';
      navArrow.style.zIndex = '999';

      gsap.set(navArrow, {
        scale: 0,
        opacity: 0,
        rotation: 0,
        xPercent: -50,
        yPercent: -50,
        transformOrigin: 'center center',
        force3D: true,
      });

      const setArrowX = gsap.quickTo(navArrow, 'x', { duration: 0.15, ease: 'power2.out' });
      const setArrowY = gsap.quickTo(navArrow, 'y', { duration: 0.15, ease: 'power2.out' });

      let currentArrowDir = 0;

      bodyBg.addEventListener('mouseenter', (e) => {
        const rect = bodyBg.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        gsap.set(navArrow, { x: mouseX, y: mouseY });
        const isTopHalf = mouseY < rect.height / 2;
        currentArrowDir = isTopHalf ? 0 : 180;
        gsap.set(navArrow, { rotation: currentArrowDir });
        gsap.to(navArrow, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: 'back.out(2)',
          overwrite: 'auto',
        });
      });

      bodyBg.addEventListener('mousemove', (e) => {
        const rect = bodyBg.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        setArrowX(mouseX);
        setArrowY(mouseY);
        const isTopHalf = mouseY < rect.height / 2;
        const targetRotation = isTopHalf ? 0 : 180;
        if (currentArrowDir !== targetRotation) {
          currentArrowDir = targetRotation;
          gsap.to(navArrow, {
            rotation: targetRotation,
            duration: 0.25,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      });

      bodyBg.addEventListener('mouseleave', () => {
        gsap.to(navArrow, {
          scale: 0,
          opacity: 0,
          duration: 0.2,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      });
    }
  }

  function reorderZIndices() {
    cardElements.forEach((card, i) => {
      const order = (i - currentIndex + totalCards) % totalCards;
      card.style.zIndex = String(totalCards - order);
      if (i !== currentIndex) {
        gsap.to(card, {
          rotation: cardRotations[i],
          xPercent: 0,
          yPercent: 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }

  function goToNextCard() {
    if (isAnimating || totalCards <= 1) return;
    isAnimating = true;
    const outgoingIndex = currentIndex;
    const outgoingCard = cardElements[outgoingIndex];
    const nextIndex = (currentIndex + 1) % totalCards;
    const incomingCard = cardElements[nextIndex];

    gsap.to(incomingCard, {
      rotation: 0,
      xPercent: 0,
      yPercent: 0,
      duration: 0.35,
      ease: 'power2.out',
    });

    const tiltOffset = outgoingIndex % 2 === 0 ? 9 : -9;
    gsap.to(outgoingCard, {
      yPercent: -140,
      rotation: cardRotations[outgoingIndex] + tiltOffset,
      duration: 0.38,
      ease: 'power2.inOut',
      onComplete: () => {
        currentIndex = nextIndex;
        reorderZIndices();
        outgoingCard.style.zIndex = '1';
        gsap.to(outgoingCard, {
          yPercent: 0,
          rotation: cardRotations[outgoingIndex],
          duration: 0.38,
          ease: 'power2.out',
          onComplete: () => {
            reorderZIndices();
            isAnimating = false;
          },
        });
      },
    });

    updateSidebar(nextIndex, true);
  }

  function goToPrevCard() {
    if (isAnimating || totalCards <= 1) return;
    isAnimating = true;
    const prevIndex = (currentIndex - 1 + totalCards) % totalCards;
    const incomingCard = cardElements[prevIndex];
    const currentCard = cardElements[currentIndex];

    gsap.to(currentCard, {
      rotation: cardRotations[currentIndex],
      xPercent: 0,
      yPercent: 0,
      duration: 0.35,
      ease: 'power2.out',
    });

    const tiltOffset = prevIndex % 2 === 0 ? 8 : -8;
    gsap.to(incomingCard, {
      yPercent: 120,
      rotation: cardRotations[prevIndex] + tiltOffset,
      duration: 0.38,
      ease: 'power2.inOut',
      onComplete: () => {
        currentIndex = prevIndex;
        reorderZIndices();
        incomingCard.style.zIndex = String(totalCards + 10);
        gsap.to(incomingCard, {
          yPercent: 0,
          rotation: 0,
          duration: 0.38,
          ease: 'power2.out',
          onComplete: () => {
            reorderZIndices();
            isAnimating = false;
          },
        });
      },
    });

    updateSidebar(prevIndex, true);
  }

  let touchStartY = 0;
  let touchStartX = 0;
  let isSwipeAction = false;

  bodyBg.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        isSwipeAction = false;
      }
    },
    { passive: true },
  );

  bodyBg.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length === 1) {
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndX = e.changedTouches[0].clientX;
        const deltaY = touchEndY - touchStartY;
        const deltaX = touchEndX - touchStartX;
        if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 30) {
          isSwipeAction = true;
          if (deltaY < 0) goToNextCard();
          else goToPrevCard();
        }
      }
    },
    { passive: true },
  );

  bodyBg.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a, button') || isSwipeAction) return;
    const rect = bodyBg.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const isTopHalf = clickY < rect.height / 2;
    if (isTopHalf) goToNextCard();
    else goToPrevCard();
  });
}

/* =====================================================================
   FAQ  (script_19)
===================================================================== */
function initFaqAccordion() {
  const items = $$('.faq-item, .faq-block');
  if (!items.length) return;

  const faqItems = items.filter(
    (item) => item.classList.contains('faq-item') || !item.closest('.faq-item'),
  );

  let activeItem: HTMLElement | null = null;
  const getOpenWidth = () => (window.innerWidth >= 992 ? '50%' : '75%');

  faqItems.forEach((item, index) => {
    const qBlock = $('.question-block', item) as HTMLElement | null;
    const aBlock = $('.faq-block-btm', item) as HTMLElement | null;
    const logo = $('.faq-logo', item) as HTMLElement | null;
    const answerText = $('.faq-answer', item) as HTMLElement | null;

    if (qBlock) {
      qBlock.style.cursor = 'pointer';
      qBlock.style.willChange = 'width, border-width';
    }
    if (aBlock) {
      aBlock.style.transformOrigin = 'right bottom';
      aBlock.style.willChange = 'transform, height, opacity';
    }
    if (logo) {
      logo.style.transformOrigin = 'center center';
      logo.style.willChange = 'transform';
    }
    if (answerText) answerText.style.willChange = 'transform, opacity';

    if (index === 0) {
      activeItem = item;
      item.classList.add('is-open');
      if (qBlock) gsap.set(qBlock, { borderWidth: '1px', width: getOpenWidth() });
      if (aBlock) {
        gsap.set(aBlock, {
          height: 'auto',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
          overflow: 'visible',
          scale: 1,
          opacity: 1,
          transformOrigin: 'right bottom',
        });
      }
      if (logo) gsap.set(logo, { scale: 1 });
      if (answerText) gsap.set(answerText, { opacity: 1, y: 0 });
    } else {
      item.classList.remove('is-open');
      if (qBlock) gsap.set(qBlock, { borderWidth: '0px', width: '100%' });
      if (aBlock) {
        gsap.set(aBlock, {
          height: 0,
          display: 'none',
          overflow: 'hidden',
          scale: 0,
          opacity: 0,
          transformOrigin: 'right bottom',
        });
      }
      if (logo) gsap.set(logo, { scale: 0 });
      if (answerText) gsap.set(answerText, { opacity: 0, y: 20 });
    }
  });

  function openItem(item: HTMLElement) {
    const qBlock = $('.question-block', item) as HTMLElement | null;
    const aBlock = $('.faq-block-btm', item) as HTMLElement | null;
    const logo = $('.faq-logo', item) as HTMLElement | null;
    const answerText = $('.faq-answer', item) as HTMLElement | null;

    item.classList.add('is-open');
    const openTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    if (qBlock) openTl.to(qBlock, { width: getOpenWidth(), borderWidth: '1px', duration: 0.45 }, 0);

    if (aBlock) {
      gsap.set(aBlock, {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        opacity: 1,
      });
      openTl.fromTo(
        aBlock,
        { height: 0, scale: 0 },
        {
          height: 'auto',
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.6)',
          onComplete: () => gsap.set(aBlock, { overflow: 'visible' }),
        },
        0.05,
      );
    }

    if (logo) openTl.to(logo, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.15);
    if (answerText)
      openTl.to(answerText, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.35);
  }

  function closeItem(item: HTMLElement) {
    const qBlock = $('.question-block', item) as HTMLElement | null;
    const aBlock = $('.faq-block-btm', item) as HTMLElement | null;
    const logo = $('.faq-logo', item) as HTMLElement | null;
    const answerText = $('.faq-answer', item) as HTMLElement | null;

    item.classList.remove('is-open');
    const closeTl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    if (answerText)
      closeTl.to(answerText, { opacity: 0, y: 15, duration: 0.22, ease: 'power2.in' }, 0);
    if (logo) closeTl.to(logo, { scale: 0, duration: 0.25, ease: 'power2.in' }, 0.12);
    if (aBlock) {
      gsap.set(aBlock, { overflow: 'hidden' });
      closeTl.to(
        aBlock,
        {
          scale: 0,
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
          onComplete: () => gsap.set(aBlock, { display: 'none' }),
        },
        0.15,
      );
    }
    if (qBlock)
      closeTl.to(qBlock, { width: '100%', borderWidth: '0px', duration: 0.45, ease: 'power2.out' }, 0.18);
  }

  window.addEventListener('resize', () => {
    if (activeItem) {
      const qBlock = $('.question-block', activeItem) as HTMLElement | null;
      if (qBlock) gsap.set(qBlock, { width: getOpenWidth() });
    }
  });

  faqItems.forEach((item) => {
    const trigger = $('.question-block', item) || item;
    trigger.addEventListener('click', () => {
      if (item === activeItem) return;
      if (activeItem) closeItem(activeItem);
      openItem(item);
      activeItem = item;
    });
  });
}

/* =====================================================================
   FOOTER  (script_20)
===================================================================== */
function initFooterAnimation() {
  const footer = $('footer, .footer');
  if (!footer) return;
  const scrollerEl = $('.page') || window;

  const footerBtm = $('.footer-btm', footer);
  const footerHeadings = $$('.footer-heading', footer);

  let allHeadingLines: any[] = [];
  footerHeadings.forEach((heading) => {
    const split = new SplitText(heading, { type: 'lines', linesClass: 'footer-heading-line' });
    split.lines.forEach((line: any) => {
      const mask = document.createElement('span');
      mask.className = 'footer-heading-line-mask';
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });
    const lines = split.lines as any[];
    gsap.set(lines, { y: '115%', opacity: 0 });
    allHeadingLines = allHeadingLines.concat(lines);
  });

  if (allHeadingLines.length) {
    gsap.to(allHeadingLines, {
      y: '0%',
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: footer,
        scroller: scrollerEl as any,
        start: 'top 80%',
        toggleActions: 'play none none none',
        invalidateOnRefresh: true,
      },
    });
  }

  const footerLogo = footerBtm;
  if (footerLogo) {
    gsap.set(footerLogo, {
      scaleY: 0.15,
      transformOrigin: 'bottom center',
      display: 'block',
      willChange: 'transform',
    });

    let hasBounced = false;

    ScrollTrigger.create({
      trigger: footer,
      scroller: scrollerEl as any,
      start: 'top bottom',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self: any) => {
        const vel = Math.abs(self.getVelocity() || 0);
        const velStretch = Math.min(vel / 1500, 0.25);

        if (self.progress >= 0.9) {
          if (!hasBounced) {
            hasBounced = true;
            gsap.killTweensOf(footerLogo);
            gsap.to(footerLogo, {
              scaleY: 1,
              duration: 1.4,
              ease: 'elastic.out(1.2, 0.35)',
              overwrite: 'auto',
            });
          }
        } else {
          hasBounced = false;
          const baseTarget =
            self.direction === 1
              ? 0.15 + self.progress * 1.15 + velStretch
              : 0.15 + self.progress * 0.95;
          const targetScaleY = Math.max(0.15, Math.min(baseTarget, 1.4));
          gsap.to(footerLogo, {
            scaleY: targetScaleY,
            duration: 0.1,
            ease: 'power1.out',
            overwrite: 'auto',
          });
        }
      },
      onLeave: () => {
        if (!hasBounced) {
          hasBounced = true;
          gsap.killTweensOf(footerLogo);
          gsap.to(footerLogo, {
            scaleY: 1,
            duration: 1.4,
            ease: 'elastic.out(1.2, 0.35)',
            overwrite: 'auto',
          });
        }
      },
      onLeaveBack: () => {
        hasBounced = false;
        gsap.killTweensOf(footerLogo);
        gsap.to(footerLogo, { scaleY: 0.15, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      },
    });
  }

  const footerLinks = $$('.footer-link, a.footer-link, [class*="footer-link"], .social-link', footer).filter(
    (link) =>
      !link.classList.contains('footer-link-header') && !link.closest('.footer-link-header'),
  );

  footerLinks.forEach((link) => {
    if (link.querySelector('.footer-link-char')) return;

    Array.from(link.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent && node.textContent.trim().length > 0) {
        const span = document.createElement('span');
        span.className = 'footer-link-text-wrap';
        span.style.display = 'inline-block';
        const raw = node.textContent;
        span.innerHTML = raw
          .split('')
          .map((c) => (c === ' ' ? '&nbsp;' : `<span class="footer-link-char">${c}</span>`))
          .join('');
        node.parentNode!.replaceChild(span, node);
      }
    });

    const chars = $$('.footer-link-char', link) as HTMLElement[];
    if (!chars.length) return;

    gsap.set(chars, {
      display: 'inline-block',
      transformOrigin: 'center center',
      scale: 1,
      rotation: 0,
      textShadow: '0px 0px 0px rgba(0,0,0,0)',
    });

    link.addEventListener('mouseenter', () => {
      chars.forEach((char, idx) => {
        const randomTilt = gsap.utils.random(-7, 7);
        const charDelay = idx * 0.035;
        gsap.to(char, {
          scale: 1.14,
          rotation: randomTilt,
          textShadow:
            '0.4px 0.4px 0 currentColor, -0.4px -0.4px 0 currentColor, 0.4px -0.4px 0 currentColor, -0.4px 0.4px 0 currentColor',
          duration: 0.38,
          delay: charDelay,
          ease: 'back.out(1.8)',
          overwrite: 'auto',
          onComplete: () => {
            gsap.to(char, {
              scale: 1,
              rotation: 0,
              textShadow: '0px 0px 0px rgba(0,0,0,0)',
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });
      });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(chars, {
        scale: 1,
        rotation: 0,
        textShadow: '0px 0px 0px rgba(0,0,0,0)',
        duration: 0.35,
        stagger: 0.018,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  });
}

/* =====================================================================
   CONTACT MODAL  (script_09 — condensed faithful port)
===================================================================== */
function initContactModal() {
  const contactPage = $('.contact-page');
  if (!contactPage) return;

  const closeBtn = $('.close-btn', contactPage);
  const openTriggers = $$('[data-contact-trigger], .cta-btn').filter(
    (btn) => !btn.closest('.contact-page'),
  );

  const contactHeadings = $$('.contact-heading', contactPage);
  const contactParas = $$('.contact-para', contactPage);
  const emailHeadings = $$('.email-heading', contactPage);
  const emailLinks = $$('.email-link', contactPage);
  const contactSocials = $$('.contact-social', contactPage);
  const contactImg = $('.contact-img-wrap', contactPage);
  const transitionPaths = $$('.contact-transition svg path', contactPage) as any[];

  let isOpen = false;
  let openTl: any = null;

  let headingChars: any[] = [];
  contactHeadings.forEach((heading) => {
    const split = new SplitText(heading, { type: 'chars,words', charsClass: 'contact-heading-char' });
    headingChars = headingChars.concat(split.chars as any[]);
  });

  let paraLines: any[] = [];
  contactParas.forEach((para) => {
    const split = new SplitText(para, { type: 'lines', linesClass: 'contact-para-line' });
    split.lines.forEach((line: any) => {
      const mask = document.createElement('span');
      mask.className = 'contact-para-line-mask';
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });
    paraLines = paraLines.concat(split.lines as any[]);
  });

  let emailHeadingWords: any[] = [];
  emailHeadings.forEach((eh) => {
    const split = new SplitText(eh, { type: 'words', wordsClass: 'contact-word' });
    split.words.forEach((word: any) => {
      const mask = document.createElement('span');
      mask.className = 'contact-word-mask';
      mask.style.display = 'inline-block';
      mask.style.overflow = 'hidden';
      word.parentNode.insertBefore(mask, word);
      mask.appendChild(word);
    });
    emailHeadingWords = emailHeadingWords.concat(split.words as any[]);
  });

  gsap.set(headingChars, { opacity: 0, yPercent: 60, scale: 0.8, rotation: () => gsap.utils.random(-8, 8) });
  gsap.set(paraLines, { yPercent: 115, opacity: 0 });
  gsap.set(emailHeadingWords, { yPercent: 110, opacity: 0 });
  gsap.set(emailLinks, { opacity: 0, y: 24 });
  gsap.set(contactSocials, { opacity: 0, scale: 0.6, y: 20 });
  if (contactImg) gsap.set(contactImg, { opacity: 0, scale: 0.85, y: 40, rotation: 6 });
  transitionPaths.forEach((p) => {
    p.style.strokeLinecap = 'round';
    gsap.set(p, { drawSVG: '0% 0%' });
  });

  function open() {
    if (isOpen) return;
    isOpen = true;
    contactPage!.style.display = 'block';
    document.body.style.overflow = 'hidden';
    (window as any).lenis && (window as any).lenis.stop();

    openTl = gsap.timeline();
    openTl
      .to(transitionPaths, { drawSVG: '0% 100%', duration: 1.1, ease: 'power2.inOut' }, 0)
      .to(
        headingChars,
        {
          opacity: 1,
          yPercent: 0,
          scale: 1,
          rotation: 0,
          duration: 0.6,
          stagger: 0.018,
          ease: 'back.out(2)',
        },
        0.35,
      )
      .to(paraLines, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.75)
      .to(emailHeadingWords, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0.55)
      .to(emailLinks, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' }, 0.7)
      .to(contactSocials, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(2.5)' }, 0.85)
      .to(
        contactImg,
        { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.6)' },
        0.6,
      );
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    if (openTl) openTl.kill();
    gsap.to(contactPage, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: () => {
        contactPage!.style.display = 'none';
        gsap.set(contactPage, { opacity: 1 });
        document.body.style.overflow = '';
        (window as any).lenis && (window as any).lenis.start();
      },
    });
  }

  openTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      open();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      close();
    });
  }
}

/* =====================================================================
   MOBILE NAV TOGGLE  (script_05 — condensed)
===================================================================== */
function initMobileNav() {
  const svgEls = $$('.two26-toggle-svg') as any[];
  if (!svgEls.length) return;
  const primarySvg = svgEls[0];
  const orangePath: any = primarySvg.querySelector('.orange-path');
  const crossPath: any = primarySvg.querySelector('.cross-path');
  if (!orangePath || !crossPath) return;

  const orangeTotalLen = orangePath.getTotalLength();
  const crossTotalLen = crossPath.getTotalLength() || 20;
  let horseshoeLen = orangeTotalLen * 0.44;
  for (let len = 0; len < orangeTotalLen; len += 0.2) {
    const pt = orangePath.getPointAtLength(len);
    if (len > 30 && pt.x <= 9.05 && Math.abs(pt.y - 16.02) < 0.3) {
      horseshoeLen = len;
      break;
    }
  }
  const stemLen = 20.0;
  const finalOffset = -(orangeTotalLen - stemLen);

  svgEls.forEach((svg) => {
    const op = svg.querySelector('.orange-path');
    const cp = svg.querySelector('.cross-path');
    if (op) {
      op.style.strokeDasharray = `${horseshoeLen} ${orangeTotalLen}`;
      op.style.strokeDashoffset = '0';
    }
    if (cp) {
      cp.style.strokeDasharray = `${crossTotalLen} ${crossTotalLen}`;
      cp.style.strokeDashoffset = `${crossTotalLen}`;
      gsap.set(cp, { strokeWidth: 0 });
    }
    gsap.set(svg, { rotation: 0, transformOrigin: 'center center' });
  });

  const dashObj = { len: horseshoeLen, offset: 0 };
  const iconTimeline = gsap.timeline({ paused: true });
  iconTimeline
    .to(
      dashObj,
      {
        len: stemLen,
        offset: finalOffset,
        duration: 0.85,
        ease: 'power2.inOut',
        onUpdate: () => {
          svgEls.forEach((svg) => {
            const op = svg.querySelector('.orange-path');
            if (op) {
              op.style.strokeDasharray = `${dashObj.len} ${orangeTotalLen}`;
              op.style.strokeDashoffset = `${dashObj.offset}`;
            }
          });
        },
      },
      0,
    )
    .to(
      svgEls.map((svg) => svg.querySelector('.cross-path')).filter(Boolean),
      { strokeWidth: 4, duration: 0.12, ease: 'back.out(2)' },
      0.1,
    )
    .to(svgEls, { rotation: 45, duration: 0.6, ease: 'power2.inOut' }, 0.15);

  let open = false;
  $$('.ham-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      open = !open;
      if (open) iconTimeline.play();
      else iconTimeline.reverse();
    });
  });
}

/* =====================================================================
   MASTER INIT
===================================================================== */
export function initTwo26() {
  const lenis = initLenis();

  initLoader();
  initNavbarBtns();
  initCTAButtons('.cta-btn');
  initCTAButtons('.project-btn');
  initMagneticHeading();
  initHeroAnimation();
  initHeroMarquee();
  initAboutPinned();
  initShowcaseMarquee();
  initProjectsSection();
  initProjectCardHover();
  initServicesPathAnimation();
  initTestimonialsStack();
  initFaqAccordion();
  initFooterAnimation();
  initContactModal();
  initMobileNav();
  const disposeStudio = initHeroStudio();

  // Fonts & late images can change metrics — refresh once everything settled.
  const refresh = () => {
    if ((window as any).lenis) (window as any).lenis.resize();
    ScrollTrigger.refresh();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  window.addEventListener('load', refresh);

  return () => {
    disposeStudio();
    ScrollTrigger.getAll().forEach((st) => st.kill());
    if (lenis) lenis.destroy();
  };
}

export { hasDrawSVG };
