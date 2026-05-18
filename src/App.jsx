import { useEffect, useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import {
  FiArrowRight, FiExternalLink, FiCode, FiDatabase,
  FiCpu, FiTool, FiAward, FiMenu, FiX, FiGlobe,
} from 'react-icons/fi';
import ProjectGrid from './components/ProjectGrid';
import './index.css';

/* ── Scroll-reveal ──────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Active nav link ────────────────────────────────────────── */
function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ── Navbar ─────────────────────────────────────────────────── */
const NAV_LINKS = [
  ['#experience',    'Experience'],
  ['#skills',        'Skills'],
  ['#projects',      'Projects'],
  ['#certifications','Certifications'],
  ['#connect',       'Connect'],
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const active = useActiveSection(['experience','skills','projects','certifications','connect']);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Primary navigation">
      <div className="navbar-inner-wrap">
        <div className="navbar-inner">
          <span className="navbar-logo">
            Varsha<span className="navbar-logo-dot">.</span>
          </span>

          <ul className={`navbar-links${open ? ' open' : ''}`} role="list">
            {NAV_LINKS.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className={active === href.slice(1) ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://www.linkedin.com/in/varsha-chintamani-80b72b208/"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-cta"
              >
                <FaLinkedin size={13} /> Hire Me
              </a>
            </li>
          </ul>

          <button
            className={`navbar-toggle${open ? ' open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX size={20} color="var(--text-secondary)" /> : <FiMenu size={20} color="var(--text-secondary)" />}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ── Hero ───────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      {/* Background elements */}
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-orb hero-orb-3" aria-hidden="true" />
      <div className="hero-grid"           aria-hidden="true" />

      <div className="container">
        <div className="hero-content">
          {/* Status badge */}
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Open to opportunities · Hyderabad, India</span>
          </div>

          <h1 className="hero-name" id="hero-heading">
            Varsha<br />Chintamani
          </h1>

          <div className="hero-title-wrap">
            <span className="hero-title-text">Software Engineer</span>
            <span className="hero-title-pill"><FiCode size={12} /> React &amp; TypeScript</span>
            <span className="hero-title-pill"><FiDatabase size={12} /> Full-Stack</span>
            <span className="hero-title-pill"><FiCpu size={12} /> ML &amp; AI</span>
          </div>

          <p className="hero-bio">
            Software Developer with <strong>3+ years</strong> building full-stack web applications
            and data-driven systems. Currently a{' '}
            <strong>Software Engineer at Blue Spire Inc</strong> — specializing in{' '}
            <strong>React, TypeScript, Node.js</strong>, RESTful APIs, and applied{' '}
            <strong>Machine Learning with Python</strong>.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <FiArrowRight size={15} />
            </a>
            <a
              href="https://github.com/VarshaChintamani"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaGithub size={15} /> GitHub Profile
            </a>
          </div>

          {/* Stats */}
          <div className="hero-stats" aria-label="Career highlights">
            <div className="hero-stat">
              <span className="hero-stat-value">3<span>+</span></span>
              <span className="hero-stat-label">Years Experience</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <span className="hero-stat-value">58<span>+</span></span>
              <span className="hero-stat-label">GitHub Repos</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <span className="hero-stat-value">5<span>+</span></span>
              <span className="hero-stat-label">Certifications</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <span className="hero-stat-value">3</span>
              <span className="hero-stat-label">Companies</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Experience ─────────────────────────────────────────────── */
const TIMELINE = [
  {
    date: 'Nov 2025 – Present',
    role: 'Software Engineer',
    company: 'Blue Spire Inc · Full-time · Hyderabad, Telangana · On-site',
    bullets: [
      'Building and maintaining full-stack features using React.js and TypeScript on the frontend.',
      'Developing scalable backend services and RESTful APIs with Node.js and Express.',
      'Collaborating on enterprise-grade product modules with a focus on performance and code quality.',
    ],
  },
  {
    date: 'May 13, 2023 – Oct 2025',
    role: 'Software Developer',
    company: 'SV Algo Technologies Pvt. Ltd. · Full-time · Hyderabad, Telangana · On-site',
    bullets: [
      'Developed and maintained full-stack web applications using React, TypeScript, and Python across 2.5 years.',
      'Built RESTful APIs and backend services, integrating with relational databases for enterprise workflows.',
      'Contributed to data science and ML pipelines using Python, supporting analytics and reporting features.',
      'Worked on multi-module projects spanning frontend UI, backend logic, and database optimization.',
    ],
  },
  {
    date: 'Jun 2022 – Mar 2023',
    role: 'Data Scientist Intern',
    company: 'Ai Variant · Internship · Hyderabad, India · Remote',
    bullets: [
      'Built and deployed ML models for CO2 Forecasting, Telecom Churn Prediction, and Book Recommendation.',
      'Applied Decision Trees, XGBoost, Logistic Regression, and Random Forest; compared model accuracy.',
      'Deployed models using Streamlit; worked with Python, Pandas, Scikit-learn, and Jupyter Notebooks.',
    ],
  },
  {
    date: 'Jun 2023 – Jul 2023',
    role: 'Intern',
    company: 'The Sparks Foundation · Internship · Remote',
    bullets: [
      'Completed EDA tasks on retail datasets using Python and delivered actionable insights and visualizations.',
    ],
  },
  {
    date: 'May 2023',
    role: 'Project Intern',
    company: 'Tata Group · Internship · Remote',
    bullets: [
      'Framed business scenarios and selected appropriate data visualizations for executive-level reporting.',
      'Gained exposure to enterprise data storytelling and business intelligence workflows.',
    ],
  },
];

function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-heading">
      <div className="container">
        <span className="section-eyebrow">Career</span>
        <h2 className="section-title" id="exp-heading">Professional Experience</h2>
        <p className="section-subtitle">
          3+ years across full-stack development, data science, and enterprise software engineering.
        </p>

        <div className="timeline">
          {TIMELINE.map((item, idx) => (
            <div
              className={`timeline-item reveal reveal-delay-${Math.min(idx + 1, 4)}`}
              key={item.role + item.date}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-header">
                <p className="timeline-role">{item.role}</p>
                <span className="timeline-date">{item.date}</span>
              </div>
              <p className="timeline-company">{item.company}</p>
              <ul className="timeline-bullets" aria-label="Key responsibilities">
                {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Featured Projects (Bento) ──────────────────────────────── */
const BENTO_PROJECTS = [
  {
    tag: 'Full-Stack', tagColor: 'blue',
    icon: <FiGlobe size={18} />, iconColor: 'blue',
    title: 'School Vaccination Portal',
    desc: 'Full-stack admin portal to manage student vaccination drives and generate reports. React + TypeScript frontend, Node.js + Express backend, MySQL database.',
    href: 'https://github.com/VarshaChintamani/school-vaccination-portal',
    span: true,
  },
  {
    tag: 'React · JS', tagColor: 'purple',
    icon: <FiCode size={18} />, iconColor: 'purple',
    title: 'React Budget App',
    desc: 'Responsive budget tracker with real-time income/expense management and dynamic state.',
    href: 'https://github.com/VarshaChintamani/react-app-budget',
  },
  {
    tag: 'ML · Python', tagColor: 'green',
    icon: <FiCpu size={18} />, iconColor: 'green',
    title: 'Telecom Churn Prediction',
    desc: 'Churn prediction using DT, XGBoost, LR & RF. Deployed via Streamlit with accuracy comparison.',
    href: 'https://github.com/VarshaChintamani',
  },
  {
    tag: 'ML · Python', tagColor: 'amber',
    icon: <FiDatabase size={18} />, iconColor: 'amber',
    title: 'CO2 Forecasting',
    desc: 'Forecasted CO2 emission levels for regulatory compliance using Python and Streamlit.',
    href: 'https://github.com/VarshaChintamani',
  },
  {
    tag: 'IoT · Embedded', tagColor: 'purple',
    icon: <FiTool size={18} />, iconColor: 'purple',
    title: 'IoT Manhole Detection System',
    desc: 'Real-time IoT system to detect and monitor manhole conditions with threshold-based alerts.',
    href: 'https://github.com/VarshaChintamani',
  },
  {
    tag: 'Java · Core Java', tagColor: 'blue',
    icon: <FiCode size={18} />, iconColor: 'blue',
    title: 'Student Grade Calculator',
    desc: 'Console-based Java app to calculate GPA, total marks, and pass/fail status using Core Java.',
    href: 'https://github.com/VarshaChintamani/student-result-grade-calculator-java',
  },
];

function FeaturedProjects() {
  return (
    <section className="featured-projects" id="featured" aria-labelledby="feat-heading">
      <div className="container">
        <span className="section-eyebrow">Portfolio</span>
        <h2 className="section-title" id="feat-heading">Flagship Builds</h2>
        <p className="section-subtitle">
          A selection of projects spanning full-stack web apps, ML models, and embedded systems.
        </p>

        <div className="bento-grid">
          {BENTO_PROJECTS.map((p, idx) => (
            <article
              className={`bento-card reveal reveal-delay-${Math.min(idx + 1, 4)}${p.span ? ' span-2' : ''}`}
              key={p.title}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div className={`bento-card-icon ${p.iconColor}`}>{p.icon}</div>
                <span className={`bento-tag ${p.tagColor}`}>{p.tag}</span>
              </div>
              <h3 className="bento-title">{p.title}</h3>
              <p className="bento-desc">{p.desc}</p>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="bento-link">
                View Project <FiArrowRight size={13} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Skills ─────────────────────────────────────────────────── */
const SKILLS = [
  {
    color: 'blue', icon: <FiCode size={18} />,
    group: 'Frontend',
    tags: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'OOP'],
  },
  {
    color: 'purple', icon: <FiDatabase size={18} />,
    group: 'Backend & Databases',
    tags: ['Node.js', 'Express.js', 'Java', 'Core Java', 'RESTful APIs', 'MySQL', 'PostgreSQL', 'SQL'],
  },
  {
    color: 'green', icon: <FiCpu size={18} />,
    group: 'ML / AI / Data Science',
    tags: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn', 'Pandas', 'Streamlit', 'Jupyter', 'MATLAB'],
  },
  {
    color: 'amber', icon: <FiTool size={18} />,
    group: 'Tools & Practices',
    tags: ['Git', 'GitHub', 'Problem Solving', 'Data Structures', 'Algorithms', 'Agile'],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <span className="section-eyebrow">Toolkit</span>
        <h2 className="section-title" id="skills-heading">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I use to build, ship, and scale products.
        </p>
        <div className="skills-bento">
          {SKILLS.map((s, idx) => (
            <div
              className={`skill-card ${s.color} reveal reveal-delay-${idx + 1}`}
              key={s.group}
            >
              <div className="skill-card-header">
                <div className="skill-card-icon">{s.icon}</div>
                <span className="skill-card-title">{s.group}</span>
              </div>
              <div className="skill-tags">
                {s.tags.map((t) => (
                  <span className="skill-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── GitHub Repos ────────────────────────────────────────────── */
function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="proj-heading">
      <div className="container">
        <span className="section-eyebrow">Open Source</span>
        <h2 className="section-title" id="proj-heading">GitHub Repositories</h2>
        <p className="section-subtitle">
          Live feed of my latest public repositories, fetched directly from GitHub.
        </p>
        <ProjectGrid />
      </div>
    </section>
  );
}

/* ── Certifications ─────────────────────────────────────────── */
const CERTIFICATIONS = [
  { title: 'Artificial Intelligence Virtual Experience Program', issuer: 'Cognizant',                    date: 'Jun 2023' },
  { title: 'CCA Spark and Hadoop Developer (CCA 175)',           issuer: 'Apache Software Foundation',   date: 'Mar 2023 · Expires Mar 2026' },
  { title: 'Machine Learning with Python — Level 1',             issuer: 'IBM',                          date: 'Dec 2022' },
  { title: 'SQL for Data Science',                               issuer: 'Great Learning',               date: 'Mar 2023' },
  { title: 'AI for Everyone',                                    issuer: 'Coursera',                     date: 'Jul 2020' },
];

function Certifications() {
  return (
    <section className="certifications" id="certifications" aria-labelledby="cert-heading">
      <div className="container">
        <span className="section-eyebrow">Credentials</span>
        <h2 className="section-title" id="cert-heading">Licenses &amp; Certifications</h2>
        <p className="section-subtitle">
          Industry-recognized credentials from Cognizant, IBM, Apache, Coursera, and Great Learning.
        </p>
        <div className="cert-grid">
          {CERTIFICATIONS.map((c, idx) => (
            <div
              className={`cert-card reveal reveal-delay-${Math.min(idx + 1, 4)}`}
              key={c.title}
            >
              <div className="cert-badge" aria-hidden="true">
                <FiAward size={20} />
              </div>
              <div className="cert-body">
                <p className="cert-issuer">{c.issuer}</p>
                <h3 className="cert-title">{c.title}</h3>
                <span className="cert-date">{c.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Connect / Social ───────────────────────────────────────── */
const INSIGHTS = [
  {
    tag: 'Project Spotlight',
    title: 'Building a School Vaccination Portal with React, Node.js & MySQL',
    preview: 'A full-stack project managing student vaccination drives and reports. React + TypeScript frontend, Express backend, and MySQL schema design for a real-world admin portal.',
    date: 'May 2025',
    href: 'https://www.linkedin.com/in/varsha-chintamani-80b72b208/',
  },
  {
    tag: 'Machine Learning',
    title: 'Predicting Telecom Churn: Comparing DT, XGBoost, LR & Random Forest',
    preview: 'During my internship at Ai Variant, I built a churn prediction model comparing four ML algorithms — evaluating accuracy, handling class imbalance, and deploying with Streamlit.',
    date: 'Sep 2022',
    href: 'https://www.linkedin.com/in/varsha-chintamani-80b72b208/',
  },
  {
    tag: 'Career',
    title: 'From Data Science Intern to Software Engineer: My Journey So Far',
    preview: 'Starting as a Data Scientist intern at Ai Variant, moving to Software Developer at SV Algo Technologies, and now Software Engineer at Blue Spire — here\'s what I learned at each step.',
    date: 'Nov 2025',
    href: 'https://www.linkedin.com/in/varsha-chintamani-80b72b208/',
  },
];

const SOCIAL_LINKS = [
  { icon: <FaLinkedin size={16} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/varsha-chintamani-80b72b208/' },
  { icon: <FaGithub   size={16} />, label: 'GitHub',   href: 'https://github.com/VarshaChintamani' },
  { icon: <FaEnvelope size={16} />, label: 'Email',    href: 'mailto:your.email@example.com' },
];

function SocialSection() {
  return (
    <section className="social-section" id="connect" aria-labelledby="social-heading">
      <div className="container">
        <span className="section-eyebrow">LinkedIn</span>
        <h2 className="section-title" id="social-heading">Featured Insights</h2>
        <p className="section-subtitle">
          Thoughts on engineering, machine learning, and career growth.
        </p>

        <div className="insights-grid">
          {INSIGHTS.map((item, idx) => (
            <article
              className={`insight-card reveal reveal-delay-${idx + 1}`}
              key={item.title}
            >
              <span className="insight-tag">{item.tag}</span>
              <h3 className="insight-title">{item.title}</h3>
              <p className="insight-preview">{item.preview}</p>
              <div className="insight-footer">
                <span className="insight-date">{item.date}</span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="insight-link"
                  aria-label={`Read: ${item.title}`}
                >
                  Read on LinkedIn <FiExternalLink size={11} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CTA block */}
        <div className="connect-cta reveal">
          <h3 className="connect-cta-title">Let&apos;s work together</h3>
          <p className="connect-cta-sub">
            Open to full-time roles, freelance projects, and interesting collaborations.
            Reach out on any platform.
          </p>
          <div className="social-links-row" aria-label="Social media links">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={s.label}
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          Built by <span>Varsha Chintamani</span> &middot; {new Date().getFullYear()}
        </p>
        <div className="footer-links">
          <a href="https://github.com/VarshaChintamani" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/varsha-chintamani-80b72b208/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

/* ── App ────────────────────────────────────────────────────── */
export default function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <FeaturedProjects />
        <Skills />
        <Projects />
        <Certifications />
        <SocialSection />
      </main>
      <Footer />
    </>
  );
}
