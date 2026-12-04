import '../styles/page.css';

const copyrightNotices = [
  {
    category: '1. All authors employed by the US Government',
    code: 'U.S. Government work not protected by U.S. copyright',
  },
  {
    category: '2. All authors employed by a Crown government (UK, Canada, Australia)',
    code: '979-8-3195-0216-2/27/$31.00 ©2027 Crown',
  },
  {
    category: '3. All authors employed by the European Union',
    code: '979-8-3195-0216-2/27/$31.00 ©2027 European Union',
  },
  {
    category: '4. All other papers',
    code: '979-8-3195-0216-2/27/$31.00 ©2027 IEEE',
  },
];

const mandatoryFiles = [
  {
    no: '1',
    file: 'Final IEEE PDF eXpress-compliant manuscript',
    filename: 'PaperID_main_file.pdf',
  },
  {
    no: '2',
    file: 'Final CRM (from which IEEE PDF eXpress-compliant manuscript has been generated)',
    filename: 'PaperID_main_file.doc / PaperID_main_file.tex',
  },
  {
    no: '3',
    file: 'Plagiarism / similarity-check report',
    filename: 'PaperID_plagcheck.pdf',
  },
];

const codeBoxStyle = {
  display: 'inline-block',
  background: '#eef3fb',
  border: '1px solid #c6d8f0',
  color: '#0a2540',
  fontFamily: 'monospace',
  fontSize: '13.5px',
  fontWeight: 600,
  padding: '4px 10px',
  borderRadius: '5px',
};

const alertBoxStyle = (borderColor, bgColor) => ({
  marginTop: 18,
  padding: '14px 18px',
  borderRadius: '8px',
  borderLeft: `4px solid ${borderColor}`,
  background: bgColor,
  fontSize: '14.5px',
  lineHeight: 1.7,
  color: '#333',
});

