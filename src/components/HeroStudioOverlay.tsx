/* Hero studio layer:
   1. two softbox lights framing the scene (left + right)
   2. four animated folded-paper collage characters:
      - left: photographer (boy shooting with a camera)
      - center-left: developer (coding on a laptop)
      - center-right: video editor (cutting on a timeline laptop)
      - right: strategist/writer (scripting & strategy) */

const FILTERS = `
  <filter id="hs-cutout" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
    <feComponentTransfer><feFuncA type="linear" slope="9" intercept="-3.2"/></feComponentTransfer>
  </filter>
  <filter id="hs-grain" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="1" seed="12" result="g"/>
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.28  0 0 0 0 0.11  0 0 0 0 0.05  0.55 0 0 0 -0.14" result="ga"/>
    <feComposite in="ga" in2="SourceGraphic" operator="in" result="gc"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gc"/></feMerge>
  </filter>
  <filter id="hs-shadow" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
    <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#3a1206" flood-opacity="0.24"/>
  </filter>
`;

function Softbox({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      className={`hero-softbox hero-softbox--${side}`}
      viewBox="0 0 260 640"
      preserveAspectRatio="xMidYMax meet"
      focusable="false"
    >
      <defs dangerouslySetInnerHTML={{ __html: FILTERS }} />
      <g filter="url(#hs-grain)">
        {/* tripod */}
        <polygon points="126,632 136,632 136,330 126,330" fill="#8E8D80" />
        <polygon points="128,560 140,560 96,632 84,632" fill="#8E8D80" />
        <polygon points="126,560 138,560 184,632 172,632" fill="#8E8D80" />
        {/* housing + diffuser */}
        <g filter="url(#hs-shadow)">
          <polygon points="34,148 152,124 152,330 34,304" fill="#2B2B28" />
          <polygon points="152,124 214,150 214,304 152,330" fill="#F1EFAC" />
        </g>
        {/* light rays */}
        <g className="hs-rays" stroke="#F1EFAC" strokeWidth="9" strokeLinecap="round">
          <line x1="232" y1="176" x2="252" y2="164" />
          <line x1="236" y1="228" x2="256" y2="228" />
          <line x1="232" y1="280" x2="252" y2="292" />
        </g>
      </g>
    </svg>
  );
}

