import React, { useState, useEffect, useRef } from "react";
import "./Portfolio.css";
import PROFILE_IMG from "./assets/My_image.jpeg";
import RESUME_IMG from "./assets/photo_resume.jpeg";
import {
  BackdropArt,
  DataAnalyticsArt,
  FullStackArt,
  LogiTrackArt,
  MajdoorHubArt,
  ReactCodeArt,
  TicTacToeArt,
  UiUxArt,
} from "./Placeholders";
import { useInView, usePointerTilt, useReducedMotion, useScrollCssVars } from "./motion";

const RESUME_PDF_URL = `${import.meta.env.BASE_URL}resume.pdf`;

const StarIcon = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <polygon points="6,0 7.5,4.5 12,6 7.5,7.5 6,12 4.5,7.5 0,6 4.5,4.5" />
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const CursorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M5 3l14 8-6.2 1.8L10 19z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const CodeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const LayersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const ChartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const HeadphonesIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const MicIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="22" />
  </svg>
);

const BookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const TerminalIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="6,4 20,12 6,20" />
  </svg>
);

const PauseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
);

/* =====================================================================
   DATA
   ===================================================================== */
const STRIP_ITEMS = [
  { title: "Web Design & Systems", Art: UiUxArt, tone: "tone-1" },
  { title: "UI/UX & Prototyping", Art: UiUxArt, tone: "tone-2" },
  { title: "React & Next.js", Art: ReactCodeArt, tone: "tone-3" },
  { title: "Frontend Architecture", Art: LogiTrackArt, tone: "tone-4" },
  { title: "Full-Stack Systems", Art: FullStackArt, tone: "tone-5" },
  { title: "Mobile Apps (Expo)", Art: MajdoorHubArt, tone: "tone-6" },
  { title: "Data Analysis & SQL", Art: DataAnalyticsArt, tone: "tone-7" },
  { title: "Interactive Experiences", Art: TicTacToeArt, tone: "tone-8" },
];

const FLOATING_CARDS = [
  { title: "LogiTrack", tag: "Our work", Art: LogiTrackArt, slot: "fc-1" },
  { title: "Tic-Tac-Toe", tag: "Our work", Art: TicTacToeArt, slot: "fc-2" },
  { title: "MajdoorHub", tag: "Our work", Art: MajdoorHubArt, slot: "fc-3" },
  { title: "UI/UX Craft", tag: "Design", Art: UiUxArt, slot: "fc-4" },
  { title: "Data Insights", tag: "Analytics", Art: DataAnalyticsArt, slot: "fc-5" },
  { title: "Full Stack", tag: "Systems", Art: FullStackArt, slot: "fc-6" },
];

const PROJECTS = [
  {
    year: "2025",
    name: "LogiTrack",
    stack: "HTML • CSS • JavaScript",
    Art: LogiTrackArt,
    description:
      "A logistics management and shipment tracking web application built with HTML, CSS, and JavaScript, enabling users to monitor deliveries, track shipment status in real time, and manage transportation data through an interactive dashboard.",
  },
  {
    year: "2026",
    name: "Tic-Tac-Toe",
    stack: "Next.js • CSS",
    Art: TicTacToeArt,
    description:
      "An interactive web-based game featuring multiplayer modes and a dynamic, custom-animated background. Crafted with Next.js and CSS for smooth state transitions and responsive gameplay.",
  },
  {
    year: "2026",
    name: "MajdoorHub",
    stack: "React Native • Expo",
    Art: MajdoorHubArt,
    description:
      "An on-demand service booking mobile application built with React Native (Expo), allowing users to hire verified daily-wage laborers (plumbers, electricians, painters) with location-based mapping.",
  },
];

const TILTED_ROW_A = [LogiTrackArt, TicTacToeArt, MajdoorHubArt, UiUxArt, LogiTrackArt, TicTacToeArt];
const TILTED_ROW_B = [ReactCodeArt, DataAnalyticsArt, FullStackArt, MajdoorHubArt, ReactCodeArt, DataAnalyticsArt];

/* =====================================================================
   NAVBAR & AUTO-REEL CONTROLLER
   ===================================================================== */
