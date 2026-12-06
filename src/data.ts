export interface Project {
  name: string;
  category: string;
  base: string;
  hover: string;
  logo: string;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'HeyGluco',
    category: 'Health & Wellness',
    base: '/media/p1-base.jpg',
    hover: '/media/p1-hover.jpg',
    logo: '/media/p1-logo.png',
    href: '#work',
  },
  {
    name: 'THE BAGEL BAR',
    category: 'Food & Beverage',
    base: '/media/p2-base.jpg',
    hover: '/media/p2-hover.jpg',
    logo: '/media/p2-logo.png',
    href: '#work',
  },
  {
    name: 'TANTI MARIA',
    category: 'Food & Retail',
    base: '/media/p3-base.jpg',
    hover: '/media/p3-hover.jpg',
    logo: '/media/p3-logo.png',
    href: '#work',
  },
  {
    name: 'MUNCHIES AND CREAM',
    category: 'Food & Beverage',
    base: '/media/p4-base.jpg',
    hover: '/media/p4-hover.jpg',
    logo: '/media/p4-logo.png',
    href: '#work',
  },
  {
    name: 'MVP',
    category: 'Sports & Talent Management',
    base: '/media/p5-base.jpg',
    hover: '/media/p5-hover.jpg',
    logo: '/media/p5-logo.png',
    href: '#work',
  },
  {
    name: 'YUM YUM',
    category: 'Food & Beverage',
    base: '/media/p6-base.jpg',
    hover: '/media/p6-hover.jpg',
    logo: '/media/p6-logo.png',
    href: '#work',
  },
];

export interface Service {
  lines: string[];
  para: string;
  lottie: string;
  cls: string;
}

export const SERVICES: Service[] = [
  {
    lines: ['Brand', 'Strategy'],
    para: 'We find the idea, the angle and the reasons people should care.',
    lottie: '/media/s1.json',
    cls: 'one',
  },
  {
    lines: ['Brand', 'identity'],
    para: 'We give your brand a distinctive look, feel and personality that feel unmistakably yours.',
    lottie: '/media/s2.json',
    cls: 'two',
  },
  {
    lines: ['Web', 'design'],
    para: 'We turn your brand into a digital experience that looks great, feels right and is easy to navigate.',
    lottie: '/media/s3.json',
    cls: 'three',
  },
  {
    lines: ['Illustration'],
    para: 'We create distinctive illustrations that add character to your brand.',
    lottie: '/media/s4.json',
    cls: 'four',
  },
  {
    lines: ['Motion', 'Design'],
    para: 'We make your brand move, cause standing still just isn\u2019t enough.',
    lottie: '/media/s5.json',
    cls: 'five',
  },
  {
    lines: ['Packaging', 'Design'],
    para: 'We create packaging that catches the eye and works better for your brand.',
    lottie: '/media/s6.json',
    cls: 'six',
  },
  {
    lines: ['Art', 'direction'],
    para: 'We keep all the moving parts moving in the same direction, from the big idea down to the smallest detail.',
    lottie: '/media/s7.json',
    cls: 'seven',
  },
];

