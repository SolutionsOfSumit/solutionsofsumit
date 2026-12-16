import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
  UserRound,
  Wrench,
  X,
} from 'lucide-react';
import { CodeQuoteTyper } from './components/CodeQuoteTyper';
import { CertificateHoverPreview, ProjectHoverPreview } from './components/HoverPreviewStage';
import { CliMode } from './components/CliMode';
import { SignaturePreloader } from './components/SignaturePreloader';
import {
  CERTIFICATES,
  EXPERIENCE,
  GIT_TELEMETRY,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  type CertificateItem,
  type ProjectItem,
} from './data/portfolioData';

const mobileNavItems = [
  { href: '#about', label: 'About', icon: UserRound },
  { href: '#services', label: 'Services', icon: Wrench },
  { href: '#experience', label: 'Experience', icon: Briefcase },
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#certificates', label: 'Certificates', icon: Award },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export function App() {
  const [cliOpen, setCliOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introActive, setIntroActive] = useState(true);
  const [introPhase, setIntroPhase] = useState<'waiting' | 'writing' | 'surge' | 'docking' | 'done'>('waiting');
  const [cliInitialTab, setCliInitialTab] = useState<string | undefined>(undefined);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(PROJECTS[0] ?? null);
  const [hoveredCert, setHoveredCert] = useState<CertificateItem | null>(CERTIFICATES[0] ?? null);
  const [emailCopied, setEmailCopied] = useState(false);
  const navSignatureRef = useRef<HTMLImageElement>(null);

  const handleIntroPhaseChange = useCallback(
    (active: boolean, phase: 'waiting' | 'writing' | 'surge' | 'docking' | 'done') => {
      setIntroActive(active);
      setIntroPhase(phase);
    },
    []
  );

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (resumeOpen) {
        if (e.key === 'Escape') setResumeOpen(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCliInitialTab(undefined);
        setCliOpen((prev) => !prev);
      } else if (
        e.key === '`' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setCliInitialTab(undefined);
        setCliOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [resumeOpen]);

  useEffect(() => {
    if (!resumeOpen && !introActive) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [resumeOpen, introActive]);

  const openCliForTab = (tab?: string) => {
    setCliInitialTab(tab);
    setCliOpen(true);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  const isBgGlitching = introActive && introPhase !== 'docking';

  return (
    <>
      <SignaturePreloader
        signatureSrc={PROFILE.images.signature}
        targetRef={navSignatureRef}
        onPhaseChange={handleIntroPhaseChange}
      />

      <div className={`luxury-shell ${introActive ? 'is-intro-active' : ''}`}>
        {/* Subtle grain + ambient studio glow */}
        <div
          className={`ambient-glow ${isBgGlitching ? 'intro-glow-glitch' : ''}`}
          aria-hidden="true"
        />

        {/* Style 1 Top Editorial Navigation */}
        <header className={`top-nav ${isBgGlitching ? 'intro-nav-glitch' : ''}`}>
          <a href="#hero" className="brand-mark" aria-label="Sumit Upadhyay Home">
            <img
              ref={navSignatureRef}
              src={PROFILE.images.signature}
              alt="Sumit Upadhyay signature logo"
              className={`brand-signature ${introActive ? 'is-intro-hidden' : ''}`}
            />
          </a>

        <nav className="nav-links" aria-label="Primary sections">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="nav-icon-link"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="nav-icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <button
            type="button"
            className="cli-launch-btn"
            onClick={() => openCliForTab()}
            aria-label="Open CLI mode"
            title="Open Interactive CLI Mode (Ctrl+K or `)"
          >
            <Terminal size={14} />
          </button>
          <button
            type="button"
            className="resume-launch-btn"
            onClick={() => setResumeOpen(true)}
            aria-label="View resume"
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>
          <a href={`mailto:${PROFILE.email}`} className="nav-icon-link" aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile section navigation">
        {mobileNavItems.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} className="mobile-nav-item">
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="mobile-cli-bubble"
        onClick={() => openCliForTab()}
        aria-label="Open CLI mode"
        title="Open CLI mode"
      >
        <Terminal size={21} />
      </button>

      <main className={isBgGlitching ? `intro-main-glitch phase-${introPhase}` : ''}>
        {/* STYLE 1 HERO SECTION */}
        <section id="hero" className="hero-stage">
          <div className="hero-inner">
            <div className="hero-portrait-layer">
              <div className="hero-portrait-frame">
                <img
                  src={PROFILE.images.heroHoodie}
                  alt="Sumit Upadhyay portrait"
                  className="hero-portrait-img"
                />
                <div className="hero-portrait-vignette" aria-hidden="true" />
              </div>
            </div>

            <div className="hero-foreground">
              <div className="hero-copy-block">
                <div className="hero-eyebrow">
                  <span className="gold-line" />
                  <span>FULL-STACK · AI · MLOPS ENGINEER</span>
                </div>

                <h1 className="hero-hello">{PROFILE.headline}</h1>

                <p className="hero-editorial-sub">
                  <span className="editorial-rule" />
                  <em>{PROFILE.editorialSubtitle}</em>
                </p>

                <div className="hero-cta-row">
                  <a href="#projects" className="btn-primary-luxury">
                    Explore Projects <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn-ghost-luxury"
                    onClick={() => openCliForTab('projects')}
                  >
                    <Terminal size={15} /> Launch CLI Mode
                  </button>
                  <button
                    type="button"
                    className="btn-text-luxury"
                    onClick={() => setResumeOpen(true)}
                  >
                    <FileText size={14} /> View Resume
                  </button>
                </div>
              </div>

              <div className="hero-quote-block">
                <CodeQuoteTyper />
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-indicator" aria-label="Scroll to About">
            <span className="scroll-label">SCROLL DOWN</span>
            <span className="scroll-line" />
          </a>
        </section>

        {/* ABOUT + EDUCATION + SKILLS */}
        <section id="about" className="editorial-section">
          <div className="section-header">
            <span className="section-index">01 // PROFILE</span>
            <h2>Engineering from concept to deployment.</h2>
          </div>

          <div className="about-grid">
            <div className="about-content">
              <p className="about-lead">{PROFILE.summary}</p>

              <div className="education-strip">
                <div>
                  <span className="meta-label">EDUCATION</span>
                  <h3>{PROFILE.education.university}</h3>
                  <p>
                    {PROFILE.education.degree} — CGPA {PROFILE.education.cgpa} (
                    {PROFILE.education.expected})
                  </p>
                </div>
                <div className="git-status-pill">
                  <FolderGit2 size={15} className="accent-gold" />
                  <div>
                    <strong>Git Auto-Sync Ready</strong>
                    <span>
                      Watching <code>./projects</code> &amp; <code>./certificates</code>
                    </span>
                  </div>
                </div>
              </div>

              <div className="skills-matrix">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.group} className="skill-cluster">
                    <h4>{group.group}</h4>
                    <div className="tag-row">
                      {group.items.map((item) => (
                        <span key={item} className="luxury-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="editorial-section">
          <div className="section-header-row">
            <div className="section-header">
              <span className="section-index">02 // SERVICES</span>
              <h2>Focused technical disciplines.</h2>
            </div>
            <button
              type="button"
              className="cli-hint-pill"
              onClick={() => openCliForTab('services')}
            >
              <Terminal size={13} /> cli: <code>services</code>
            </button>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <article key={service.number} className="service-card">
                <span className="service-num">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-row">
                  {service.stack.map((tech) => (
                    <span key={tech} className="luxury-tag muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="editorial-section">
          <div className="section-header-row">
            <div className="section-header">
              <span className="section-index">03 // EXPERIENCE</span>
              <h2>Applied engineering &amp; client delivery.</h2>
            </div>
            <button
              type="button"
              className="cli-hint-pill"
              onClick={() => openCliForTab('experience')}
            >
              <Terminal size={13} /> cli: <code>experience</code>
            </button>
          </div>

          <div className="timeline-list">
            {EXPERIENCE.map((item) => (
              <article key={item.id} className="timeline-card">
                <div className="timeline-meta">
                  <span className={`period-pill ${item.current ? 'current' : ''}`}>
                    {item.period}
                  </span>
                  <span className="timeline-location">{item.location}</span>
                </div>

                <div className="timeline-body">
                  <h3>{item.role}</h3>
                  <div className="timeline-company">{item.company}</div>
                  <ul className="timeline-bullets">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {item.stack.map((tech) => (
                      <span key={tech} className="luxury-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS WITH INTERACTIVE HOVER PREVIEW */}
        <section id="projects" className="editorial-section">
          <div className="section-header-row">
            <div className="section-header">
              <span className="section-index">04 // SELECTED PROJECTS</span>
              <h2>Built systems &amp; live previews.</h2>
            </div>
            <div className="header-actions-group">
              <span className="folder-watch-badge">
                <FolderGit2 size={13} className="accent-gold" />
                {GIT_TELEMETRY.totalDynamicProjects} Git folder(s) synced
              </span>
              <button
                type="button"
                className="cli-hint-pill"
                onClick={() => openCliForTab('projects')}
              >
                <Terminal size={13} /> cli: <code>projects</code>
              </button>
            </div>
          </div>

          <div className="hover-showcase-grid">
            <div className="showcase-list">
              {PROJECTS.map((proj, index) => {
                const isActive = hoveredProject?.id === proj.id;
                return (
                  <div
                    key={proj.id}
                    className={`showcase-row ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setHoveredProject(proj)}
                    onFocus={() => setHoveredProject(proj)}
                    onClick={() => setHoveredProject(proj)}
                    tabIndex={0}
                  >
                    <div className="row-head">
                      <span className="row-index">0{index + 1}</span>
                      <h3>{proj.title}</h3>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="row-link"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${proj.title} GitHub repository`}
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      )}
                    </div>
                    <p className="row-desc">{proj.description}</p>
                    <div className="tag-row">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="luxury-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="showcase-preview-sticky">
              <ProjectHoverPreview project={hoveredProject} />
            </div>
          </div>
        </section>

        {/* CERTIFICATES WITH INTERACTIVE HOVER PREVIEW */}
        <section id="certificates" className="editorial-section">
          <div className="section-header-row">
            <div className="section-header">
              <span className="section-index">05 // CERTIFICATIONS</span>
              <h2>Security &amp; systems credentials.</h2>
            </div>
            <div className="header-actions-group">
              <span className="folder-watch-badge">
                <Award size={13} className="accent-gold" />
                {GIT_TELEMETRY.totalDynamicCertificates} Git folder(s) synced
              </span>
              <button
                type="button"
                className="cli-hint-pill"
                onClick={() => openCliForTab('certificates')}
              >
                <Terminal size={13} /> cli: <code>certificates</code>
              </button>
            </div>
          </div>

          <div className="hover-showcase-grid">
            <div className="showcase-list">
              {CERTIFICATES.map((cert, index) => {
                const isActive = hoveredCert?.id === cert.id;
                return (
                  <div
                    key={cert.id}
                    className={`showcase-row ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setHoveredCert(cert)}
                    onFocus={() => setHoveredCert(cert)}
                    onClick={() => setHoveredCert(cert)}
                    tabIndex={0}
                  >
                    <div className="row-head">
                      <span className="row-index">0{index + 1}</span>
                      <div>
                        <span className="cert-issuer-small">{cert.issuer}</span>
                        <h3>{cert.title}</h3>
                      </div>
                    </div>
                    <p className="row-desc">{cert.description}</p>
                    <div className="tag-row">
                      {cert.skills.map((s) => (
                        <span key={s} className="luxury-tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="showcase-preview-sticky">
              <CertificateHoverPreview certificate={hoveredCert} />
            </div>
          </div>
        </section>

        {/* CONTACT & SIGNATURE FOOTER */}
        <footer id="contact" className="luxury-footer">
          <div className="footer-top">
            <div className="footer-left">
              <span className="section-index">06 // CONNECT</span>
              <h2>Let&apos;s build something enduring.</h2>
              <p className="footer-sub">
                Open to Full-Stack, AI Engineering, Computer Vision, and MLOps opportunities.
              </p>

              <div className="footer-contact-pills">
                <button type="button" className="contact-pill" onClick={copyEmail}>
                  {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{emailCopied ? 'Copied email!' : PROFILE.email}</span>
                </button>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-pill">
                  <Phone size={15} />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="footer-right">
              <img
                src={PROFILE.images.signature}
                alt="Sumit Upadhyay signature logo"
                className="footer-signature"
              />
              <div className="footer-socials">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Github size={15} /> {PROFILE.githubLabel}
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={15} /> {PROFILE.linkedinLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {PROFILE.name}. Crafted with Style 1 editorial precision.</span>
            <button type="button" className="footer-cli-link" onClick={() => openCliForTab('help')}>
              <Terminal size={13} /> Open Interactive CLI (`)
            </button>
          </div>
        </footer>
      </main>

      {resumeOpen && (
        <div
          className="resume-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setResumeOpen(false);
          }}
        >
          <section className="resume-viewer" role="dialog" aria-modal="true" aria-labelledby="resume-viewer-title">
            <header className="resume-viewer-header">
              <h2 id="resume-viewer-title">Resume</h2>
              <div className="resume-viewer-actions">
                <a
                  href="/resume/resume.pdf"
                  download="Sumit-Upadhyay-Resume.pdf"
                  className="resume-download-btn"
                >
                  <Download size={16} /> <span>Download</span>
                </a>
                <button
                  type="button"
                  className="resume-close-btn"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume viewer"
                  title="Close resume viewer"
                >
                  <X size={20} />
                </button>
              </div>
            </header>
            <div className="resume-document">
              <iframe src="/resume/resume.pdf" title="Sumit Upadhyay resume" />
            </div>
          </section>
        </div>
      )}

      {cliOpen && <CliMode onExit={() => setCliOpen(false)} initialTab={cliInitialTab} />}
      </div>
    </>
  );
}

export default App;