function Navbar({ isPlaying, onTogglePlay }) {
  const [navTone, setNavTone] = useState("primary");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scenes = document.querySelectorAll(".scene[data-nav-tone]");
      const probeY = window.scrollY + 32;
      let matched = "primary";
      scenes.forEach((el) => {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          matched = el.getAttribute("data-nav-tone") || "primary";
        }
      });
      setNavTone(matched);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav nav--${navTone}${menuOpen ? " nav--open" : ""}`}>
      <div className="nav-scroll-progress" aria-hidden="true" />
      <a href="#intro" className="nav-logo" onClick={() => setMenuOpen(false)}>
        <StarIcon />
        Nandini Patel
      </a>
      <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span className="nav-toggle-bar"></span>
        <span className="nav-toggle-bar"></span>
        <span className="nav-toggle-bar"></span>
      </button>
      <ul className={menuOpen ? "nav-links nav-links--open" : "nav-links"}>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
        <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
        <li>
          <button
            type="button"
            className={`nav-reel-btn ${isPlaying ? "is-playing" : ""}`}
            onClick={() => {
              onTogglePlay();
              setMenuOpen(false);
            }}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
            <span>{isPlaying ? "Pause" : "Lazy Play"}</span>
          </button>
        </li>
        <li>
          <a href={RESUME_PDF_URL} download="Nandini_Patel_Resume.pdf" className="nav-download-btn rim-glow-pill" onClick={() => setMenuOpen(false)}>
            <span className="nav-download-txt">Download Resume</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </li>
        <li><a href="#contact" className="nav-cta rim-glow-pill" onClick={() => setMenuOpen(false)}>Get in touch!</a></li>
      </ul>
    </nav>
  );
}

/* =====================================================================
   SCENE 1 (00:00 - 00:03): OPENING PILL + CENTERED WORDMARK
   ===================================================================== */
function SceneOpening({ onPlayReel }) {
  const [stage, setStage] = useState("pill");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setStage("wordmark"), 950);
    return () => clearTimeout(t);
  }, [reduced]);

  const activeStage = reduced ? "wordmark" : stage;

  return (
    <section
      className={`scene scene-opening scene-opening--${activeStage}`}
      id="intro"
      data-nav-tone="primary"
    >
      <div className="scene-radial-glow" aria-hidden="true" />

      <div className="opening-pill rim-glow-pill">
        <span className="opening-pill-orb">
          <StarIcon />
        </span>
        <span className="opening-pill-label">Developer</span>
      </div>

      <div className="opening-wordmark">
        <div className="wordmark-line">
          <span className="wm-left">Nandini</span>
          <span className="wm-right">Patel</span>
        </div>
        <p className="opening-subtitle">
          Frontend Systems &nbsp;•&nbsp; Full-Stack Craft &nbsp;•&nbsp; Data Analysis
        </p>
        <div className="opening-cta-row">
          <button type="button" className="opening-play-btn rim-glow-pill" onClick={onPlayReel}>
            <PlayIcon />
            <span>Lazy Play</span>
          </button>
          <a href="#about" className="opening-scroll-link">
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 2 (00:03 - 00:06): "where ideas / take shape" + SLIDING CARD + RIBBON
   ===================================================================== */
function SceneWhereIdeas() {
  const [ref, isVisible] = useInView({ threshold: 0.18 });
  const cardTilt = usePointerTilt(6);

  return (
    <section
      ref={ref}
      className={`scene scene-ideas ${isVisible ? "is-visible" : ""}`}
      id="about"
      data-nav-tone="light"
    >
      <div className="ideas-stage">
        <svg className="ideas-ribbon" viewBox="0 0 1100 540" fill="none" aria-hidden="true">
          <path
            d="M-60 90 C 160 220, 290 420, 560 410 C 860 400, 920 120, 1180 180"
            stroke="var(--ribbon-stroke)"
            strokeOpacity="0.24"
            strokeWidth="26"
            strokeLinecap="round"
          />
        </svg>

        <div
          className="ideas-card tilt-surface"
          onMouseMove={cardTilt.onMouseMove}
          onMouseLeave={cardTilt.onMouseLeave}
        >
          <div className="tilt-sheen" aria-hidden="true" />
          <div className="ideas-card-media">
            <img src={PROFILE_IMG} alt="Nandini Patel" />
            <span className="ideas-badge ideas-badge-tl">3rd July 2007</span>
            <span className="ideas-badge ideas-badge-br">India</span>
          </div>
          <div className="ideas-card-meta">
            <div className="ideas-card-name">Hello, I&apos;m Nandini !</div>
            <div className="ideas-card-socials">
              <span>LI: /nandini-patelunique</span>
              <span>IG: @nandini</span>
              <span>GH: /nandini-dev</span>
            </div>
          </div>
        </div>

        <div className="ideas-copy">
          <h2 className="ideas-headline">
            <span className="reveal-mask">
              <span className="reveal-line reveal-delay-1">where ideas</span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-line reveal-delay-2">
                <em>take shape</em>
              </span>
            </span>
          </h2>
          <p className="ideas-bio reveal-fade reveal-delay-3">
            I love crafting seamless frontend experiences, working with backend
            systems, and exploring data. I approach problems in a rational,
            pragmatic way and build clean, functional solutions.
          </p>
          <div className="ideas-actions reveal-fade reveal-delay-4">
            <a
              href="https://www.linkedin.com/in/nandini-patelunique/"
              target="_blank"
              rel="noreferrer"
              className="ideas-linkedin-pill rim-glow-pill"
            >
              <span>/nandini-patelunique</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 3 (00:07 - 00:08): STAGGERED VERTICAL IMAGE PILLAR STRIPS
   ===================================================================== */
function SceneStrips() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      ref={ref}
      className={`scene scene-strips ${isVisible ? "is-visible" : ""}`}
      id="skills"
      data-nav-tone="primary"
    >
      <div className="strips-header">
        <span className="scene-kicker">Technical Capabilities</span>
        <h2 className="strips-title">Full-spectrum engineering &amp; design</h2>
      </div>

      <div className="vertical-strips-stage">
        {STRIP_ITEMS.map((item, idx) => {
          const Art = item.Art;
          return (
            <div
              key={item.title}
              className={`v-strip ${item.tone} ${idx % 2 === 0 ? "v-strip--from-top" : "v-strip--from-bottom"}`}
              style={{ "--strip-i": idx }}
            >
              <Art className="v-strip-bg" />
              <div className="v-strip-tint" aria-hidden="true" />
              <div className="v-strip-title">{item.title}</div>
            </div>
          );
        })}
      </div>

      <div className="strips-meta-grid">
        <div className="strips-meta-block">
          <div className="strips-meta-head">Software Tools</div>
          <div className="sw-icons">
            <span className="sw-box"><a href="https://code.visualstudio.com/">VS</a></span>
            <span className="sw-box"><a href="https://github.com/">GH</a></span>
            <span className="sw-box"><a href="https://www.postman.com/">Po</a></span>
            <span className="sw-box"><a href="https://vite.dev/">Vi</a></span>
            <span className="sw-box"><a href="https://www.mysql.com/">My</a></span>
            <span className="sw-box"><a href="https://www.figma.com/">Fg</a></span>
            <span className="sw-box"><a href="https://www.netlify.com/">Nt</a></span>
          </div>
        </div>

        <div className="strips-meta-block">
          <div className="strips-meta-head">Knowledge Of</div>
          <div className="strips-knowledge">
            HTML/CSS &nbsp;•&nbsp; React &nbsp;•&nbsp; Python &nbsp;•&nbsp; React Native &nbsp;•&nbsp;
            DSA &nbsp;•&nbsp; C++ &nbsp;•&nbsp; Next.js &nbsp;•&nbsp; MySQL &nbsp;•&nbsp; JavaScript &nbsp;•&nbsp; DBMS
          </div>
        </div>

        <div className="strips-meta-block">
          <div className="strips-meta-head">Languages</div>
          <div className="strips-langs">
            <span><strong>English</strong> Fluent</span>
            <span><strong>Hindi</strong> Fluent</span>
            <span><strong>Gujarati</strong> Noob</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 4 (00:09 - 00:11): FLOATING 3D CARDS + CENTRAL SELECTION BOX
   ===================================================================== */
function SceneBuiltSelection() {
  const [ref, isVisible] = useInView({ threshold: 0.18 });

  return (
    <section
      ref={ref}
      className={`scene scene-built ${isVisible ? "is-visible" : ""}`}
      data-nav-tone="light"
    >
      <div className="built-stage">
        {FLOATING_CARDS.map((card, idx) => {
          const Art = card.Art;
          return (
            <div
              key={card.title}
              className={`floating-card ${card.slot}`}
              style={{ "--fc-i": idx }}
            >
              <Art className="fc-art" />
              <div className="fc-overlay">
                <span className="fc-tag">{card.tag}</span>
                <span className="fc-pill">{card.title}</span>
              </div>
            </div>
          );
        })}

        <div className="built-selection-box">
          <span className="sel-handle sel-tl" aria-hidden="true" />
          <span className="sel-handle sel-tr" aria-hidden="true" />
          <span className="sel-handle sel-bl" aria-hidden="true" />
          <span className="sel-handle sel-br" aria-hidden="true" />
          <span className="built-text">
            Built for impact<span className="built-caret" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 5 (00:12 - 00:13): TILTED 3D PERSPECTIVE GRID MARQUEE
   ===================================================================== */
function SceneTiltedGrid() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      ref={ref}
      className={`scene scene-tilted ${isVisible ? "is-visible" : ""}`}
      data-nav-tone="primary"
    >
      <div className="tilted-plane">
        <div className="t-grid-row t-grid-row--a">
          {TILTED_ROW_A.map((Art, i) => (
            <div key={`ra-${i}`} className="t-grid-card">
              <Art className="t-grid-art" />
              <div className="t-grid-meta">
                <span>Our work</span>
                <span className="t-grid-pill">Explore</span>
              </div>
            </div>
          ))}
        </div>

        <div className="t-grid-wordband">
          <span>React &nbsp;•&nbsp; Next.js &nbsp;•&nbsp; React Native &nbsp;•&nbsp; Python &nbsp;•&nbsp; MySQL &nbsp;•&nbsp; React &nbsp;•&nbsp; Next.js &nbsp;•&nbsp;</span>
        </div>

        <div className="t-grid-row t-grid-row--b">
          {TILTED_ROW_B.map((Art, i) => (
            <div key={`rb-${i}`} className="t-grid-card">
              <Art className="t-grid-art" />
              <div className="t-grid-meta">
                <span>Stack</span>
                <span className="t-grid-pill">Systems</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 6 (00:14 - 00:16): "My core reflects my craft" + STACKED PILLS
   + EDUCATION & EXPERIENCE
   ===================================================================== */
function SceneCoreCraft() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });
  const [activePillar, setActivePillar] = useState(0);
  const expTilt = usePointerTilt(4);

  const pillars = [
    { label: "Frontend", detail: "React, Next.js, JSX & responsive UI/UX", icon: <CodeIcon /> },
    { label: "Backend", detail: "MySQL, DBMS, REST APIs & system logic", icon: <LayersIcon /> },
    { label: "Data", detail: "Python, data analysis & pragmatic decisions", icon: <ChartIcon /> },
  ];

  return (
    <section
      ref={ref}
      className={`scene scene-craft ${isVisible ? "is-visible" : ""}`}
      id="craft"
      data-nav-tone="light"
    >
      <div className="craft-top">
        <h2 className="craft-headline reveal-fade">
          My core reflects my craft
        </h2>

        <div className="stacked-pills">
          {pillars.map((pillar, idx) => (
            <button
              key={pillar.label}
              type="button"
              className={`stacked-pill stacked-pill-${idx + 1} ${activePillar === idx ? "is-active" : ""}`}
              onMouseEnter={() => setActivePillar(idx)}
              onClick={() => setActivePillar(idx)}
            >
              <span className="stacked-pill-badge">{pillar.icon}</span>
              <span className="stacked-pill-label">{pillar.label}</span>
            </button>
          ))}
        </div>
        <div className="craft-pillar-detail">{pillars[activePillar].detail}</div>
      </div>

      <div className="craft-resume-grid">
        <div className="craft-edu-col">
          <h3 className="craft-subhead">Education</h3>
          <div className="timeline">
            <div className="tl-item tl-delay-1">
              <span className="tl-star" aria-hidden="true"><StarIcon /></span>
              <div className="tl-year">2025 - current</div>
              <div className="tl-place">Quad AI School of Technology</div>
              <div className="tl-field">B.Tech in Computer Science integrated with AI/ML</div>
            </div>
            <div className="tl-item tl-delay-2">
              <span className="tl-star" aria-hidden="true"><StarIcon /></span>
              <div className="tl-year">2022 - 2024</div>
              <div className="tl-place">R.P.S School, Nalanda</div>
              <div className="tl-field">12th (Science, Maths)</div>
            </div>
            <div className="tl-item tl-delay-3">
              <span className="tl-star" aria-hidden="true"><StarIcon /></span>
              <div className="tl-year">2020 - 2022</div>
              <div className="tl-place">R.P.S School, Nalanda</div>
              <div className="tl-field">10th Standard</div>
            </div>
          </div>
        </div>

        <div
          className="exp-box tilt-surface reveal-scale"
          onMouseMove={expTilt.onMouseMove}
          onMouseLeave={expTilt.onMouseLeave}
        >
          <div className="tilt-sheen" aria-hidden="true" />
          <div className="exp-box-title">Experience</div>

          <div className="exp-row exp-delay-1">
            <div className="exp-yr"><StarIcon /></div>
            <div>
              <div className="exp-role">Frontend Developer</div>
              <div className="exp-sub">Built responsive web applications using React, JSX, and CSS</div>
              <div className="exp-sub">Created portfolio projects and UI clones to improve development skills</div>
            </div>
          </div>

          <div className="exp-row exp-delay-2">
            <div className="exp-yr"><StarIcon /></div>
            <div>
              <div className="exp-role">React Developer</div>
              <div className="exp-sub">Worked with props, state, and component-based architecture</div>
              <div className="exp-sub">Developed interactive components and improved UI/UX practices</div>
            </div>
          </div>

          <div className="exp-row exp-delay-3">
            <div className="exp-yr"><StarIcon /></div>
            <div>
              <div className="exp-role">Mobile Application Developer</div>
              <div className="exp-sub">Developed MajdoorHub using React Native and Expo</div>
              <div className="exp-sub">Implemented profile-based discovery and service matching</div>
            </div>
          </div>

          <div className="tag-row">
            <span className="tag">#Creativity</span>
            <span className="tag">#Communication</span>
            <span className="tag">#Detail-oriented</span>
            <span className="tag">#Adaptability</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 7 (00:16 - 00:20): RADIAL SPOTLIGHT "woww!" + CURSOR COLLAGE
   ===================================================================== */
function SceneShowcaseCollage() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      ref={ref}
      className={`scene scene-wow ${isVisible ? "is-visible" : ""}`}
      id="work"
      data-nav-tone="primary"
    >
      <div className="wow-spotlight-header">
        <div className="wow-radial-orb" aria-hidden="true" />
        <p className="wow-eyebrow">Built to make users say</p>
        <h2 className="wow-quote">&ldquo;woww!&rdquo;</h2>
      </div>

      <div className="showcase-frame">
        <div className="showcase-cursor" aria-hidden="true">
          <CursorIcon />
        </div>

        <div className="showcase-collage-grid">
          {PROJECTS.map((proj, idx) => {
            const Art = proj.Art;
            return (
              <article
                key={proj.name}
                className={`showcase-card ${activeIdx === idx ? "is-focused" : ""}`}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <div className="showcase-card-img">
                  <Art className="showcase-art" />
                  <span className="showcase-year-pill">{proj.year}</span>
                </div>
                <div className="showcase-card-body">
                  <div className="showcase-card-top">
                    <h3>{proj.name}</h3>
                    <span className="showcase-stack-pill">{proj.stack}</span>
                  </div>
                  <p>{proj.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 8 (00:21 - 00:23): GIANT KINETIC TYPOGRAPHY + HOBBIES
   ===================================================================== */
function SceneKineticType() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      ref={ref}
      className={`scene scene-kinetic ${isVisible ? "is-visible" : ""}`}
      data-nav-tone="light"
    >
      <div className="kinetic-wall" aria-hidden="true">
        <div className="kw-line kw-line-1">
          Ideas into impact &nbsp;•&nbsp; Ideas into impact &nbsp;•&nbsp; Ideas into impact &nbsp;•&nbsp;
        </div>
        <div className="kw-line kw-line-2">
          From concept to code &nbsp;•&nbsp; From concept to code &nbsp;•&nbsp; From concept to code &nbsp;•&nbsp;
        </div>
        <div className="kw-line kw-line-3">
          Frontend &amp; Backend &nbsp;•&nbsp; Data to Decisions &nbsp;•&nbsp; Frontend &amp; Backend &nbsp;•&nbsp;
        </div>
        <div className="kw-line kw-line-4">
          Crafted with precision &nbsp;•&nbsp; Crafted with precision &nbsp;•&nbsp; Crafted with precision &nbsp;•&nbsp;
        </div>
      </div>

      <div className="kinetic-hobbies-card">
        <div className="kh-title">Hobbies &amp; Interests</div>
        <div className="hobby-grid">
          <div className="hobby-item">
            <div className="hobby-icon-wrap"><HeadphonesIcon /></div>
            <div className="hobby-lbl">Listening<br />to music</div>
          </div>
          <div className="hobby-item">
            <div className="hobby-icon-wrap"><MicIcon /></div>
            <div className="hobby-lbl">Singing</div>
          </div>
          <div className="hobby-item">
            <div className="hobby-icon-wrap"><BookIcon /></div>
            <div className="hobby-lbl">Reading<br />books</div>
          </div>
          <div className="hobby-item">
            <div className="hobby-icon-wrap"><TerminalIcon /></div>
            <div className="hobby-lbl">Coding</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 9 (00:24 - 00:30): BACKDROP + TYPING PILL -> ORBITAL PORTRAIT
   -> GLOWING RIM PILL CTA
   ===================================================================== */
function SceneClosingContact() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });

  return (
    <footer
      ref={ref}
      className={`scene scene-closing ${isVisible ? "is-visible" : ""}`}
      id="contact"
      data-nav-tone="primary"
    >
      <div className="closing-backdrop-frame">
        <BackdropArt className="closing-backdrop-img" />
        <div className="closing-backdrop-tint" aria-hidden="true" />
        <div className="closing-typing-pill">
          <span className="typing-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Connecting your ideas to the world</span>
        </div>
      </div>

      <div className="closing-orbital-wrap">
        <div className="c-orbit-ring c-orbit-ring-3" aria-hidden="true" />
        <div className="c-orbit-ring c-orbit-ring-2" aria-hidden="true" />
        <div className="c-orbit-ring c-orbit-ring-1" aria-hidden="true" />

        <div className="c-orbit-hub">
          <img src={RESUME_IMG} alt="Nandini Patel" />
        </div>

        <a
          href="https://www.linkedin.com/in/nandini-patelunique/"
          target="_blank"
          rel="noreferrer"
          className="c-node c-node-tl"
          aria-label="LinkedIn"
        >
          <span className="c-node-text">in</span>
          <span className="c-node-dot" aria-hidden="true" />
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="c-node c-node-tr"
          aria-label="GitHub"
        >
          <CodeIcon />
          <span className="c-node-dot" aria-hidden="true" />
        </a>

        <a
          href="mailto:nandinipatel0307@gmail.com"
          className="c-node c-node-bl"
          aria-label="Email"
        >
          <MailIcon />
          <span className="c-node-dot" aria-hidden="true" />
        </a>

        <a
          href="tel:8809842700"
          className="c-node c-node-br"
          aria-label="Phone"
        >
          <PhoneIcon />
          <span className="c-node-dot" aria-hidden="true" />
        </a>
      </div>

      <div className="closing-cta-stage">
        <a
          href="mailto:nandinipatel0307@gmail.com"
          className="closing-rim-pill rim-glow-pill"
        >
          <span className="closing-cta-default">Contact me!</span>
          <span className="closing-cta-hover">nandinipatel0307@gmail.com</span>
          <span className="closing-cta-orb" aria-hidden="true">
            <StarIcon />
          </span>
        </a>

        <div className="closing-footer-meta">
          <span><PinIcon /> India</span>
          <span>•</span>
          <a href="tel:8809842700">+91 8809842700</a>
          <span>•</span>
          <a href={RESUME_PDF_URL} download="Nandini_Patel_Resume.pdf">Download Resume</a>
        </div>
      </div>
    </footer>
  );
}

/* =====================================================================
   ROOT PORTFOLIO + AUTO-PLAY REEL LOOP
   ===================================================================== */
export default function Portfolio() {
  useScrollCssVars();
  const [isPlaying, setIsPlaying] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    let lastTime = performance.now();
    let currentY = window.scrollY;
    const speedPxPerSec = 260;

    const step = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      currentY = Math.min(maxY, currentY + speedPxPerSec * dt);
      window.scrollTo({ top: currentY, behavior: "instant" });
      if (currentY >= maxY - 2) {
        setIsPlaying(false);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    const stopOnUserInput = () => setIsPlaying(false);
    window.addEventListener("wheel", stopOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
    };
  }, [isPlaying]);

  return (
    <div className="reel-root">
      <Navbar
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
      />
      <SceneOpening onPlayReel={() => setIsPlaying(true)} />
      <SceneWhereIdeas />
      <SceneStrips />
      <SceneBuiltSelection />
      <SceneTiltedGrid />
      <SceneCoreCraft />
      <SceneShowcaseCollage />
      <SceneKineticType />
      <SceneClosingContact />
    </div>
  );
}