export interface Testimonial {
  heading: string;
  para: string;
  name: string;
  designation: string;
  img: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    heading: "Working with The Shadow has been one of the smoothest collaborations I've had",
    para: "They're sharp, always responsive, and have a real talent for turning briefs into compelling visuals. No matter the challenge: tight deadlines, shifting requirements, tricky creative constraints, they always show up with solutions. Highly recommend working with them!",
    name: 'Ruxandra Florescu',
    designation: 'COO, Dare Digital',
    img: '/media/t1.jpg',
  },
  {
    heading: 'The Shadow truly brought HeyGluco to life',
    para: 'Both of them are truly amazing humans, with an incredible amount of creativity and talent. They took our vision, understood it completely, and brought it to life in ways that went beyond anything we could have imagined. We absolutely loved working with them and feel incredibly lucky that, along the way, we got to call them friends. We cannot brag about them or recommend them highly enough. They are the kind of people you feel lucky to have found, and luckier to have worked with! \u2764\uFE0F',
    name: 'Luiza Zamfirescu',
    designation: 'Co-Founder, HeyGluco',
    img: '/media/t2.jpg',
  },
  {
    heading: 'Working with The Shadow is a bit like brainstorming ideas with your best friends',
    para: "Always fun, always insightful, always constructive. It hardly feels like working, cause the whole process is always so smooth. That's what you get for getting the job done with cool creatives, I guess.",
    name: 'Vlad Belcin',
    designation: 'Sr. Copywriter, Dare Digital',
    img: '/media/t3.jpg',
  },
  {
    heading: 'Four projects and counting',
    para: "We\u2019ve worked together on two websites and two visual identities so far, and it\u2019s been a pleasure every time. Great ideas, really well executed, and just lovely people to work with. Pretty sure we\u2019re not done yet.",
    name: 'Ionut Belet',
    designation: 'Founder, MVP Agency',
    img: '/media/t4.jpg',
  },
  {
    heading: 'Better than we imagined',
    para: 'Working with The Shadow on our brand identity was a great experience from start to finish. They\u2019re incredibly creative and thoughtful, but also easy to work with and genuinely invested in getting things right. They brought ideas we wouldn\u2019t have thought of ourselves and gave the brand a personality that really feels like us. You can tell they care about the work, but also about the people behind it.',
    name: 'Monica Tantu',
    designation: 'Co-Founder, Merci',
    img: '/media/t5.jpg',
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'What kind of projects do you take on?',
    a: 'Branding is our main thing, from strategy and identity to packaging, illustration, motion and web design. We like projects where there\u2019s room to think, question things and build something with a bit of character.',
  },
  {
    q: 'How much does a branding project cost?',
    a: 'It depends on what we\u2019re making. Every project is a little di\ufb00erent, so we price based on scope rather than pulling a mysterious number out of a hat. Tell us what you have in mind and we\u2019ll take it from there.',
  },
  {
    q: 'Can you work with a brand that already exists?',
    a: 'Of course. Not everything needs to be burned to the ground and rebuilt. Sometimes a brand just needs a fresh pair of eyes and a few very intentional changes.',
  },
  {
    q: 'Do you work with clients worldwide?',
    a: 'Absolutely. We collaborate with ambitious teams across time zones \u2014 great creative work travels remarkably well. We\u2019re happy to work with people pretty much anywhere.',
  },
  {
    q: 'What if we don\u2019t like the first concepts?',
    a: 'We talk about why. Feedback is part of the process, and nothing is presented just because \u201cwe thought it looked cool.\u201d Although we do like when things look cool.',
  },
  {
    q: 'How involved do we need to be?',
    a: 'Involved enough. We\u2019ll need your knowledge, feedback and decisions along the way. Don\u2019t worry, we won\u2019t make you sit next to us while we move things two pixels to the left.',
  },
  {
    q: 'Can you start yesterday?',
    a: 'We checked. Unfortunately, yesterday is fully booked. But send us a message and we\u2019ll tell you when we can realistically get started.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yep. Company size matters less to us than the project, the people behind it and what we can actually do together.',
  },
  {
    q: 'Do you also develop websites?',
    a: 'We design them. For development, we work with people we trust and can bring them into the project when needed. So yes, your website can actually become a website.',
  },
  {
    q: 'What\u2019s with all the cats?',
    a: 'Those are Oreo and Oliver. They\u2019re not technically employed by The Shadow, but they\u2019ve somehow made it into the studio anyway. They mostly sleep through meetings and contribute very little creatively. We keep them around.',
  },
];

/* ------------------------------------------------------------------
   SVG CONSTANTS — verbatim paths from the reference
------------------------------------------------------------------ */

