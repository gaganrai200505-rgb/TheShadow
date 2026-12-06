import { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import {
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  FAQS,
  LOGO_SVG,
  NAV_STROKE_SVG,
  ARROW_CTA_SVG,
  TOGGLE_SVG,
  HERO_PATH_LEFT,
  HERO_PATH_RIGHT,
  HERO_MARQUEE_SVG,
  PROJECT_BRUSH_SVG,
  PROJECT_ARROW_SVG,
  SERVICES_PATH_SVG,
  SERVICES_PATH_MOBILE_SVG,
  BLACKHOLE_START_SVG,
  BLACKHOLE_END_SVG,
  NAV_ARROW_SVG,
  FAQ_LOGO_SVG,
  FOOTER_ARROW_SVG,
  FOOTER_LOGO_SVG,
  LOADER_BG_SVG,
  CLOSE_SVG,
  CONTACT_TRANSITION_SVG,
  LINKEDIN_SVG,
  INSTAGRAM_SVG,
} from './data';
import { initTwo26 } from './lib/animations';
import HeroStudioOverlay from './components/HeroStudioOverlay';
import catSvg from './assets/cat.svg?raw';

function Raw({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function CtaButton({ label, className = 'cta-btn' }: { label: string; className?: string }) {
  return (
    <a href="#" className={`${className} w-inline-block`} data-contact-trigger="true">
      <div className="cta-text">{label}</div>
      <div className="cta-btn-arrow">
        <Raw className="svg-arrow-cta w-embed" html={ARROW_CTA_SVG} />
      </div>
      <div className="cta-btn-fill-hover" />
      <div className="cta-btn-code w-embed w-script" />
    </a>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="navbar-link-btn w-inline-block">
      <div className="navlink-text">{label}</div>
      <div className="stroke-fill">
        <Raw className="stroke-fill-code w-embed" html={NAV_STROKE_SVG} />
      </div>
      <div className="nav-link-btn-svg-draw-code w-embed w-script" />
    </a>
  );
}

function Lottie({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: src,
    });
    return () => anim.destroy();
  }, [src]);
  return <div className="lottie-animation" ref={ref} style={{ width: '100%', height: '100%' }} />;
}

