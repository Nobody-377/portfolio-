import React, { useState, useEffect, useRef } from "react";
import "./Portfolio.css";
import PROFILE_IMG from "./assets/My_image.jpeg";
import RESUME_IMG from "./assets/photo_resume.jpeg";
import {
  DataAnalyticsArt,
  LogiTrackArt,
  MajdoorHubArt,
  UiUxArt,
} from "./Placeholders";
import { useInView, usePointerTilt, useReducedMotion, useScrollCssVars } from "./motion";

const SHOT = (f) => `${import.meta.env.BASE_URL}shots/${f}`;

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

const ChevronLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 5 8 12 15 19" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 5 16 12 9 19" />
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
  { title: "Web Design & Systems", img: "skill-web.jpg", tone: "tone-1" },
  { title: "Mobile & Cross-Platform", img: "skill-mobile.jpg", tone: "tone-3" },
  { title: "AI & Vision", img: "skill-ai.jpg", tone: "tone-4" },
  { title: "Full-Stack Systems", img: "skill-fullstack.jpg", tone: "tone-5" },
  { title: "Business Websites", img: "skill-business.jpg", tone: "tone-6" },
  { title: "Interactive Experiences", img: "skill-interactive.jpg", tone: "tone-8" },
];

const PROJECTS = [
  {
    year: "2026",
    name: "Pandit Ji in Dubai",
    stack: "Paid client",
    img: "work-panditji.jpg",
    Art: UiUxArt,
    url: "https://panditjiindubai.com",
    description:
      "Website for a Vedic puja and astrology service in Dubai. Service pages, an about page, and a booking line so a visitor can call in one tap.",
  },
  {
    year: "2026",
    name: "RaviVision",
    stack: "Live",
    img: "work-ravi.jpg",
    Art: LogiTrackArt,
    url: "https://ravivision.vercel.app",
    description:
      "Store website for an electronics and home appliance shop in Kargahar, Bihar. Brand line-up, product cards with prices and offers, and local delivery to one PIN code.",
  },
  {
    year: "2026",
    name: "Season Planner",
    stack: "Live",
    img: "work-seasonplanner.jpg",
    Art: DataAnalyticsArt,
    url: "https://agritech-red.vercel.app",
    description:
      "Planning app for small farmers in Bihar. One form (crop, land, budget) turns into a buying plan and a week-by-week growing calendar that works offline.",
  },
  {
    year: "2026",
    name: "MajdoorHub",
    stack: "Live",
    img: "work-majdoor.jpg",
    Art: MajdoorHubArt,
    url: "https://nobody-377.github.io/MajdoorHub_ojl/",
    description:
      "Mobile app that connects customers with local plumbers, electricians and carpenters. Separate customer and worker logins, verified profiles, ratings, and job requests in one place.",
  },
  {
    year: "2026",
    name: "Startup Baithak",
    stack: "Live",
    img: "work-baithak.jpg",
    Art: UiUxArt,
    url: "https://nobody-377.github.io/startup_baithak",
    description:
      "Landing page for a startup pitch show and mentoring community in India. Event listing, pitch applications, paid registration, and the founder story in one page.",
  },
  {
    year: "2026",
    name: "Logitrack",
    stack: "Live",
    img: "work-logitrack.jpg",
    Art: LogiTrackArt,
    url: "https://nobody-377.github.io/OrangeSparksProjects/dashboard.html",
    description:
      "Shipment dashboard that follows orders across US cities. Search by ID or location, filter by status and date range, and open any consignment to see its route and status.",
  },
];