export const LOGO_SVG = `<svg width="210" height="58" viewBox="0 0 210 58" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M16 4H46V46H4V16L16 4ZM19.5 11.5C18.4 11.5 17.5 12.4 17.5 13.5V26.2C17.5 27.3 18.4 28.2 19.5 28.2H32.2V32.4H19.5C18.4 32.4 17.5 33.3 17.5 34.4V36.5C17.5 37.6 18.4 38.5 19.5 38.5H36.5C37.6 38.5 38.5 37.6 38.5 36.5V23.8C38.5 22.7 37.6 21.8 36.5 21.8H23.8V17.6H36.5C37.6 17.6 38.5 16.7 38.5 15.6V13.5C38.5 12.4 37.6 11.5 36.5 11.5H19.5Z" fill="#EEEEEE"/><text x="60" y="21" fill="#EEEEEE" font-family="Poppins, sans-serif" font-weight="600" font-size="18.5" letter-spacing="-0.3">The</text><text x="60" y="42" fill="#EEEEEE" font-family="Poppins, sans-serif" font-weight="600" font-size="18.5" letter-spacing="-0.3">Shadow</text><text x="60" y="55" fill="#8E8D80" font-family="Poppins, sans-serif" font-weight="600" font-size="7.5" letter-spacing="1.6">CREATIVE AGENCY</text></svg>`;

export const NAV_STROKE_SVG = `<svg width="100%" height="100%" viewBox="0 0 75 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 21.5571C0 21.5571 6.56744 2.8501 15.4762 4.44988C25.7691 6.2982 5.66141 21.3471 12.5002 29.1915C22.9246 41.1486 29.3907 -7.93025 42.4603 1.12139C53.3211 8.6432 27.1823 26.7575 37.6982 34.7461C50.754 44.6641 58.0718 -7.92618 67.2619 5.59531C72.4564 13.2381 57.9637 30.3713 67.2619 30.3713C70.8333 30.3713 75 19.753 75 19.753" stroke="currentColor" stroke-width="24" stroke-linecap="round"/></svg>`;

export const ARROW_CTA_SVG = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_190_472)"><path d="M1.46439 8.53621L8.53546 1.46515M3.05538 1.28837L8.53546 1.46515L8.71223 6.94522" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_190_472"><rect width="10" height="10" fill="currentColor" transform="translate(10) rotate(90)"/></clipPath></defs></svg>`;

export const TOGGLE_SVG = `<svg class="two26-toggle-svg" viewBox="-2 6.52 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="orange-path" d="M7.01247 34.0204C7.01247 34.0204 10.1314 34.0204 20.8246 34.0204C31.5179 34.0204 31.2364 16.0204 20.8246 16.0205C10.4128 16.0205 9.00975 16.0196 9.00975 16.0196C5.0415 16.0196 2 12.8812 2 9.00979C2 5.13839 5.13839 2 9.00979 2C12.8679 2.01076 15.9893 5.1363 16 8.98937V34.5196" stroke="#F1EFAC" stroke-width="4" stroke-linecap="round"/><path class="cross-path" d="M6 24.52H26" stroke="#F1EFAC" stroke-width="0" stroke-linecap="round"/></svg>`;

export const HERO_PATH_LEFT = `<svg width="100%" height="100%" viewBox="0 0 229 599" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M33.502 584.112C104.502 557.112 147.911 474.964 143.002 393.612C139.502 335.612 106.002 281.612 59.0025 252.612C7.82072 221.032 -4.20053 385.572 52.5031 405.612C140.218 436.612 225.002 369.112 212.002 252.612C208.376 220.111 192.539 178.612 152.002 121.612C117.866 73.6124 42.0029 11.6124 42.0029 11.6124" stroke="#F1EFAC" stroke-width="30"/></svg>`;