function ShowcaseSlide({
  type,
  src,
  webm,
  poster,
}: {
  type: 'video' | 'image';
  src: string;
  webm?: string;
  poster?: string;
}) {
  return (
    <div className="showcase-slide">
      {type === 'video' ? (
        <div className="showcase-slide-img w-background-video w-background-video-atom">
          <video autoPlay loop muted playsInline poster={poster}>
            <source src={src} type="video/mp4" />
            {webm ? <source src={webm} type="video/webm" /> : null}
          </video>
        </div>
      ) : (
        <img src={src} alt="" className="showcase-slide-img" loading="lazy" />
      )}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const cleanup = initTwo26();
    return () => {
      if (typeof cleanup === 'function') cleanup();
    };
  }, []);

  return (
    <div className="body">
      {/* ---------------- LOADER ---------------- */}
      <div className="loader">
        <Raw className="svg-bg-stroke w-embed" html={LOADER_BG_SVG} />
        <div className="loader-inner">
          <div className="code-embed-9 w-embed w-script">
            <svg
              className="shadow-loader-wordmark"
              viewBox="0 0 460 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', maxWidth: '460px', height: 'auto', overflow: 'visible' }}
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M44 14H118V110H14V44L44 14ZM54 31C51.2 31 49 33.2 49 36V64C49 66.8 51.2 69 54 69H84V79H54C51.2 79 49 81.2 49 84V89C49 91.8 51.2 94 54 94H95C97.8 94 100 91.8 100 89V61C100 58.2 97.8 56 95 56H65V46H95C97.8 46 100 43.8 100 41V36C100 33.2 97.8 31 95 31H54Z"
                fill="#F1EFAC"
              />
              <text
                x="146"
                y="52"
                fill="#EEEEEE"
                fontFamily="Poppins, sans-serif"
                fontWeight="600"
                fontSize="42"
                letterSpacing="-0.8"
              >
                The
              </text>
              <text
                x="146"
                y="98"
                fill="#EEEEEE"
                fontFamily="Poppins, sans-serif"
                fontWeight="600"
                fontSize="42"
                letterSpacing="-0.8"
              >
                Shadow
              </text>
              <text
                x="148"
                y="124"
                fill="#8E8D80"
                fontFamily="Poppins, sans-serif"
                fontWeight="600"
                fontSize="14.5"
                letterSpacing="3.4"
              >
                CREATIVE AGENCY
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="page">
        {/* ---------------- HEADER ---------------- */}
        <header className="header">
          <nav className="navbar-wrap">
            <div className="navbar-links">
              <NavLink label="Work" href="#work" />
              <NavLink label="About us" href="#about" />
            </div>
            <a
              href="#"
              aria-current="page"
              aria-label="The Shadow — Creative Agency"
              className="navbar-logo w-inline-block w--current"
            >
              <Raw className="logo-svg w-embed" html={LOGO_SVG} />
            </a>
            <div className="navbar-right">
              <div className="navbar-timing">Monday–Friday 10:00 – 17:00</div>
              <div className="cta-wrap">
                <CtaButton label="Let's Talk" />
              </div>
              <div className="ham-btn">
                <div className="ham-svg w-embed">
                  <div
                    className="two26-nav-toggle-btn"
                    dangerouslySetInnerHTML={{ __html: TOGGLE_SVG }}
                  />
                </div>
              </div>
            </div>
            <div className="ham-navbar">
              <div className="ham-navbar-html w-embed w-script" />
              <div className="hamburger-links">
                <NavLink label="Work" href="#work" />
                <NavLink label="About us" href="#about" />
                <div className="ham-cta">
                  <CtaButton label="Let's Talk" />
                </div>
              </div>
            </div>
          </nav>
        </header>

        {/* ---------------- CONTACT OVERLAY ---------------- */}
        <div className="contact-page">
          <div className="contact-navbar">
            <div className="navbar-logo-contact">
              <Raw className="logo-svg w-embed" html={LOGO_SVG} />
            </div>
            <div className="close-btn-wrapper">
              <a href="#" className="close-btn w-inline-block" data-contact-close="true">
                <Raw className="back-arrow w-embed" html={CLOSE_SVG} />
                <div className="back-btn-txt">Close</div>
              </a>
            </div>
          </div>
          <div className="contact-content">
            <div className="contact-left">
              <h2 className="contact-heading">want to</h2>
              <h2 className="contact-heading">start</h2>
              <h2 className="contact-heading right">a new</h2>
              <h2 className="contact-heading left">project?</h2>
              <p className="contact-para left">or just say hello!</p>
            </div>
            <div className="contact-right">
              <div className="contact-email-wrap">
                <div className="email-heading">Inquiries &amp; Commissions</div>
                <a
                  href="mailto:hello@theshadow.com?subject=Inquiries%20%26%20commissions"
                  className="email-link"
                >
                  hello@theshadow.com
                </a>
              </div>
              <div className="contact-email-wrap">
                <div className="email-heading">Job Applications</div>
                <a
                  href="mailto:careers@theshadow.com?subject=Job%20application"
                  className="email-link"
                >
                  careers@theshadow.com
                </a>
              </div>
            </div>
          </div>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-social right w-inline-block"
          >
            <Raw className="icon w-embed" html={LINKEDIN_SVG} />
            <div className="contact-social-link">Linkedin</div>
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-social left w-inline-block"
          >
            <Raw className="icon w-embed" html={INSTAGRAM_SVG} />
            <div className="contact-social-link">Instagram</div>
          </a>
          <div className="contact-img-wrap">
            <img src="/media/contact.svg" alt="" className="contact-img" />
          </div>
          <div className="contact-transition">
            <Raw className="svg-tcontact w-embed" html={CONTACT_TRANSITION_SVG} />
          </div>
          <div className="contact-page-html w-embed w-script" />
        </div>

        {/* ---------------- MAIN ---------------- */}
        <main className="main">
          {/* ============ HERO ============ */}
          <section className="section-hero" id="top">
            <div className="hero-section-html w-embed w-script" />
            <div className="section-hero-wrapper">
              <div className="hero-text">
                <div className="hero-pill two">
                  <div className="hero-pill-text">Independent studio</div>
                </div>
                <h1 className="heading">LOOKING SUSPICIOUSLY GOOD</h1>
                <div className="hero-pill one">
                  <div className="hero-pill-text">Branding &amp; design</div>
                </div>
                <div className="hero-pill three">
                  <div className="hero-pill-text">No funny business</div>
                </div>
              </div>
              <div className="hero-video-loop">
                <div className="hero-video-bg w-background-video w-background-video-atom">
                  <HeroStudioOverlay />
                </div>
              </div>
              <div className="hero-path-svg-left">
                <Raw className="code-embed-3 w-embed" html={HERO_PATH_LEFT} />
              </div>
              <div className="hero-path-svg-right">
                <Raw className="code-embed-2 w-embed" html={HERO_PATH_RIGHT} />
              </div>
              <div className="hero-marquee">
                <Raw className="code-embed-8 w-embed w-script" html={HERO_MARQUEE_SVG} />
              </div>
            </div>
          </section>

          {/* ============ ABOUT ============ */}
          <section className="section-about" id="about">
            <div className="about-pinned-html w-embed w-script" />
            <div className="section-about-wrapper">
              <div className="about-pinned">
                <div className="about-text">A BIT ABOUT US</div>
                <p className="about-para">
                  We believe creative work needs focus. That’s why we keep our team tight and our
                  involvement high, so every project gets our full attention. We build brands from
                  scratch or make them better.
                </p>
                <div className="about-pill second">
                  <div className="hero-pill-text">Professional overthinkers</div>
                </div>
                <div className="about-pill first">
                  <div className="hero-pill-text">Nerding out on design</div>
                </div>
                <div className="about-pill third">
                  <div className="hero-pill-text">Allergic to generic</div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ SHOWCASE SLIDER ============ */}
          <section className="section-slider-showcase">
            <div className="showcase-html w-embed w-script" />
            <div className="section-slider-wrapper">
              <div className="showcase-slider">
                <ShowcaseSlide
                  type="video"
                  src="/media/shot1.mp4"
                  webm="/media/shot1.webm"
                  poster="/media/shot1-poster.jpg"
                />
                <ShowcaseSlide type="image" src="/media/shot2.jpg" />
                <ShowcaseSlide
                  type="video"
                  src="/media/shot3.mp4"
                  webm="/media/shot3.webm"
                  poster="/media/shot3-poster.jpg"
                />
                <ShowcaseSlide type="image" src="/media/shot4.jpg" />
                <ShowcaseSlide type="image" src="/media/shot5.jpg" />
                <ShowcaseSlide type="image" src="/media/shot6.png" />
              </div>
            </div>
          </section>

          {/* ============ PROJECTS ============ */}
          <section className="section-projects" id="work">
            <div className="projects-vertical-html w-embed w-script" />
            <div className="projects-hover-html w-embed w-script" />
            <div className="section-projects-wrapper">
              <div className="section-projects-header">
                <div className="section-about-text">Featured Projects</div>
                <div className="section-heading-wrapper">
                  <h2 className="section-heading less-max-w">Selected Works</h2>
                </div>
              </div>
              <div className="projects-vertical-wrapper">
                <div className="projects-list-wrapper w-dyn-list">
                  <div role="list" className="projects-list w-dyn-items">
                    {PROJECTS.map((p) => (
                      <div role="listitem" className="project-item w-dyn-item" key={p.name}>
                        <a href={p.href} className="project-card w-inline-block">
                          <div className="project-card-img-wrapper">
                            <img
                              src={p.hover}
                              alt=""
                              className="project-img-hover"
                              loading="lazy"
                            />
                            <Raw className="project-img-svg w-embed" html={PROJECT_BRUSH_SVG} />
                            <img src={p.base} alt="" className="project-img" loading="lazy" />
                          </div>
                          <div className="project-detail">
                            <div className="project-logo">
                              <img
                                src={p.logo}
                                alt=""
                                className="project-logo-img"
                                loading="lazy"
                              />
                            </div>
                            <div className="project-detail-header">
                              <div className="project-detail-btm">
                                <div className="project-name-text">{p.name}</div>
                              </div>
                              <div className="project-detail-text">{p.category}</div>
                            </div>
                            <div className="projects-arrow">
                              <Raw className="code-embed-7 w-embed" html={PROJECT_ARROW_SVG} />
                            </div>
                          </div>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="projects-end">
                  <div className="projects-end-inner-wrapper">
                    <p className="projects-end-para">
                      WE COULD KEEP GOING, BUT THERE’S A WHOLE PAGE FOR THAT.
                    </p>
                    <div className="projects-pill-first">
                      <div className="hero-pill-text">The plot thickens</div>
                    </div>
                    <div className="projects-pill-second">
                      <div className="hero-pill-text">Very convenient</div>
                    </div>
                    <div className="projects-pill-fourth">
                      <div className="hero-pill-text">There’s more</div>
                    </div>
                    <a href="#work" className="project-btn w-inline-block">
                      <div className="cta-text">See all projects</div>
                      <div className="cta-btn-arrow">
                        <Raw className="svg-arrow-cta w-embed" html={ARROW_CTA_SVG} />
                      </div>
                      <div className="cta-btn-fill-hover" />
                      <div className="cta-btn-code w-embed w-script" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ SERVICES ============ */}
          <section className="section-services">
            <div className="service-html w-embed w-script" />
            <div className="section-services-wrapper">
              <div className="section-projects-header">
                <div className="section-about-text">Our Services</div>
                <div className="section-heading-wrapper">
                  <h2 className="section-heading">THIS IS OUR THING</h2>
                </div>
              </div>
              <div className="section-services-body">
                <div className="services-layers">
                  {SERVICES.map((s) => (
                    <div className="service-layer" key={s.cls}>
                      <div className={`service-block ${s.cls}`}>
                        <div className="service-text">{s.lines[0]}</div>
                        <div className="service-svg">
                          <Lottie src={s.lottie} />
                        </div>
                        {s.lines[1] ? <div className="service-text">{s.lines[1]}</div> : null}
                        <div className="service-block-para-wrapper">
                          <p className="service-block-para">{s.para}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="services-path">
                  <Raw className="services-path-svg-dark w-embed" html={SERVICES_PATH_SVG} />
                  <Raw
                    className="service-path-mobile-dark w-embed"
                    html={SERVICES_PATH_MOBILE_SVG}
                  />
                  <Raw className="service-path-mobile w-embed" html={SERVICES_PATH_MOBILE_SVG} />
                  <Raw className="services-path-svg w-embed" html={SERVICES_PATH_SVG} />
                  <Raw className="blockhole-start w-embed" html={BLACKHOLE_START_SVG} />
                  <Raw className="blackhole-end w-embed" html={BLACKHOLE_END_SVG} />
                </div>
              </div>
            </div>
          </section>

          {/* ============ TESTIMONIALS ============ */}
          <section className="section-testimonials">
            <div className="section-testimonials-wrapper">
              <div className="section-projects-header">
                <div className="section-about-text">TESTIMONIALS</div>
                <div className="section-heading-wrapper">
                  <h2 className="section-heading">APPARENTLY, THEY LIKE US</h2>
                </div>
              </div>
              <div className="section-testimonials-body">
                <div className="testimonials-body-bg">
                  <div className="testimonial-list-wrapper w-dyn-list">
                    <div role="list" className="testimonial-list w-dyn-items">
                      {TESTIMONIALS.map((t) => (
                        <div role="listitem" className="testimonial-item w-dyn-item" key={t.name}>
                          <div className="testimonial-card">
                            <div className="testimonial-heading">{t.heading}</div>
                            <div className="testimonial-card-btm">
                              <div className="testimonial-card-pfp">
                                <div className="testimonial-img-wrap">
                                  <img src={t.img} alt="" className="image" loading="lazy" />
                                </div>
                                <div className="pfp-info-wrapper">
                                  <div className="testimonial-pfp-name">{t.name}</div>
                                  <div className="testimonial-pfp-designation">{t.designation}</div>
                                </div>
                              </div>
                              <p className="testimonial-card-para">{t.para}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="side-bar" />
                  <div className="nav-arrow">
                    <Raw className="nav-arrow-svg w-embed" html={NAV_ARROW_SVG} />
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-html w-embed w-script" />
          </section>

          {/* ============ FAQ ============ */}
          <section className="section-faq">
            <div className="section-faq-wrapper">
              <div className="faq-left">
                <div className="section-faq-header">
                  <div className="about-text">Frequently Asked Questions</div>
                  <div className="section-heading-wrapper">
                    <h2 className="section-heading left-align">THINGS YOU MIGHT ASK</h2>
                  </div>
                </div>
                <div className="cat-svg">
                  <div
                    className="code-embed-11 w-embed"
                    dangerouslySetInnerHTML={{ __html: catSvg }}
                  />
                </div>
              </div>
              <div className="faq-right">
                <div className="faq-html w-embed w-script" />
                <div className="faq-list-wrapper w-dyn-list">
                  <div role="list" className="faq-list w-dyn-items">
                    {FAQS.map((f) => (
                      <div role="listitem" className="faq-item w-dyn-item" key={f.q}>
                        <div className="faq-block">
                          <div className="question-block">
                            <div className="faq-ques">{f.q}</div>
                          </div>
                          <div className="faq-block-btm">
                            <div className="answer-block">
                              <p className="faq-answer">{f.a}</p>
                            </div>
                            <div className="faq-logo">
                              <Raw className="faq-logo-svg w-embed" html={FAQ_LOGO_SVG} />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ---------------- FOOTER ---------------- */}
        <footer className="footer">
          <div className="footer-html w-embed w-script" />
          <div className="footer-wrapper">
            <div className="footer-top">
              <div className="footer-top-left">
                <h2 className="footer-heading">Okay, that's enough website</h2>
                <CtaButton label="Let's Talk" />
                <div className="footer-links-block email">
                  <div className="footer-link-header">Email us</div>
                  <a
                    href="mailto:hello@theshadow.com?subject=Hey%20The%20Shadow!"
                    className="footer-link"
                  >
                    hello@theshadow.com
                  </a>
                </div>
              </div>
              <div className="footer-top-right">
                <div className="footer-top-right-top">
                  <div className="footer-links-block">
                    <div className="footer-link-header">Main Menu</div>
                    <a href="#work" className="footer-link">
                      Work
                    </a>
                    <a href="#about" className="footer-link">
                      About us
                    </a>
                  </div>
                  <div className="footer-links-block socials">
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link w-inline-block"
                    >
                      <div className="footer-link">Instagram</div>
                      <Raw className="footer-arrow-svg w-embed" html={FOOTER_ARROW_SVG} />
                    </a>
                    <a
                      href="https://www.behance.net/"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link w-inline-block"
                    >
                      <div className="footer-link">Behance</div>
                      <Raw className="footer-arrow-svg w-embed" html={FOOTER_ARROW_SVG} />
                    </a>
                    <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link w-inline-block"
                    >
                      <div className="footer-link">LinkedIn</div>
                      <Raw className="footer-arrow-svg w-embed" html={FOOTER_ARROW_SVG} />
                    </a>
                  </div>
                </div>
                <div className="footer-top-right-btm">
                  <div className="footer-links-block">
                    <a href="#" className="footer-link">
                      Handmade by humans.
                      <br />
                      Well, digitally
                    </a>
                  </div>
                  <div className="footer-address">
                    <a href="#" className="footer-link">
                      Creative Agency,
                      <br />
                      Worldwide
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-btm">
              <div className="footer-rights-text">© Copyright 2026 - The Shadow Creative Agency</div>
              <div className="footer-logo-wrap">
                <Raw className="footer-svg-logo w-embed" html={FOOTER_LOGO_SVG} />
              </div>
            </div>
          </div>
          <div className="footer-overlay-bg">
            <div className="footer-overlay" />
            <img src="/media/footer-texture.svg" alt="" className="footer-texture" />
          </div>
        </footer>
      </div>
    </div>
  );
}