export default function CameraReadySubmission() {
  return (
    <div className="page-wrapper">
      <style>{`
        .crs-hero-inner {
          max-width: 1100px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          align-items: center;
          gap: 36px;
          text-align: left;
        }
        .crs-hero-copy p {
          text-align: left;
          margin: 0;
          max-width: 580px;
        }
        .crs-hero-visual {
          width: 100%;
          display: flex;
          justify-content: center;
          perspective: 900px;
        }
        .crs-screen-shell {
          position: relative;
          width: 100%;
          max-width: 320px;
          border-radius: 13px;
          overflow: hidden;
          transform: rotateY(-7deg) rotateX(2.5deg);
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease;
          box-shadow:
            14px 18px 38px rgba(0, 0, 0, 0.52),
            0 0 0 1px rgba(125, 211, 252, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.14);
          background: #040d1c;
        }
        .crs-hero-visual:hover .crs-screen-shell {
          transform: rotateY(0deg) rotateX(0deg) scale(1.02);
          box-shadow:
            0 18px 42px rgba(0, 0, 0, 0.58),
            0 0 0 1px rgba(56, 189, 248, 0.45),
            0 0 26px rgba(46, 111, 212, 0.25);
        }
        .crs-screen-glare {
          position: absolute;
          inset: -40% -60%;
          background: linear-gradient(
            112deg,
            transparent 40%,
            rgba(255, 255, 255, 0.09) 48%,
            rgba(186, 230, 253, 0.14) 50%,
            transparent 58%
          );
          pointer-events: none;
          animation: crsGlareSweep 8s ease-in-out infinite;
          z-index: 2;
        }
        .crs-anim-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Synchronized 8s real-time verification sequence */
        .crs-progress-bar {
          transform-origin: 0px 24px;
          animation: crsTopProgress 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .crs-brackets {
          transform-origin: 96px 128px;
          animation: crsFocusSnap 8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .crs-shutter-flash {
          animation: crsCameraFlash 8s ease-out infinite;
        }
        .crs-scan-beam {
          animation: crsScanSweep 8s cubic-bezier(0.37, 0, 0.63, 1) infinite;
        }
        .crs-copyright-glow {
          animation: crsCopyrightVerify 8s ease-in-out infinite;
        }
        .crs-check-1 {
          stroke-dasharray: 16;
          animation: crsCheckDraw1 8s ease-out infinite;
        }
        .crs-check-2 {
          stroke-dasharray: 16;
          animation: crsCheckDraw2 8s ease-out infinite;
        }
        .crs-check-3 {
          stroke-dasharray: 16;
          animation: crsCheckDraw3 8s ease-out infinite;
        }
        .crs-row-1 { animation: crsRowActive1 8s ease-out infinite; }
        .crs-row-2 { animation: crsRowActive2 8s ease-out infinite; }
        .crs-row-3 { animation: crsRowActive3 8s ease-out infinite; }
        .crs-sim-fill {
          transform-origin: 186px 146px;
          animation: crsSimMeter 8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .crs-upload-fill {
          transform-origin: 186px 180px;
          animation: crsUploadBar 8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .crs-file-1 { animation: crsFilePack1 8s ease-out infinite; }
        .crs-file-2 { animation: crsFilePack2 8s ease-out infinite; }
        .crs-file-3 { animation: crsFilePack3 8s ease-out infinite; }
        .crs-stamp {
          transform-origin: 96px 126px;
          animation: crsStampImpact 8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .crs-live-dot {
          animation: crsDotPulse 1.4s ease-in-out infinite;
        }

        @keyframes crsGlareSweep {
          0%, 100% { transform: translateX(-35%) translateY(-10%); opacity: 0.4; }
          50% { transform: translateX(35%) translateY(10%); opacity: 0.85; }
        }
        @keyframes crsDotPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes crsTopProgress {
          0% { transform: scaleX(0.02); opacity: 0.9; }
          25% { transform: scaleX(0.32); }
          58% { transform: scaleX(0.68); }
          84% { transform: scaleX(1); opacity: 1; }
          95% { transform: scaleX(1); opacity: 1; }
          100% { transform: scaleX(0.02); opacity: 0; }
        }
        @keyframes crsFocusSnap {
          0%, 4% { transform: scale(1.12); opacity: 0.4; }
          10%, 78% { transform: scale(1); opacity: 1; }
          92%, 100% { transform: scale(1.06); opacity: 0.5; }
        }
        @keyframes crsCameraFlash {
          0%, 9% { opacity: 0; }
          11% { opacity: 0.65; }
          16%, 100% { opacity: 0; }
        }
        @keyframes crsScanSweep {
          0%, 11% { transform: translateY(0px); opacity: 0; }
          14% { transform: translateY(0px); opacity: 0.95; }
          34% { transform: translateY(144px); opacity: 0.95; }
          38%, 100% { transform: translateY(144px); opacity: 0; }
        }
        @keyframes crsCopyrightVerify {
          0%, 34% { stroke: #cbd5e1; fill: #fff7e6; }
          40%, 94% { stroke: #22c55e; fill: #ecfdf5; }
          100% { stroke: #cbd5e1; fill: #fff7e6; }
        }
        @keyframes crsRowActive1 {
          0%, 24% { opacity: 0.42; }
          28%, 94% { opacity: 1; }
          100% { opacity: 0.42; }
        }
        @keyframes crsRowActive2 {
          0%, 36% { opacity: 0.42; }
          40%, 94% { opacity: 1; }
          100% { opacity: 0.42; }
        }
        @keyframes crsRowActive3 {
          0%, 48% { opacity: 0.42; }
          52%, 94% { opacity: 1; }
          100% { opacity: 0.42; }
        }
        @keyframes crsCheckDraw1 {
          0%, 25% { stroke-dashoffset: 16; }
          31%, 94% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 16; }
        }
        @keyframes crsCheckDraw2 {
          0%, 37% { stroke-dashoffset: 16; }
          43%, 94% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 16; }
        }
        @keyframes crsCheckDraw3 {
          0%, 49% { stroke-dashoffset: 16; }
          55%, 94% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 16; }
        }
        @keyframes crsSimMeter {
          0%, 48% { transform: scaleX(0); }
          58%, 94% { transform: scaleX(1); }
          100% { transform: scaleX(0); }
        }
        @keyframes crsUploadBar {
          0%, 58% { transform: scaleX(0); }
          80%, 94% { transform: scaleX(1); }
          100% { transform: scaleX(0); }
        }
        @keyframes crsFilePack1 {
          0%, 58% { opacity: 0.45; transform: translateY(4px); }
          64%, 94% { opacity: 1; transform: translateY(0px); }
          100% { opacity: 0.45; transform: translateY(4px); }
        }
        @keyframes crsFilePack2 {
          0%, 65% { opacity: 0.45; transform: translateY(4px); }
          71%, 94% { opacity: 1; transform: translateY(0px); }
          100% { opacity: 0.45; transform: translateY(4px); }
        }
        @keyframes crsFilePack3 {
          0%, 72% { opacity: 0.45; transform: translateY(4px); }
          78%, 94% { opacity: 1; transform: translateY(0px); }
          100% { opacity: 0.45; transform: translateY(4px); }
        }
        @keyframes crsStampImpact {
          0%, 79% { opacity: 0; transform: scale(1.35) rotate(-8deg); }
          83% { opacity: 1; transform: scale(0.95) rotate(-8deg); }
          86%, 94% { opacity: 1; transform: scale(1) rotate(-8deg); }
          100% { opacity: 0; transform: scale(1.1) rotate(-8deg); }
        }

        @media (max-width: 900px) {
          .crs-hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 24px;
          }
          .crs-hero-copy p {
            text-align: center;
            margin: 0 auto;
          }
          .crs-hero-visual {
            max-width: 310px;
            margin: 0 auto;
          }
          .crs-screen-shell {
            transform: rotateY(0deg) rotateX(0deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .crs-screen-shell {
            transform: none !important;
          }
          .crs-screen-glare,
          .crs-progress-bar,
          .crs-brackets,
          .crs-shutter-flash,
          .crs-scan-beam,
          .crs-copyright-glow,
          .crs-check-1,
          .crs-check-2,
          .crs-check-3,
          .crs-row-1,
          .crs-row-2,
          .crs-row-3,
          .crs-sim-fill,
          .crs-upload-fill,
          .crs-file-1,
          .crs-file-2,
          .crs-file-3,
          .crs-stamp,
          .crs-live-dot {
            animation: none !important;
            opacity: 1 !important;
            stroke-dashoffset: 0 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <div className="page-hero">
        <div className="page-hero-inner crs-hero-inner">
          <div className="crs-hero-copy">
            <span className="page-tag">AICARE 2027</span>
            <h1>Camera Ready Submission</h1>
            <p style={{ color: '#f5b83d' }}>
              Instructions and guidelines for submitting the final camera-ready manuscript, copyright clearance, and similarity check report.
            </p>
          </div>

          <div className="crs-hero-visual" aria-label="Interactive screen preview of camera-ready verification">
            <div className="crs-screen-shell">
              <div className="crs-screen-glare" />
              <svg
                className="crs-anim-svg"
                viewBox="0 0 320 278"
                role="img"
                aria-label="Live verification screen showing camera scan of an IEEE two-column paper, PDF eXpress 72836X checks, similarity meter under 15 percent, and three mandatory CMT files"
              >
                <defs>
                  <linearGradient id="crsScreenBg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#07152b" />
                    <stop offset="100%" stopColor="#030b18" />
                  </linearGradient>
                  <linearGradient id="crsDocGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#eef4fc" />
                  </linearGradient>
                  <linearGradient id="crsScanGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="crsScanGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.28" />
                  </linearGradient>
                  <pattern id="crsGrid" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="0.7" fill="rgba(148, 197, 255, 0.14)" />
                  </pattern>
                </defs>

                {/* Screen Background & Grid */}
                <rect x="0" y="0" width="320" height="278" fill="url(#crsScreenBg)" />
                <rect x="0" y="24" width="320" height="254" fill="url(#crsGrid)" />

                {/* Top App Window Bar */}
                <rect x="0" y="0" width="320" height="24" fill="#0b1f3d" />
                <circle cx="14" cy="12" r="3.4" fill="#ef4444" />
                <circle cx="25" cy="12" r="3.4" fill="#f59e0b" />
                <circle cx="36" cy="12" r="3.4" fill="#22c55e" />
                <text x="52" y="15" fontSize="8.5" fontWeight="700" fill="#cbd5e1" fontFamily="monospace">
                  PDF eXpress • ID 72836X
                </text>
                <circle className="crs-live-dot" cx="272" cy="12" r="2.8" fill="#22c55e" />
                <text x="279" y="14.8" fontSize="7.5" fontWeight="700" fill="#6ee7b7" fontFamily="sans-serif">
                  LIVE
                </text>

                {/* Live Progress Hairline under Window Bar */}
                <rect x="0" y="23" width="320" height="2" fill="rgba(56, 189, 248, 0.16)" />
                <rect className="crs-progress-bar" x="0" y="23" width="320" height="2" fill="#38bdf8" />

                {/* LEFT VIEWPORT: Manuscript Camera & Laser Scan */}
                <g className="crs-brackets" stroke="#f5b83d" strokeWidth="2" fill="none" strokeLinecap="round">
                  <path d="M22 50 L22 38 L34 38" />
                  <path d="M158 38 L170 38 L170 50" />
                  <path d="M22 200 L22 212 L34 212" />
                  <path d="M158 212 L170 212 L170 200" />
                </g>

                {/* 2-Column IEEE Paper */}
                <rect x="34" y="48" width="128" height="158" rx="6" fill="rgba(0,0,0,0.4)" />
                <rect x="30" y="44" width="128" height="158" rx="6" fill="url(#crsDocGrad)" stroke="#cbd5e1" strokeWidth="1" />

                {/* Paper Title & Authors */}
                <rect x="44" y="54" width="100" height="6" rx="2.5" fill="#0a2540" />
                <rect x="56" y="63" width="76" height="4" rx="2" fill="#2e6fd4" opacity="0.85" />
                <line x1="40" y1="73" x2="148" y2="73" stroke="#dbeafe" strokeWidth="1" />

                {/* Left Column */}
                <rect x="40" y="80" width="46" height="3.8" rx="1.5" fill="#1a4a8a" />
                <rect x="40" y="88" width="49" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="94" width="44" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="100" width="49" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="106" width="40" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="116" width="49" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="122" width="45" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="128" width="47" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="134" width="38" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="144" width="49" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="150" width="42" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="40" y="156" width="46" height="2.8" rx="1.2" fill="#94a3b8" />

                {/* Right Column Chart */}
                <rect x="97" y="80" width="51" height="34" rx="3" fill="#e0edff" stroke="#93c5fd" strokeWidth="0.9" />
                <polyline
                  points="102,107 112,97 121,102 132,89 143,94"
                  fill="none"
                  stroke="#0056b3"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="112" cy="97" r="1.8" fill="#e8a020" />
                <circle cx="132" cy="89" r="1.8" fill="#e8a020" />

                <rect x="97" y="120" width="51" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="97" y="126" width="44" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="97" y="132" width="51" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="97" y="138" width="47" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="97" y="148" width="51" height="2.8" rx="1.2" fill="#94a3b8" />
                <rect x="97" y="154" width="40" height="2.8" rx="1.2" fill="#94a3b8" />

                {/* Page 1 Copyright Bar */}
                <rect
                  className="crs-copyright-glow"
                  x="38"
                  y="174"
                  width="112"
                  height="15"
                  rx="3"
                  fill="#fff7e6"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <text x="94" y="184" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#065f46" fontFamily="monospace">
                  979-8-3195-0216-2 ©2027 IEEE
                </text>

                {/* Camera Shutter Flash Overlay */}
                <rect className="crs-shutter-flash" x="30" y="44" width="128" height="158" rx="6" fill="#ffffff" />

                {/* Laser Scan Beam */}
                <g className="crs-scan-beam">
                  <rect x="26" y="34" width="136" height="16" fill="url(#crsScanGlow)" />
                  <rect x="26" y="48" width="136" height="2.5" rx="1.2" fill="url(#crsScanGrad)" />
                </g>

                {/* Stamp Seal Impact */}
                <g className="crs-stamp">
                  <rect x="46" y="108" width="100" height="34" rx="5" fill="rgba(6, 78, 59, 0.9)" stroke="#34d399" strokeWidth="1.8" />
                  <text x="96" y="123" textAnchor="middle" fontSize="8.8" fontWeight="800" letterSpacing="0.8" fill="#6ee7b7" fontFamily="sans-serif">
                    CAMERA READY
                  </text>
                  <text x="96" y="134" textAnchor="middle" fontSize="7" fontWeight="700" fill="#d1fae5" fontFamily="sans-serif">
                    VERIFIED ✓
                  </text>
                </g>

                {/* RIGHT TELEMETRY PANEL INSIDE SCREEN */}
                <rect x="176" y="38" width="132" height="168" rx="8" fill="rgba(12, 34, 68, 0.72)" stroke="rgba(148, 197, 255, 0.2)" strokeWidth="1" />
                <text x="186" y="53" fontSize="7.5" fontWeight="700" letterSpacing="0.8" fill="#7dd3fc" fontFamily="sans-serif">
                  VALIDATION CHECKS
                </text>

                {/* Check Row 1 */}
                <g className="crs-row-1">
                  <rect x="185" y="61" width="114" height="24" rx="5" fill="rgba(15, 45, 92, 0.85)" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="0.9" />
                  <circle cx="197" cy="73" r="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="1.1" />
                  <path className="crs-check-1" d="M194 73 L196.3 75.3 L200.5 70.6" fill="none" stroke="#4ade80" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="208" y="72" fontSize="7.8" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">IEEE Format</text>
                  <text x="208" y="80" fontSize="6.5" fill="#93c5fd" fontFamily="sans-serif">6 Pages • Fonts OK</text>
                </g>

                {/* Check Row 2 */}
                <g className="crs-row-2">
                  <rect x="185" y="90" width="114" height="24" rx="5" fill="rgba(15, 45, 92, 0.85)" stroke="rgba(245, 184, 61, 0.3)" strokeWidth="0.9" />
                  <circle cx="197" cy="102" r="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="1.1" />
                  <path className="crs-check-2" d="M194 102 L196.3 104.3 L200.5 99.6" fill="none" stroke="#4ade80" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="208" y="101" fontSize="7.8" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">Copyright Code</text>
                  <text x="208" y="109" fontSize="6.5" fill="#fde68a" fontFamily="sans-serif">©2027 IEEE Matched</text>
                </g>

                {/* Check Row 3: Similarity Bar */}
                <g className="crs-row-3">
                  <rect x="185" y="119" width="114" height="35" rx="5" fill="rgba(15, 45, 92, 0.85)" stroke="rgba(52, 211, 153, 0.3)" strokeWidth="0.9" />
                  <circle cx="197" cy="131" r="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="1.1" />
                  <path className="crs-check-3" d="M194 131 L196.3 133.3 L200.5 128.6" fill="none" stroke="#4ade80" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="208" y="133.5" fontSize="7.8" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">Similarity: 9%</text>
                  <rect x="193" y="144" width="98" height="4.5" rx="2.2" fill="rgba(255,255,255,0.12)" />
                  <rect className="crs-sim-fill" x="193" y="144" width="38" height="4.5" rx="2.2" fill="#34d399" />
                </g>

                {/* CMT Upload Bar */}
                <text x="186" y="170" fontSize="7" fontWeight="700" letterSpacing="0.7" fill="#cbd5e1" fontFamily="sans-serif">
                  CMT PACKAGE UPLOAD
                </text>
                <rect x="186" y="177" width="112" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
                <rect className="crs-upload-fill" x="186" y="177" width="112" height="5" rx="2.5" fill="#38bdf8" />
                <text x="186" y="194" fontSize="6.6" fill="#94a3b8" fontFamily="monospace">
                  Due: 10 Feb 2027
                </text>

                {/* BOTTOM DOCK: 3 Mandatory Files */}
                <line x1="14" y1="220" x2="306" y2="220" stroke="rgba(148,197,255,0.18)" strokeWidth="1" />
                <g className="crs-file-1">
                  <rect x="14" y="229" width="92" height="36" rx="6" fill="#0d2850" stroke="#38bdf8" strokeWidth="1.2" />
                  <text x="60" y="244" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff" fontFamily="monospace">
                    _main_file.pdf
                  </text>
                  <text x="60" y="256" textAnchor="middle" fontSize="6.7" fill="#7dd3fc" fontFamily="sans-serif">
                    PDF eXpress ✓
                  </text>
                </g>

                <g className="crs-file-2">
                  <rect x="114" y="229" width="92" height="36" rx="6" fill="#0d2850" stroke="#f5b83d" strokeWidth="1.2" />
                  <text x="160" y="244" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff" fontFamily="monospace">
                    .doc / .tex
                  </text>
                  <text x="160" y="256" textAnchor="middle" fontSize="6.7" fill="#fde68a" fontFamily="sans-serif">
                    Source CRM ✓
                  </text>
                </g>

                <g className="crs-file-3">
                  <rect x="214" y="229" width="92" height="36" rx="6" fill="#0d2850" stroke="#34d399" strokeWidth="1.2" />
                  <text x="260" y="244" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff" fontFamily="monospace">
                    _plagcheck.pdf
                  </text>
                  <text x="260" y="256" textAnchor="middle" fontSize="6.7" fill="#6ee7b7" fontFamily="sans-serif">
                    &lt;15% Report ✓
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="page-body">

        {/* IMPORTANT ANNOUNCEMENT */}
        <div className="page-card" style={{ borderTop: '4px solid #e63946' }}>
          <h2 style={{ color: '#e63946' }}>Important Announcement</h2>
          <p>
            Authors of all accepted papers must submit their final camera-ready manuscripts, and provide the plagiarism/similarity check report by{' '}
            <strong style={{ color: '#e63946' }}>10 February 2027</strong>.
          </p>

          <div style={alertBoxStyle('#e63946', '#fff5f5')}>
            <strong>Mandatory Requirement:</strong> Two separate PDF files and one Word file (or LaTeX) must be submitted with the prescribed filenames. Incomplete, incorrectly formatted, or late submissions may prevent inclusion in the final conference proceedings and forwarding for publication consideration in IEEE Xplore.
          </div>

          <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              className="page-btn"
              href="https://cmt3.research.microsoft.com/AICARE2027/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ➤ Submit via Microsoft CMT
            </a>
            <a
              className="page-btn outline"
              href="https://ieee-pdf-express.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginLeft: 0 }}
            >
              IEEE PDF eXpress (ID: 72836X) →
            </a>
          </div>
        </div>

        {/* STEP 1 */}
        <div className="page-card">
          <h2>Step 1: Prepare the Final Camera-Ready Manuscript</h2>
          <p>
            Authors must review the comments available in their Microsoft CMT account and incorporate all necessary corrections. The final paper must satisfy the following requirements:
          </p>

          <ul className="page-list">
            <li>
              <strong>Strictly follow the official IEEE Conference Paper Template (Microsoft Word or LaTeX):</strong>
              <ul className="page-list" style={{ marginTop: 8 }}>
                <li>i) Comply with the AICARE 2027 page limit of <strong>6 pages</strong>, including references.</li>
                <li>ii) Verify the paper title, author names, affiliations, email addresses, figures, tables, equations, and references.</li>
                <li>iii) Ensure that the title and author details match the information recorded in CMT and the IEEE copyright form.</li>
                <li>iv) Remove all sample text and template instructions; proofread the manuscript for language, formatting, and technical errors.</li>
              </ul>
            </li>
            <li>Follow IEEE publication ethics, originality, and citation requirements.</li>
          </ul>

          <div style={{ marginTop: 18 }}>
            <a
              className="page-btn"
              href="https://www.ieee.org/conferences/publishing/templates.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Official IEEE Templates →
            </a>
          </div>

          <div style={alertBoxStyle('#e8a020', '#fffaf0')}>
            <strong>Important:</strong> Compliance with the IEEE-recommended template is strictly the author’s responsibility.
          </div>
        </div>

        {/* STEP 2 */}
        <div className="page-card">
          <h2>Step 2: Validate the PDF Using IEEE PDF eXpress</h2>
          <p>
            Each author must convert or validate the final manuscript through <strong>IEEE PDF eXpress</strong> before uploading the camera-ready PDF to Microsoft CMT.
          </p>

          <div
            style={{
              marginTop: 16,
              padding: '16px 20px',
              background: '#eef3fb',
              border: '1px solid #c6d8f0',
              borderRadius: '8px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 32px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: '13px', color: '#555', fontWeight: 600 }}>IEEE PDF eXpress Portal</div>
              <a
                href="https://ieee-pdf-express.org/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#0056b3', fontWeight: 700, fontSize: '15px', textDecoration: 'underline' }}
              >
                https://ieee-pdf-express.org/
              </a>
            </div>
            <div>
              <div style={{ fontSize: '13px', color: '#555', fontWeight: 600 }}>AICARE 2027 Conference ID</div>
              <span style={{ ...codeBoxStyle, fontSize: '16px', background: '#fff', color: '#0056b3' }}>
                72836X
              </span>
            </div>
          </div>

          <h3 style={{ color: '#1a4a8a', marginTop: 22, marginBottom: 8, fontSize: '16px' }}>
            For First-Time Users
          </h3>
          <ul className="page-list">
            <li>i) Open the IEEE PDF eXpress website and create an account.</li>
            <li>ii) Enter Conference ID <strong>72836X</strong>, your email address, and a password; complete registration.</li>
            <li>iii) Log in, choose <strong>Submit New Title</strong>, and enter the exact title of your accepted paper.</li>
            <li>iv) Submit a PDF for checking or source files for conversion, as appropriate.</li>
            <li>v) Review the compatibility result. Correct any reported errors and resubmit until the final PDF passes validation.</li>
            <li>vi) Download the validated PDF and verify that its contents and appearance are correct.</li>
            <li>vii) Select <strong>Approve for Collection</strong> if this action is offered in your PDF eXpress account.</li>
          </ul>

          <h3 style={{ color: '#1a4a8a', marginTop: 22, marginBottom: 8, fontSize: '16px' }}>
            For Returning Users
          </h3>
          <p>
            Log in using your existing IEEE PDF eXpress credentials, associate the submission with AICARE 2027 using Conference ID <strong>72836X</strong>, and complete the same validation process.
          </p>

          <div style={alertBoxStyle('#0056b3', '#f4f8ff')}>
            <ul className="page-list" style={{ marginTop: 0 }}>
              <li>Only an IEEE PDF eXpress-compliant final PDF should be submitted.</li>
              <li>Any change made to the PDF after validation requires a fresh PDF eXpress check.</li>
              <li>PDF eXpress validation is not a substitute for uploading the camera-ready files in CMT.</li>
              <li>
                PDF eXpress support:{' '}
                <a href="mailto:PDFSupport@ieee.org" style={{ color: '#0056b3', fontWeight: 600 }}>
                  PDFSupport@ieee.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* STEP 3 */}
        <div className="page-card">
          <h2>Step 3: Author Registration and IEEE Copyright Clearance Notices</h2>
          <p>
            At least one author of each accepted paper must complete the applicable Full Author Registration and present the paper at AICARE 2027 for consideration for inclusion in IEEE Xplore. Each registration is intended for one attendee only, and a participation/presentation certificate, where issued, is provided only to the registered attendee. Co-authors who also wish to attend and receive a certificate must register separately under the appropriate registration category.
          </p>

          <h3 style={{ color: '#1a4a8a', marginTop: 22, marginBottom: 8, fontSize: '16px' }}>
            IEEE Copyright Clearance Notices (AICARE 2027)
          </h3>
          <p>
            The final manuscript should have the appropriate copyright clearance code notice at the bottom of its first page. Please refer to the official IEEE LaTeX/Word template:{' '}
            <a
              href="https://www.ieee.org/conferences/publishing/templates.html"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#0056b3', textDecoration: 'underline' }}
            >
              https://www.ieee.org/conferences/publishing/templates.html
            </a>
            .
          </p>
          <p style={{ marginTop: 10 }}>
            Replace the dummy/sample copyright code at the bottom of the first page with the applicable AICARE 2027 code given below:
          </p>

          <div className="reg-table-wrap" style={{ marginTop: 14 }}>
            <table className="reg-table">
              <thead>
                <tr>
                  <th>Author Employment Category</th>
                  <th>Applicable Copyright Clearance Notice</th>
                </tr>
              </thead>
              <tbody>
                {copyrightNotices.map((item) => (
                  <tr key={item.category}>
                    <td style={{ fontWeight: 600, color: '#1a3a6a' }}>{item.category}</td>
                    <td>
                      <code style={codeBoxStyle}>{item.code}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={alertBoxStyle('#e63946', '#fff5f5')}>
            <strong>IMPORTANT:</strong> Authors must select only the copyright notice applicable to their paper, based on the author categories above. Insert it in the manuscript source file before creating and validating the final PDF using IEEE PDF eXpress. Do not modify the PDF after validation; any changes require revalidation.
          </div>
          <p style={{ marginTop: 12 }}>
            The copyright clearance notice is separate from the mandatory IEEE Electronic Copyright Form (eCF) to be completed in Step 4.
          </p>
        </div>

        {/* STEP 4 */}
        <div className="page-card">
          <h2>Step 4: IEEE Electronic Copyright Form (eCF)</h2>
          <p>
            The organizing committee will scrutinize all camera-ready manuscripts and then individually send the copyright form to the authors.
          </p>
        </div>

        {/* STEP 5 */}
        <div className="page-card">
          <h2>Step 5: Prepare the Plagiarism / Similarity Check Report</h2>
          <p>
            Authors must submit a PDF similarity-check report for the final camera-ready manuscript, generated using a recognized service such as <strong>Turnitin</strong> or <strong>iThenticate</strong>.
          </p>

          <ul className="page-list">
            <li>i) The report must correspond to the final camera-ready version, rather than an earlier draft.</li>
            <li>
              ii) The plagiarism should be <strong style={{ color: '#e63946' }}>less than 15%</strong> and{' '}
              <strong style={{ color: '#e63946' }}>not more than 5%</strong> from any particular source of matching.
            </li>
            <li>iii) It should identify the manuscript and show the similarity-check results.</li>
            <li>iv) Authors must resolve improper text overlap, citation deficiencies, or plagiarism concerns before submission.</li>
            <li>v) Save the report in PDF format using the specified filename.</li>
          </ul>

          <div style={alertBoxStyle('#e8a020', '#fffaf0')}>
            A similarity score alone does not establish compliance with IEEE publication ethics; the authors remain responsible for the originality and integrity of the paper.
          </div>
        </div>

        {/* STEP 6 */}
        <div className="page-card">
          <h2>Step 6: Upload THREE Mandatory Files</h2>
          <p>
            For every accepted paper, submit the following <strong>THREE</strong> files. Replace{' '}
            <code style={codeBoxStyle}>PaperID</code> with the actual numeric CMT Paper ID.
          </p>

          <div className="reg-table-wrap" style={{ marginTop: 14 }}>
            <table className="reg-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Required File</th>
                  <th>Mandatory Filename</th>
                </tr>
              </thead>
              <tbody>
                {mandatoryFiles.map((row) => (
                  <tr key={row.no}>
                    <td style={{ fontWeight: 700, color: '#0056b3' }}>{row.no}</td>
                    <td>{row.file}</td>
                    <td>
                      <code style={codeBoxStyle}>{row.filename}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={alertBoxStyle('#0056b3', '#f4f8ff')}>
            <strong>Example for CMT Paper ID 123:</strong>
            <ul className="page-list" style={{ marginTop: 8 }}>
              <li><code style={codeBoxStyle}>123_main_file.pdf</code></li>
              <li><code style={codeBoxStyle}>123_main_file.doc</code> (or <code style={codeBoxStyle}>123_main_file.tex</code>)</li>
              <li><code style={codeBoxStyle}>123_plagcheck.pdf</code></li>
            </ul>
          </div>

          <div style={alertBoxStyle('#e63946', '#fff5f5')}>
            <strong>NOTE ON STEP 6:</strong> All three documents are mandatory, must be legible, and must be supplied as separate files (two PDF files and one Word or LaTeX file). Do not combine the files into one PDF. Use the precise filenames and correct CMT Paper ID. Missing, unreadable, mismatched, or incorrectly named files may make the submission incomplete.
          </div>
        </div>

        {/* STEP 7 */}
        <div className="page-card">
          <h2>Step 7: Submit the Camera-Ready Files through Microsoft CMT</h2>
          <p>
            AICARE 2027 CMT submission portal:{' '}
            <a
              href="https://cmt3.research.microsoft.com/AICARE2027/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#0056b3', fontWeight: 600, textDecoration: 'underline' }}
            >
              https://cmt3.research.microsoft.com/AICARE2027/
            </a>
          </p>

          <ul className="page-list">
            <li>i) Sign in to the Author Console and locate your accepted paper.</li>
            <li>ii) Open its camera-ready submission option.</li>
            <li>iii) Upload all three separately named files (two PDF files and one Word or LaTeX file) listed in Step 6.</li>
            <li>iv) Complete any mandatory submission information and submit the camera-ready package.</li>
            <li>v) Verify that all uploaded files are visible and correspond to the correct paper.</li>
          </ul>

          <div style={{ marginTop: 22 }}>
            <a
              className="page-btn"
              href="https://cmt3.research.microsoft.com/AICARE2027/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ➤ Go to AICARE 2027 CMT Submission Portal
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