export const HERO_PATH_RIGHT = `<svg width="100%" height="100%" viewBox="0 0 354 487" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M250.687 12.2982C192.69 52.7982 114.69 199.814 245.687 315.798C376.684 431.783 364.19 140.889 235.187 83.2982C153.19 46.6926 54.8365 106.798 30.1893 172.298C-59.5565 410.798 277.687 471.798 277.687 471.798" stroke="#F1EFAC" stroke-width="30"/></svg>`;

const MARQUEE_UNIT =
  'AT THE SHADOW, EVERY STORY DESERVES ITS PERFECT STAGE &nbsp;\u2022&nbsp; CREATIVE AGENCY &nbsp;\u2022&nbsp; ';

export const HERO_MARQUEE_SVG = `<svg viewBox="0 0 1440 370" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: auto; display: block; overflow: visible">
  <defs>
    <path id="hero-marquee-curve" d="M-43.0867 292.81C179.631 174.299 464.078 116.458 712.699 90.6403C934.59 67.5984 1166.5 74.6231 1436.89 105.117 L 5000 507" fill="none" />
    <mask id="hero-marquee-text-mask" maskUnits="userSpaceOnUse">
      <path class="hero-marquee-mask-path" d="M-43.0867 292.81C179.631 174.299 464.078 116.458 712.699 90.6403C934.59 67.5984 1166.5 74.6231 1436.89 105.117" stroke="#FFFFFF" stroke-width="220" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </mask>
  </defs>
  <path class="hero-marquee-bg" d="M-43.0867 292.81C179.631 174.299 464.078 116.458 712.699 90.6403C934.59 67.5984 1166.5 74.6231 1436.89 105.117" stroke="#F1EFAC" stroke-width="154" stroke-linecap="round" stroke-linejoin="round" fill="none" />
  <g class="hero-marquee-text-group" mask="url(#hero-marquee-text-mask)">
    <text class="hero-marquee-text" fill="#1D1D1B" dominant-baseline="central" alignment-baseline="central" font-size="80" font-weight="800" font-family="inherit" style="letter-spacing: 0.04em; user-select: none; dominant-baseline: central; alignment-baseline: central">
      <textPath href="#hero-marquee-curve" xlink:href="#hero-marquee-curve" class="hero-marquee-tp" startOffset="0" dominant-baseline="central" alignment-baseline="central">
        ${Array.from({ length: 9 })
          .map(
            (_, i) =>
              `<tspan${i === 0 ? ' class="marquee-unit"' : ''} dominant-baseline="central" alignment-baseline="central">${MARQUEE_UNIT}</tspan>`,
          )
          .join('')}
      </textPath>
    </text>
  </g>
</svg>`;

export const PROJECT_BRUSH_SVG = `<svg width="100%" height="100%" viewBox="0 0 728 1020" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.002 153.857C25.002 153.857 151.002 -28.0122 236.002 40.3572C351.002 132.857 -86.2292 534.598 62.5019 617.857C173.257 679.857 466.502 -70.1428 646.002 40.3572C889.446 190.221 -74.3269 862.107 151.002 983.857C337.002 1084.36 526.502 453.148 665.002 551.357C803.502 649.566 415.502 926.187 501.002 983.857C586.502 1041.53 703.002 794.357 703.002 794.357" stroke="currentColor" stroke-width="50" stroke-linecap="round" /></svg>`;