export default function HeroStudioOverlay() {
  return (
    <div className="hero-studio-layer" aria-hidden="true">
      <Softbox side="left" />
      <Softbox side="right" />

      {/* ===================== BOY — shooting with a camera ===================== */}
      <div className="hero-studio-char hero-studio-char--boy" data-hs="boy">
        <svg viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" focusable="false">
          <defs dangerouslySetInnerHTML={{ __html: FILTERS }} />
          <g data-hs="boy-body">
            <image
              href="/media/char-boy.png"
              width="1024"
              height="1536"
              preserveAspectRatio="xMidYMid meet"
              filter="url(#hs-cutout)"
            />
          </g>
          <g data-hs="boy-flash" filter="url(#hs-grain)">
            <polygon
              points="760,120 778,214 868,180 806,256 868,330 778,300 760,392 742,300 652,330 714,256 652,180 742,214"
              fill="#EEEEEE"
            />
            <polygon
              points="760,176 770,232 826,214 792,256 826,298 770,280 760,336 750,280 694,298 728,256 694,214 750,232"
              fill="#F1EFAC"
            />
          </g>
          <g data-hs="boy-shot" filter="url(#hs-grain)">
            <polygon points="690,60 836,48 848,196 702,208" fill="#EEEEEE" />
            <polygon points="708,80 822,71 830,156 716,165" fill="#1D1D1B" />
            <polygon points="724,98 800,91 803,128 727,135" fill="#F1EFAC" />
          </g>
        </svg>
      </div>

      {/* ===================== DEV — coding & building on laptop ===================== */}
      <div className="hero-studio-char hero-studio-char--dev" data-hs="dev">
        <svg viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" focusable="false">
          <defs dangerouslySetInnerHTML={{ __html: FILTERS }} />
          <g data-hs="dev-body">
            <image
              href="/media/char-dev.png"
              width="1024"
              height="1536"
              preserveAspectRatio="xMidYMid meet"
              filter="url(#hs-cutout)"
            />
          </g>
          {/* floating code / terminal card */}
          <g data-hs="dev-terminal" filter="url(#hs-grain)">
            <g transform="rotate(-5 820 260)">
              <polygon points="696,158 944,158 944,358 696,358" fill="#2B2B28" />
              <polygon points="696,158 944,158 944,186 696,186" fill="#F1EFAC" />
              <circle cx="718" cy="172" r="5" fill="#1D1D1B" />
              <circle cx="736" cy="172" r="5" fill="#8E8D80" />
              <rect data-hs="dev-code-line" x="720" y="210" width="142" height="12" fill="#F1EFAC" />
              <rect data-hs="dev-code-line" x="742" y="238" width="166" height="12" fill="#EEEEEE" />
              <rect data-hs="dev-code-line" x="742" y="266" width="118" height="12" fill="#8E8D80" />
              <rect data-hs="dev-code-line" x="720" y="294" width="154" height="12" fill="#F1EFAC" />
              <rect data-hs="dev-code-line" x="720" y="322" width="92" height="12" fill="#EEEEEE" />
            </g>
          </g>
          {/* build / deploy success badge */}
          <g data-hs="dev-badge" filter="url(#hs-grain)">
            <polygon points="750,48 874,40 882,134 758,142" fill="#EEEEEE" />
            <polygon points="772,72 856,66 858,92 774,98" fill="#1D1D1B" />
            <polygon points="774,108 834,104 836,122 776,126" fill="#8E8D80" />
          </g>
        </svg>
      </div>

      {/* ===================== EDITOR — cutting video on laptop ===================== */}
      <div className="hero-studio-char hero-studio-char--editor" data-hs="editor">
        <svg viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" focusable="false">
          <defs dangerouslySetInnerHTML={{ __html: FILTERS }} />
          <g data-hs="editor-body">
            <image
              href="/media/char-editor.png"
              width="1024"
              height="1536"
              preserveAspectRatio="xMidYMid meet"
              filter="url(#hs-cutout)"
            />
          </g>
          {/* floating timeline & cut-track card */}
          <g data-hs="editor-timeline" filter="url(#hs-grain)">
            <g transform="rotate(5 204 250)">
              <polygon points="78,150 330,150 330,348 78,348" fill="#2B2B28" />
              <polygon points="78,150 330,150 330,178 78,178" fill="#8E8D80" />
              {/* clip blocks on 3 tracks */}
              <rect data-hs="editor-clip" x="98" y="198" width="92" height="28" fill="#F1EFAC" />
              <rect data-hs="editor-clip" x="198" y="198" width="110" height="28" fill="#EEEEEE" />
              <rect data-hs="editor-clip" x="116" y="238" width="134" height="28" fill="#8E8D80" />
              <rect data-hs="editor-clip" x="98" y="278" width="76" height="24" fill="#EEEEEE" />
              <rect data-hs="editor-clip" x="182" y="278" width="126" height="24" fill="#F1EFAC" />
              {/* scrubbing playhead */}
              <g data-hs="editor-playhead">
                <rect x="106" y="186" width="5" height="142" fill="#EEEEEE" />
                <polygon points="98,180 119,180 108.5,194" fill="#F1EFAC" />
              </g>
            </g>
          </g>
          {/* play / render card */}
          <g data-hs="editor-play" filter="url(#hs-grain)">
            <polygon points="122,42 246,34 254,132 130,140" fill="#F1EFAC" />
            <polygon points="168,62 218,86 168,112" fill="#1D1D1B" />
          </g>
        </svg>
      </div>

      {/* ===================== GIRL — writing scripts & strategy ===================== */}
      <div className="hero-studio-char hero-studio-char--girl" data-hs="girl">
        <svg viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" focusable="false">
          <defs dangerouslySetInnerHTML={{ __html: FILTERS }} />
          <g data-hs="girl-body">
            <image
              href="/media/char-girl.png"
              width="1024"
              height="1536"
              preserveAspectRatio="xMidYMid meet"
              filter="url(#hs-cutout)"
            />
          </g>
          <g data-hs="girl-sheet" filter="url(#hs-grain)">
            <g transform="rotate(-6 190 250)">
              <polygon points="86,150 300,150 300,348 86,348" fill="#2B2B28" />
              <polygon points="86,150 300,150 300,172 86,172" fill="#F1EFAC" />
              <rect data-hs="girl-line" x="108" y="196" width="160" height="12" fill="#EEEEEE" />
              <rect data-hs="girl-line" x="108" y="224" width="176" height="12" fill="#EEEEEE" />
              <rect data-hs="girl-line" x="108" y="252" width="128" height="12" fill="#8E8D80" />
              <rect data-hs="girl-line" x="108" y="280" width="164" height="12" fill="#EEEEEE" />
              <rect data-hs="girl-line" x="108" y="308" width="96" height="12" fill="#F1EFAC" />
            </g>
          </g>
          <g data-hs="girl-bulb" filter="url(#hs-grain)">
            <polygon points="190,30 228,48 244,92 228,132 190,146 152,132 136,92 152,48" fill="#F1EFAC" />
            <polygon points="172,140 208,140 204,172 176,172" fill="#2B2B28" />
            <g stroke="#F1EFAC" strokeWidth="12" strokeLinecap="round">
              <line x1="190" y1="-10" x2="190" y2="-36" />
              <line x1="104" y1="26" x2="82" y2="6" />
              <line x1="276" y1="26" x2="298" y2="6" />
            </g>
          </g>
          <g data-hs="girl-note" filter="url(#hs-grain)">
            <polygon points="726,286 862,276 870,412 734,422" fill="#EEEEEE" />
            <polygon points="748,318 836,311 836,326 748,333" fill="#1D1D1B" />
            <polygon points="748,350 812,345 812,360 748,365" fill="#8E8D80" />
          </g>
          <g data-hs="girl-note" filter="url(#hs-grain)">
            <polygon points="770,452 906,444 912,578 776,586" fill="#F1EFAC" />
            <polygon points="792,484 880,478 880,493 792,499" fill="#1D1D1B" />
            <polygon points="792,516 858,512 858,527 792,531" fill="#2B2B28" />
          </g>
        </svg>
      </div>
    </div>
  );
}