const TILTED_ROW_A = ["band-a1.jpg", "band-a2.jpg", "band-a3.jpg", "band-a4.jpg", "band-a5.jpg", "band-a6.jpg"];
const TILTED_ROW_B = ["band-b1.jpg", "band-b2.jpg", "band-b3.jpg", "band-b4.jpg", "band-b5.jpg", "band-b6.jpg"];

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
        <li><a href="mailto:nandinipatel0307@gmail.com" className="nav-cta rim-glow-pill" onClick={() => setMenuOpen(false)}>Get in touch!</a></li>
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
        <p className="opening-hero-line">
          I build mobile apps, web platforms, and sleek websites.
          <span>Turning ideas into fast digital experiences that help businesses grow online.</span>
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
            <span className="ideas-badge ideas-badge-tl">Patna, India</span>
          </div>
          <div className="ideas-card-meta">
            <div className="ideas-card-name">Hello, I&apos;m Nandini !</div>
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
          <div className="ideas-bio reveal-fade reveal-delay-3">
            <p>
              I&apos;m Nandini &mdash; a developer from Patna, turning ideas into digital experiences.
            </p>
            <p>
              From mobile apps and web platforms to sleek one-page websites, I build products that help small businesses establish their presence, connect with people, and grow online.
            </p>
            <p>
              One of my projects is already live:{" "}
              <a href="https://panditjiindubai.com" target="_blank" rel="noreferrer">
                panditjiindubai.com
              </a>{" "}
              &mdash; a puja and astrology service based in Dubai. The rest of my work, experiments, and creations live in my portfolio.
            </p>
            <p className="ideas-bio-tagline">
              I build. I create. I bring ideas to life.
            </p>
          </div>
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
        {STRIP_ITEMS.map((item, idx) => (
          <div
            key={item.title}
            className={`v-strip ${item.tone} ${idx % 2 === 0 ? "v-strip--from-top" : "v-strip--from-bottom"}`}
            style={{ "--strip-i": idx }}
          >
            <img className="v-strip-bg v-strip-shot" src={SHOT(item.img)} alt="" loading="lazy" />
            <div className="v-strip-tint" aria-hidden="true" />
            <div className="v-strip-title">{item.title}</div>
          </div>
        ))}
      </div>

      <div className="strips-meta-grid">
        <div className="strips-meta-block">
          <div className="strips-meta-head">Software Tools</div>
          <div className="strips-knowledge">
            <a href="https://git-scm.com/" target="_blank" rel="noreferrer">Git</a> ·{" "}
            <a href="https://github.com/Nobody-377" target="_blank" rel="noreferrer">GitHub</a> ·{" "}
            <a href="https://github.com/features/actions" target="_blank" rel="noreferrer">GitHub Actions</a> ·{" "}
            <a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a> ·{" "}
            <a href="https://vercel.com/" target="_blank" rel="noreferrer">Vercel</a> ·{" "}
            <a href="https://www.hostinger.com/" target="_blank" rel="noreferrer">Hostinger</a> ·{" "}
            <a href="https://firebase.google.com/" target="_blank" rel="noreferrer">Firebase</a> ·{" "}
            <a href="https://expo.dev/" target="_blank" rel="noreferrer">Expo</a>
          </div>
        </div>

        <div className="strips-meta-block">
          <div className="strips-meta-head">Knowledge Of</div>
          <div className="strips-knowledge">
            JavaScript · TypeScript · React · Next.js · React Native · HTML/CSS · Tailwind CSS · Python · FastAPI · PostgreSQL · MongoDB · C++ · DSA
          </div>
        </div>

        <div className="strips-meta-block">
          <div className="strips-meta-head">Languages</div>
          <div className="strips-langs">
            <span><strong>English</strong> Fluent</span>
            <span><strong>Hindi</strong> Fluent</span>
          </div>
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
          {TILTED_ROW_A.map((file, i) => (
            <div key={`ra-${i}`} className="t-grid-card">
              <img className="t-grid-art t-grid-shot" src={SHOT(file)} alt="" loading="lazy" />
              <div className="t-grid-meta">
                <span>My work</span>
                <span className="t-grid-pill">Explore</span>
              </div>
            </div>
          ))}
        </div>

        <div className="t-grid-wordband">
          <span>React &nbsp;•&nbsp; JavaScript &nbsp;•&nbsp; Python &nbsp;•&nbsp; MySQL &nbsp;•&nbsp; HTML/CSS &nbsp;•&nbsp; React &nbsp;•&nbsp; JavaScript &nbsp;•&nbsp;</span>
        </div>

        <div className="t-grid-row t-grid-row--b">
          {TILTED_ROW_B.map((file, i) => (
            <div key={`rb-${i}`} className="t-grid-card">
              <img className="t-grid-art t-grid-shot" src={SHOT(file)} alt="" loading="lazy" />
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

  const pillars = [
    { label: "Frontend", detail: "React, JavaScript, JSX & responsive UI/UX", icon: <CodeIcon /> },
    { label: "Backend", detail: "MySQL, DBMS, REST APIs & system logic", icon: <LayersIcon /> },
    { label: "Data", detail: "Python, SQL & structured systems", icon: <ChartIcon /> },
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
              <div className="tl-year">2025 – 2029</div>
              <div className="tl-place">Quad AI School of Technology</div>
              <div className="tl-field">B.Tech in Computer Science integrated with AI/ML</div>
            </div>
            <div className="tl-item tl-delay-2">
              <span className="tl-star" aria-hidden="true"><StarIcon /></span>
              <div className="tl-year">2022 - 2024</div>
              <div className="tl-place">R.P.S School, Nalanda</div>
              <div className="tl-field">Class XII (Science, Maths)</div>
            </div>
            <div className="tl-item tl-delay-3">
              <span className="tl-star" aria-hidden="true"><StarIcon /></span>
              <div className="tl-year">2020 - 2022</div>
              <div className="tl-place">R.P.S School, Nalanda</div>
              <div className="tl-field">Class X</div>
            </div>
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
  const railRef = useRef(null);
  const [railAtStart, setRailAtStart] = useState(true);
  const [railAtEnd, setRailAtEnd] = useState(false);

  const syncRail = () => {
    const rail = railRef.current;
    if (!rail) return;
    setRailAtStart(rail.scrollLeft <= 4);
    setRailAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  };

  useEffect(() => {
    syncRail();
  }, []);

  const nudgeRail = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector(".showcase-card");
    const step = card ? card.getBoundingClientRect().width + 20 : rail.clientWidth / 3;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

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
        <p className="scene-kicker wow-creations">A few of my creations : </p>
      </div>

      <div className="showcase-frame">
        <div className="showcase-cursor" aria-hidden="true">
          <CursorIcon />
        </div>

        <div className="showcase-collage-grid" ref={railRef} onScroll={syncRail}>
          {PROJECTS.map((proj, idx) => {
            const Art = proj.Art;
            return (
              <article
                key={proj.name}
                className={`showcase-card ${activeIdx === idx ? "is-focused" : ""}`}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <div className="showcase-card-img">
                  {proj.img ? (
                    <img className="showcase-art showcase-shot" src={SHOT(proj.img)} alt={`${proj.name} website screenshot`} loading="lazy" />
                  ) : (
                    <Art className="showcase-art" />
                  )}
                  <span className="showcase-year-pill">{proj.year}</span>
                </div>
                <div className="showcase-card-body">
                  <div className="showcase-card-top">
                    <h3>{proj.name}</h3>
                    <span className="showcase-stack-pill">{proj.stack}</span>
                  </div>
                  <p>{proj.description}</p>
                  <a
                    className="showcase-card-link"
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit live site <ArrowUpRightIcon />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="showcase-rail-nav">
          <button
            type="button"
            className="showcase-rail-btn"
            onClick={() => nudgeRail(-1)}
            disabled={railAtStart}
            aria-label="Previous projects"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className="showcase-rail-btn"
            onClick={() => nudgeRail(1)}
            disabled={railAtEnd}
            aria-label="Next projects"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SCENE 8 (00:24 - 00:30): KINETIC WALL + ORBITAL PORTRAIT + CTA + TYPING PILL
   ===================================================================== */
function SceneClosingContact() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });

  return (
    <footer
      ref={ref}
      className={`scene scene-closing ${isVisible ? "is-visible" : ""}`}
      id="contact"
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

      <div className="closing-typing-pill">
        <span className="typing-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Connecting your ideas to the world</span>
      </div>

      <div className="closing-bottom-row">
        <div className="closing-orbital-wrap">
          <div className="c-orbit-ring c-orbit-ring-3" aria-hidden="true" />
          <div className="c-orbit-ring c-orbit-ring-2" aria-hidden="true" />
          <div className="c-orbit-ring c-orbit-ring-1" aria-hidden="true" />

          <div className="c-orbit-hub">
            <img src={RESUME_IMG} alt="Nandini Patel" />
          </div>

          <div className="c-orbit-planets">
            <a
              href="https://www.linkedin.com/in/nandini-patelunique/"
              target="_blank"
              rel="noreferrer"
              className="c-node c-node-tl"
              aria-label="LinkedIn"
            >
              <span className="c-node-inner">
                <span className="c-node-text">in</span>
                <span className="c-node-dot" aria-hidden="true" />
              </span>
            </a>

            <a
              href="https://github.com/Nobody-377"
              target="_blank"
              rel="noreferrer"
              className="c-node c-node-tr"
              aria-label="GitHub"
            >
              <span className="c-node-inner">
                <CodeIcon />
                <span className="c-node-dot" aria-hidden="true" />
              </span>
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&cc=nandinipatel0307@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="c-node c-node-bl"
              aria-label="Email"
            >
              <span className="c-node-inner">
                <MailIcon />
                <span className="c-node-dot" aria-hidden="true" />
              </span>
            </a>

            <a
              href="tel:+918809842700"
              className="c-node c-node-br"
              aria-label="Phone"
            >
              <span className="c-node-inner">
                <PhoneIcon />
                <span className="c-node-dot" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <div className="closing-cta-stage">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&cc=nandinipatel0307@gmail.com"
            target="_blank"
            rel="noreferrer"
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
            <a href="tel:+918809842700">+91 8809842700</a>
          </div>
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
      <SceneTiltedGrid />
      <SceneCoreCraft />
      <SceneShowcaseCollage />
      <SceneClosingContact />
    </div>
  );
}