export const PROJECT_ARROW_SVG = `<svg width="100%" height="auto" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.17273 17.9405L18.6533 2.29983M5.84177 1.17288L18.6533 2.29983L18.3543 15.1573" stroke="currentColor" stroke-width="2.34564" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const SERVICES_PATH_D =
  'M1601 15C1241.24 56.6913 1025.14 308.977 1139.71 377.393C1191.45 408.29 1240.74 339.444 1181.39 282.059C1075.45 179.627 937.582 215.243 741.458 298.287C701.638 315.147 622.383 350.59 552.298 410.201C487.298 465.486 487.725 549.018 534.765 563.77C581.804 578.523 632.714 579.634 681.058 587.392C729.731 595.202 767.011 617.17 797.836 657.756C833.766 705.065 838.864 772.034 862.127 825.767C890.491 891.283 966.341 911.2 1033.5 915.638C1130.56 922.052 1195.74 891.215 1286.16 899.069C1347.7 904.414 1457.75 932.208 1466.92 1059.42C1477.81 1210.68 1340.4 1252.99 1221.76 1286.05C1118.2 1314.91 997.775 1397.54 862.127 1334.5C757.468 1285.86 666.411 1293.34 650.401 1384.21C634.391 1475.07 710.968 1532.13 837.283 1542.81C963.598 1553.5 1146.44 1534.93 1181.39 1676C1226.53 1858.21 954.075 1839.5 797.836 1839.5C661.891 1839.5 422.283 1807.72 385.5 1700C340.427 1568 635.939 1584.37 465.5 1917C414.516 2016.5 310 2165.31 15 2165.31';

export const SERVICES_PATH_SVG = `<svg width="100%" height="auto" viewBox="0 0 1616 2187" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="${SERVICES_PATH_D}" stroke="#F1EFAC" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const MOBILE_PATH_D =
  'M542.705 10C465.727 48.981 92.8237 79.5116 92.8237 185.592C92.8237 291.673 352.712 336 346.322 440.868C339.933 545.736 104.278 543.251 92.8237 652.131C79.6013 777.82 353.287 765.564 346.322 898.5C339.358 1031.44 63.9084 911.5 68 1046C72.0916 1180.5 335.245 1170.41 328.309 1279.59C320.5 1402.5 -37.4522 1513.46 -135.704 1545.09';

export const SERVICES_PATH_MOBILE_SVG = `<svg width="100%" height="auto" viewBox="0 0 407 1556" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_2077_2)"><path d="${MOBILE_PATH_D}" stroke="#F1EFAC" stroke-width="20"/></g><defs><clipPath id="clip0_2077_2"><rect width="407" height="1555.09" fill="white"/></clipPath></defs></svg>`;

export const BLACKHOLE_START_SVG = `<svg width="100%" height="auto" viewBox="0 0 33 38" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20.5" cy="34.5" rx="12.5" ry="3.5" fill="#1D1D1B"/><g filter="url(#filter0_dd_347_5714)"><ellipse cx="12.4585" cy="18.0159" rx="12.4357" ry="18" transform="rotate(0.0733968 12.4585 18.0159)" fill="#F1EFAC"/><path d="M12.4808 0.51593C15.7039 0.520059 18.673 2.41469 20.8561 5.5833C23.0378 8.74988 24.4002 13.1493 24.3939 18.0312C24.3877 22.9131 23.014 27.309 20.8243 30.47C18.633 33.633 15.659 35.52 12.436 35.5159C9.21293 35.5117 6.24369 33.6171 4.06061 30.4485C1.87899 27.282 0.516586 22.8824 0.52284 18.0006C0.529093 13.1188 1.90276 8.72279 4.09249 5.56183C6.28368 2.39886 9.25776 0.511855 12.4808 0.51593Z" stroke="#1D1D1B"/></g><defs><filter id="filter0_dd_347_5714" x="0.0229492" y="0.0161133" width="28.8711" height="37" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dx="4" dy="1"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_347_5714"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dx="1"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix type="matrix" values="0 0 0 0 0.945 0 0 0 0 0.937 0 0 0 0 0.675 0 0 0 1 0"/><feBlend mode="normal" in2="effect1_dropShadow_347_5714" result="effect2_dropShadow_347_5714"/><feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_347_5714" result="shape"/></filter></defs></svg>`;

export const BLACKHOLE_END_SVG = `<svg width="100%" height="auto" viewBox="0 0 33 38" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12.5" cy="3.5" rx="12.5" ry="3.5" transform="matrix(-1 0 0 1 25 31)" fill="#1D1D1B"/><g filter="url(#filter0_dd_347_5719)"><ellipse cx="12.4357" cy="18" rx="12.4357" ry="18" transform="matrix(-0.999999 0.00128102 0.00128102 0.999999 32.9541 0)" fill="#F1EFAC"/><path d="M20.5192 0.51593C17.2961 0.520059 14.327 2.41469 12.1439 5.5833C9.96218 8.74988 8.59983 13.1493 8.60609 18.0312C8.61234 22.9131 9.98596 27.309 12.1757 30.47C14.367 33.633 17.341 35.52 20.564 35.5159C23.7871 35.5117 26.7563 33.6171 28.9394 30.4485C31.121 27.282 32.4834 22.8824 32.4772 18.0006C32.4709 13.1188 31.0972 8.72279 28.9075 5.56183C26.7163 2.39886 23.7422 0.511855 20.5192 0.51593Z" stroke="#1D1D1B"/></g><defs><filter id="filter0_dd_347_5719" x="4.10596" y="0.0161133" width="28.8711" height="37" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dx="-4" dy="1"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_347_5714"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dx="-1"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix type="matrix" values="0 0 0 0 0.945 0 0 0 0 0.937 0 0 0 0 0.675 0 0 0 1 0"/><feBlend mode="normal" in2="effect1_dropShadow_347_5714" result="effect2_dropShadow_347_5714"/><feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_347_5714" result="shape"/></filter></defs></svg>`;

export const NAV_ARROW_SVG = `<svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.17285 16.1729L7.17285 1.17285M1.17285 6.79785L7.17285 1.17285L13.1729 6.79785" stroke="currentColor" stroke-width="2.34564" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const FAQ_LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M32 10H90V90H10V32L32 10ZM38 25C35.8 25 34 26.8 34 29V51.5C34 53.7 35.8 55.5 38 55.5H61.5V62.5H38C35.8 62.5 34 64.3 34 66.5V71C34 73.2 35.8 75 38 75H71C73.2 75 75 73.2 75 71V48.5C75 46.3 73.2 44.5 71 44.5H47.5V37.5H71C73.2 37.5 75 35.7 75 33.5V29C75 26.8 73.2 25 71 25H38Z" fill="#1D1D1B"/></svg>`;

export const FOOTER_ARROW_SVG = `<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.48418 7.50615L7.33428 0.656055M2.02545 0.484802L7.33428 0.656055L7.50553 5.96488" stroke="#1D1D1B" stroke-width="0.96875" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const FOOTER_LOGO_SVG = `<svg width="100%" height="auto" viewBox="0 0 1400 280" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M84 18H246V246H18V84L84 18ZM104 59C97.4 59 92 64.4 92 71V138C92 144.6 97.4 150 104 150H172V172H104C97.4 172 92 177.4 92 184V193C92 199.6 97.4 205 104 205H195C201.6 205 207 199.6 207 193V126C207 119.4 201.6 114 195 114H127V92H195C201.6 92 207 86.6 207 80V71C207 64.4 201.6 59 195 59H104Z" fill="#1D1D1B"/><text x="310" y="114" fill="#1D1D1B" font-family="Poppins, sans-serif" font-weight="600" font-size="108" letter-spacing="-2">The</text><text x="310" y="214" fill="#1D1D1B" font-family="Poppins, sans-serif" font-weight="600" font-size="108" letter-spacing="-2">Shadow</text><text x="314" y="264" fill="#2B2B28" font-family="Poppins, sans-serif" font-weight="600" font-size="30" letter-spacing="7.2">CREATIVE AGENCY</text></svg>`;

export const LOADER_BG_SVG = `<svg width="100%" height="auto" viewBox="0 0 1500 1093" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1500 0C687.437 32.0206 767.477 1069.1 4.43459e-05 1093" stroke="#2B2B28" stroke-width="1000" stroke-linecap="round"/><path d="M0 0C812.563 32.0206 732.523 1069.1 1500 1093" stroke="#1D1D1B" stroke-width="3000" stroke-linecap="round"/></svg>`;

export const CLOSE_SVG = `<svg width="100%" height="auto" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.86328 0.5L0.499281 6.864M6.86328 6.864L0.499281 0.5" stroke="#1D1D1B" stroke-linecap="round"/></svg>`;

export const CONTACT_TRANSITION_SVG = `<svg width="100%" height="auto" viewBox="0 0 998 901" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M372.5 886C372.5 886 879.181 886 855 766.5C801.982 504.5 19.5 1042.52 19.5 646.5C19.5 316.5 952.535 583.56 978 318.5C1000 89.5 193.6 431.263 111 221C34.6544 26.6589 565 19 565 19" stroke="#2B2B28" stroke-width="1600" stroke-linecap="round"/></svg>`;

export const LINKEDIN_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_347_3609)"><path d="M21.2725 0.150391C22.6809 0.150391 23.8496 1.31911 23.8496 2.72754V21.2725C23.8496 22.6809 22.6809 23.8496 21.2725 23.8496H2.72754C1.31911 23.8496 0.150391 22.6809 0.150391 21.2725V2.72852C0.155784 2.04633 0.428741 1.39352 0.911133 0.911133C1.33331 0.488956 1.88594 0.226532 2.47461 0.164062L2.72852 0.150391H21.2725ZM2.72754 2.03223C2.33379 2.03223 2.03223 2.33379 2.03223 2.72754V21.2695C2.03032 21.3617 2.04666 21.4535 2.08105 21.5391C2.11548 21.6247 2.16718 21.7027 2.23242 21.7676C2.29767 21.8328 2.37533 21.8845 2.46094 21.9189C2.54564 21.953 2.63628 21.9683 2.72754 21.9668V21.9678H21.2725V21.9668C21.3637 21.9683 21.4544 21.953 21.5391 21.9189C21.6247 21.8845 21.7027 21.8328 21.7676 21.7676C21.8328 21.7027 21.8845 21.6247 21.9189 21.5391C21.953 21.4544 21.9683 21.3637 21.9668 21.2725V2.72754C21.9668 2.33379 21.6662 2.03223 21.2725 2.03223H2.72754ZM15.7832 9.18359C17.3766 9.18359 18.2845 9.69934 18.8057 10.5234C19.3369 11.3635 19.4863 12.5533 19.4863 13.9434V19.4863H16.582V14.5908C16.582 13.9965 16.5787 13.2839 16.3545 12.7207C16.2406 12.4348 16.0676 12.1795 15.8037 11.9971C15.5395 11.8144 15.1967 11.7139 14.7607 11.7139C14.3227 11.7139 13.966 11.7996 13.6787 11.958C13.3905 12.117 13.1804 12.344 13.0303 12.6133C12.7339 13.145 12.668 13.8439 12.668 14.5225V19.4863H9.7627V9.42285H12.5322V10.8535H12.8408L12.8828 10.7744C13.2881 10.0071 14.2534 9.18359 15.7832 9.18359ZM7.12012 9.42285V19.4863H4.21484V9.42285H7.12012ZM5.66699 4.00293C6.6515 4.00293 7.44922 4.80065 7.44922 5.78516C7.44922 6.76967 6.6515 7.56738 5.66699 7.56738C4.68248 7.56738 3.88477 6.76967 3.88477 5.78516C3.88477 4.80065 4.68248 4.00293 5.66699 4.00293Z" fill="currentColor"/></g><defs><clipPath id="clip0_347_3609"><rect width="24" height="24" fill="white"/></clipPath></defs></svg>`;

export const INSTAGRAM_SVG = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.465 0.066C7.638 0.012 8.012 0 11 0C13.988 0 14.362 0.013 15.534 0.066C16.706 0.119 17.506 0.306 18.206 0.577C18.939 0.854 19.604 1.287 20.154 1.847C20.714 2.396 21.146 3.06 21.422 3.794C21.694 4.494 21.88 5.294 21.934 6.464C21.988 7.639 22 8.013 22 11C22 13.987 21.987 14.362 21.934 15.535C21.881 16.705 21.694 17.505 21.422 18.205C21.1459 18.939 20.7132 19.6041 20.154 20.154C19.604 20.714 18.939 21.146 18.206 21.422C17.506 21.694 16.706 21.88 15.536 21.934C14.362 21.988 13.988 22 11 22C8.012 22 7.638 21.987 6.465 21.934C5.295 21.881 4.495 21.694 3.795 21.422C3.06096 21.1459 2.39588 20.7132 1.846 20.154C1.28658 19.6045 0.853545 18.9398 0.577 18.206C0.306 17.506 0.12 16.706 0.066 15.536C0.012 14.361 0 13.987 0 11C0 8.013 0.013 7.638 0.066 6.466C0.119 5.294 0.306 4.494 0.577 3.794C0.853838 3.06014 1.28722 2.3954 1.847 1.846C2.3962 1.2867 3.06059 0.853673 3.794 0.577C4.494 0.306 5.295 0.12 6.465 0.066ZM15.444 2.046C14.284 1.993 13.936 1.982 10.999 1.982C8.062 1.982 7.714 1.993 6.554 2.046C5.481 2.095 4.899 2.274 4.511 2.425C3.998 2.625 3.631 2.88 3.243 3.268C2.855 3.656 2.6 4.023 2.4 4.536C2.249 4.924 2.07 5.506 2.021 6.579C1.968 7.739 1.957 8.087 1.957 11.024C1.957 13.961 1.968 14.309 2.021 15.469C2.07 16.542 2.249 17.124 2.4 17.512C2.6 18.025 2.855 18.392 3.243 18.78C3.631 19.168 3.998 19.423 4.511 19.623C4.899 19.774 5.481 19.953 6.554 20.002C7.714 20.055 8.062 20.066 10.999 20.066C13.936 20.066 14.284 20.055 15.444 20.002C16.517 19.953 17.099 19.774 17.487 19.623C18 19.423 18.367 19.168 18.755 18.78C19.143 18.392 19.398 18.025 19.598 17.512C19.749 17.124 19.928 16.542 19.977 15.469C20.03 14.309 20.041 13.961 20.041 11.024C20.041 8.087 20.03 7.739 19.977 6.579C19.928 5.506 19.749 4.924 19.598 4.536C19.398 4.023 19.143 3.656 18.755 3.268C18.367 2.88 18 2.625 17.487 2.425C17.099 2.274 16.517 2.095 15.444 2.046ZM16.842 6.601C17.3169 6.601 17.702 6.9861 17.702 7.461C17.702 7.9359 17.3169 8.321 16.842 8.321C16.3671 8.321 15.982 7.9359 15.982 7.461C15.982 6.9861 16.3671 6.601 16.842 6.601ZM11 5.325C12.8789 5.325 14.6808 6.07149 16.0104 7.40114C17.34 8.73079 18.0865 10.5327 18.0865 12.4115C18.0865 14.2903 17.34 16.0922 16.0104 17.4219C14.6808 18.7515 12.8789 19.498 11 19.498C9.1211 19.498 7.31921 18.7515 5.98956 17.4219C4.65991 16.0922 3.9135 14.2903 3.9135 12.4115C3.9135 10.5327 4.65991 8.73079 5.98956 7.40114C7.31921 6.07149 9.1211 5.325 11 5.325ZM11 7.311C8.022 7.311 5.611 9.722 5.611 12.7C5.611 15.678 8.022 18.089 11 18.089C13.978 18.089 16.389 15.678 16.389 12.7C16.389 9.722 13.978 7.311 11 7.311Z" fill="currentColor"/></svg>`;
