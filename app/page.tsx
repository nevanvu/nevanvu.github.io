import type { CSSProperties } from "react";
import { CardLightController } from "@/components/CardLightController";
import { PipelineController } from "@/components/PipelineController";
import { ProjectDialogController } from "@/components/ProjectDialogController";
import { StageIcon } from "@/components/StageIcon";
import { Welcome } from "@/components/Welcome";
import {
  about,
  certifications,
  contact,
  experience,
  focus,
  offCourt,
  profile,
  projects,
  stages,
  type Certification,
  type Interest,
  type Project,
  type ProjectDetails,
} from "@/content";


type StageId = (typeof stages)[number]["id"];

function Stage({ id, gate, children }: { id: StageId; gate?: boolean; children: React.ReactNode }) {
  const label = stages.find((s) => s.id === id)!.label;
  return (
    // The slot gives each stage a full screen of room; the section inside
    // stays content-sized so its sticky head lets go once the panel passes.
    <div className="stage-slot">
      <section id={id} className="stage" data-stage data-gate={gate || undefined} aria-labelledby={`${id}-title`}>
        {/* Sticks under the site header while the stage is on screen, so you can watch it pass. */}
        <div className="stage-head">
          <span className="stage-node" aria-hidden="true">
            <StageIcon />
          </span>
          <span className="stage-status" aria-hidden="true" />
          <h2 id={`${id}-title`} className="stage-title">
            {label}
          </h2>
        </div>
        <div className="stage-body">{children}</div>
      </section>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="brand-icon">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" className="line-icon">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

// A page with a folded corner, for the resume link.
function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" className="line-icon">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

// Line icons for the Off court interests, drawn to match the pin.
function InterestIcon({ id }: { id: Interest["id"] }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false" className="line-icon">
      {id === "food" && (
        <>
          <path d="M3.5 12h17a8.5 8.5 0 0 1-17 0Z" />
          <path d="M13 9.5 16.5 3M16 9.5l4.5-5" />
        </>
      )}
      {id === "raptors" && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5v17M3.5 12h17" />
          <path d="M6 6a9 9 0 0 1 0 12M18 6a9 9 0 0 0 0 12" />
        </>
      )}
    </svg>
  );
}

// Toronto skyline silhouette for the Food and culture card, seen from the lake.
// The CN Tower is drawn to its real proportions (553 m, main pod at 346 m,
// SkyPod at 447 m) and sits at the centre so narrow cards only crop the edges.
function TorontoSkyline() {
  return (
    <svg
      className="skyline"
      viewBox="0 0 480 120"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      {/* condos to the west */}
      <path d="M0 120V96h14v24ZM16 120V84h10v36ZM28 120V94h4v-4h8v30ZM42 120V78h10v42ZM54 120V88h14v32ZM70 120V72h10v48Z" />
      <path d="M82 120V86h4v-4h10v38ZM98 120V92h12v28ZM112 120V80h12v40ZM126 120V86h12v34ZM140 120V76h10v44ZM152 120V90h12v30ZM166 120V98h10v22Z" />
      {/* Rogers Centre */}
      <path d="M178 120v-12c4-7 14-10 26-10s22 3 26 10v12Z" />
      {/* CN Tower */}
      <path d="M246.3 120L245.3 113L244.5 105.9L243.8 98.9L243.2 91.8L242.7 84.8L242.3 77.8L242 70.7L241.8 63.7L241.7 56.6L241.7 49.6L241.8 48.7L247 46.2L247.3 46L247.3 43.6L245.4 42.3L245.8 41.9L245.8 40.8L242.2 39.3L241.2 38.5L241.1 25.7L242.3 24.6L242.3 22.9L240.9 22.1L240.8 13.3L240.6 12.7L240.4 4.8L240.2 2L239.8 2L239.6 4.8L239.4 12.7L239.2 13.3L239.1 22.1L237.7 22.9L237.7 24.6L238.9 25.7L238.8 38.5L237.8 39.3L234.2 40.8L234.2 41.9L234.6 42.3L232.7 43.6L232.7 46L233 46.2L238.2 48.7L238.3 49.6L238.3 56.6L238.2 63.7L238 70.7L237.7 77.8L237.3 84.8L236.8 91.8L236.2 98.9L235.5 105.9L234.7 113L233.7 120Z" />
      {/* financial district to the east */}
      <path d="M250 120v-10h22v10ZM274 120V74h12v46ZM288 120V66l7-4 7 4v54ZM304 120V56h14v64ZM310.5 56v-6h1v6ZM320 120V70h12v50ZM334 120V64h4v-2h8v58Z" />
      <path d="M348 120V76h12v44ZM362 120V68h12v52ZM376 120V82h14v38ZM392 120V74h10v46ZM404 120V88h14v32ZM420 120V80h10v40ZM432 120V94h14v26ZM448 120V86h12v34ZM462 120v-18h18v18Z" />
    </svg>
  );
}

// The uOttawa emblem. The source is black on light grey; the filter turns
// darkness into white ink and lightness into transparency, so it sits
// cleanly on the glass. Decorative: the text beside it names the university.
function UOttawaMark({ src }: { src: string }) {
  return (
    <svg className="school-mark" viewBox="0 0 141 160" width="141" height="160" aria-hidden="true" focusable="false">
      <filter id="uottawa-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.36 -0.36 -0.36 0 1.03" />
      </filter>
      <image href={src} width="141" height="160" filter="url(#uottawa-ink)" />
    </svg>
  );
}

// A company logo (EDC's, from edc.ca's header), turned white by CSS and set on
// a tile filled with the brand colour, like an app icon. Decorative: the org
// name sits beside it.
function OrgLogo({ src }: { src: string }) {
  return <img className="org-logo" src={src} width={78} height={28} alt="" decoding="async" />;
}

// Stands in for a company logo on roles without one, such as self-directed
// building, so every role's tile lines up.
function BuildIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" focusable="false" className="line-icon">
      <path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.5 5.5l-3 13" />
    </svg>
  );
}

// The Azure "A" mark, in its own blue gradients, beside the certification.
// Decorative: the text beside it names the certification.
function AzureLogo() {
  return (
    <svg viewBox="0 0 96 96" width="16" height="16" focusable="false" className="ms-logo">
      <defs>
        <linearGradient id="azure-a" x1="58.97" y1="12.7" x2="31.92" y2="92.39" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#114a8b" />
          <stop offset="1" stopColor="#0669bc" />
        </linearGradient>
        <linearGradient id="azure-b" x1="67.42" y1="49.55" x2="61.16" y2="51.67" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopOpacity="0.3" />
          <stop offset="0.07" stopOpacity="0.2" />
          <stop offset="0.32" stopOpacity="0.1" />
          <stop offset="0.62" stopOpacity="0.05" />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="azure-c" x1="63.46" y1="10.36" x2="93.15" y2="89.47" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3ccbf4" />
          <stop offset="1" stopColor="#2892df" />
        </linearGradient>
      </defs>
      <path
        fill="url(#azure-a)"
        d="M33.34 6.54h26.04l-27.03 80.1a4.15 4.15 0 0 1-3.94 2.81H8.15a4.14 4.14 0 0 1-3.93-5.47L29.4 9.37a4.15 4.15 0 0 1 3.94-2.83Z"
      />
      <path
        fill="#0078d4"
        d="M71.18 60.26H29.88a1.91 1.91 0 0 0-1.3 3.31l26.53 24.76a4.17 4.17 0 0 0 2.85 1.12h23.38Z"
      />
      <path
        fill="url(#azure-b)"
        d="M33.34 6.54a4.12 4.12 0 0 0-3.95 2.88L4.25 83.92a4.14 4.14 0 0 0 3.91 5.54h20.79a4.44 4.44 0 0 0 3.4-2.9l5.02-14.78 17.9 16.7a4.24 4.24 0 0 0 2.67.98h23.29L71.02 60.26l-29.78.01L59.47 6.54Z"
      />
      <path
        fill="url(#azure-c)"
        d="M66.6 9.36a4.14 4.14 0 0 0-3.93-2.82H33.65a4.15 4.15 0 0 1 3.93 2.82l25.18 74.62a4.15 4.15 0 0 1-3.93 5.47h29.02a4.15 4.15 0 0 0 3.93-5.47Z"
      />
    </svg>
  );
}

// Each certification names its logo in content.ts; this maps the name to
// the drawing.
const certLogos: Record<NonNullable<Certification["logo"]>, () => React.ReactElement> = {
  azure: AzureLogo,
};

// Only finished projects are shown; ones marked placeholder wait in content.ts.
const shownProjects = projects.filter((p) => !p.placeholder);

// A right chevron, the cue that a link opens more here rather than leaving.
function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" className="line-icon">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

// An up-right arrow, the cue that a link leaves the site.
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" className="line-icon">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

// Links to other sites open in a new tab so the portfolio stays open behind them.
// Screen readers hear that the link opens a new tab.
function ExternalLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Square headshot, cut out of its studio backdrop (Apple's on-device Vision
// subject lift), warmed slightly, and set over a ribbed metal surface with a
// soft light gradient, desaturated to read like brushed aluminium ("Ribbed
// metal surface with light gradient" by Adrien Olichon on Unsplash, Unsplash
// License). AVIF, WebP and JPEG at 320px and 640px; the browser picks the
// smallest file that stays sharp. Regenerate these when the photo changes.
function Headshot() {
  const base = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/headshot`;
  const set = (ext: string) => `${base}-320.${ext} 320w, ${base}-640.${ext} 640w`;
  const sizes = "(min-width: 960px) 17rem, 7rem";
  return (
    <picture className="hero-photo">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${base}-640.jpg`}
        srcSet={set("jpg")}
        sizes={sizes}
        width={640}
        height={640}
        alt={`Portrait of ${profile.name}`}
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}

// Scotiabank Arena before a Raptors game, along the foot of the Raptors card the
// way the skyline sits under Food and culture. AVIF, WebP and JPEG at 640px
// and 1200px, made from the original with sharp; regenerate if it changes.
function ArenaPhoto() {
  const base = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/raptors-arena`;
  const set = (ext: string) => `${base}-640.${ext} 640w, ${base}-1200.${ext} 1200w`;
  const sizes = "(min-width: 960px) 27rem, 90vw";
  return (
    <picture className="arena-photo">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${base}-1200.jpg`}
        srcSet={set("jpg")}
        sizes={sizes}
        width={1200}
        height={675}
        alt="Scotiabank Arena lit red for the anthem before a Raptors game, the Canadian flag on the scoreboard"
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const resumeHref = `${base}${profile.resume}`;
  // The room behind the glass: public/room.jpg, with a plain dark fallback.
  const roomStyle = { "--room": `url("${base}/room.jpg")` } as CSSProperties;

  return (
    <>
      <div className="room" style={roomStyle} aria-hidden="true" />

      <Welcome style={roomStyle} />

      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top">
            {profile.name}
          </a>
          <nav className="stage-nav" aria-label="Sections">
            <ol>
              {stages.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} data-nav-for={s.id}>
                    <span className="nav-dot" aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
            <span className="nav-pill" data-nav-pill aria-hidden="true" />
          </nav>
          <div className="header-actions">
            <a
              className="icon-button header-github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon />
            </a>
          </div>
        </div>
        <span className="page-progress" data-page-progress aria-hidden="true" />
      </header>

      <main id="top" className="pipeline" data-pipeline>
        <div className="rail" aria-hidden="true">
          <span className="rail-fill" />
          <span className="rail-head" />
        </div>

        <section className="hero stage" data-trigger aria-labelledby="hero-title">
          <span className="stage-node" aria-hidden="true">
            <StageIcon />
          </span>
          <p className="hero-availability stage-title">{profile.availability}</p>
          <div className="stage-body">
            <Headshot />
            <div className="hero-text">
              <h1 id="hero-title" className="hero-name reveal">
                {profile.name}
              </h1>
              <p className="hero-headline reveal">{profile.headline}</p>
              {/* Two facts, each with its icon in a matching slot: the uOttawa
                  emblem beside the school line, a pin beside the location. */}
              <ul className="hero-facts reveal">
                <li>
                  <span className="fact-icon" aria-hidden="true">
                    <UOttawaMark src={`${base}/uottawa-mark.png`} />
                  </span>
                  <span>{profile.intro}</span>
                </li>
                <li>
                  <span className="fact-icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <span>{profile.location}</span>
                </li>
              </ul>
              <div className="actions reveal">
                <a className="button button-primary" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <ExternalLink className="button" href={resumeHref}>
                  <DocIcon />
                  View resume
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>

        <Stage id="about">
          {/* The first line is the headline statement; the rest of the story
              sits beside the focus areas below it. */}
          <p className="about-lead">{about[0]}</p>
          <div className="about-row">
            <div className="about-text">
              {about.slice(1).map((p) => (
                <p key={p} className="prose">
                  {p}
                </p>
              ))}
              {certifications.length > 0 && (
                <div className="about-certs">
                  <h3 id="certs-title" className="about-label cert-label">
                    Certifications
                  </h3>
                  <ul className="certs" aria-labelledby="certs-title">
                    {certifications.map((cert) => {
                      const Logo = cert.logo && certLogos[cert.logo];
                      // The issuer is left out when the name already says it.
                      const meta = [!cert.name.includes(cert.issuer) && cert.issuer, cert.code, cert.issued]
                        .filter(Boolean)
                        .join(" · ");
                      return (
                        <li key={cert.name} className="cert">
                          {Logo && (
                            <span className="cert-icon" aria-hidden="true">
                              <Logo />
                            </span>
                          )}
                          <p className="cert-body">
                            {/* With a credential page the name itself is the link,
                                so verifying adds no extra button to the line. */}
                            {cert.verify ? (
                              <ExternalLink href={cert.verify} className="cert-name cert-link">
                                {cert.name}
                                <ArrowIcon />
                              </ExternalLink>
                            ) : (
                              <span className="cert-name">{cert.name}</span>
                            )}
                            {meta && (
                              <>
                                {" "}
                                <span className="cert-meta">
                                  <span aria-hidden="true">· </span>
                                  {meta}
                                </span>
                              </>
                            )}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
            <div className="about-focus">
              <h3 id="focus-title" className="about-label">
                Focus areas
              </h3>
              <ul className="focus-grid" aria-labelledby="focus-title">
                {focus.map((f, i) => (
                  <li key={f}>
                    <span className="focus-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Stage>

        <Stage id="experience">
          <ol className="jobs">
            {experience.map((role) => (
              <li key={`${role.title}-${role.org}`} className="job job-marked">
                <span
                  className={role.brand ? "job-mark job-mark-brand" : "job-mark"}
                  style={role.brand ? ({ "--brand": role.brand } as React.CSSProperties) : undefined}
                  aria-hidden="true"
                >
                  {role.logo ? <OrgLogo src={`${base}${role.logo}`} /> : <BuildIcon />}
                </span>
                <div className="job-body">
                  <div className="job-head">
                    <h3 className="job-title">
                      {role.title}
                      <span className="job-org">{role.org}</span>
                    </h3>
                    {/* On desktop this slot is exactly one title line tall, so the
                        dates and the Present capsule both centre on the title. */}
                    <div className="job-when">
                      <p className="job-meta" data-current={role.dates.includes("Present") || undefined}>
                        {role.dates}
                      </p>
                    </div>
                  </div>
                  <ul className="job-points">
                    {role.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Stage>

        <Stage id="projects">
          {/* Placeholders stay out of the page until they're real projects.
              The first project is the lead: a featured card, full width on
              wide screens, with the rest in a row of tiles beneath it. Only
              the links in each card's footer are clickable. */}
          <ul className="projects">
            {shownProjects.map((project, i) => (
              <li key={i} className="project" data-featured={i === 0 || undefined}>
                <h3 className="project-title">{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-foot">
                  <ul className="stack" aria-label="Built with">
                    {project.stack.map((tool, j) => (
                      <li key={j}>{tool}</li>
                    ))}
                  </ul>
                  {(project.details || project.repo || project.live) && (
                    <p className="project-links">
                      {/* With a write-up, "Explore project" opens it in a pop-up. */}
                      {project.details && (
                        <a
                          href={`#${project.details.slug}`}
                          className="project-link project-explore"
                          data-project-open={project.details.slug}
                          aria-haspopup="dialog"
                        >
                          Explore project<span className="sr-only"> {project.name}</span>
                          <ChevronIcon />
                        </a>
                      )}
                      {project.repo && (
                        <ExternalLink href={project.repo} className="project-link">
                          View code<span className="sr-only"> for {project.name}</span>
                          <ArrowIcon />
                        </ExternalLink>
                      )}
                      {project.live && (
                        <ExternalLink href={project.live} className="project-link">
                          Live site<span className="sr-only"> for {project.name}</span>
                          <ArrowIcon />
                        </ExternalLink>
                      )}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Stage>

        <Stage id="off-court">
          <p className="prose">{offCourt.lead}</p>
          <ul className="interests">
            {offCourt.interests.map((interest) => (
              <li key={interest.id} className="interest" data-interest={interest.id}>
                <div className="interest-head">
                  <span className="interest-icon" aria-hidden="true">
                    {interest.id === "raptors" ? (
                      <img className="team-logo" src={`${base}/raptors-logo.png`} width={160} height={160} alt="" />
                    ) : (
                      <InterestIcon id={interest.id} />
                    )}
                  </span>
                  <div>
                    <h3 className="interest-name">{interest.name}</h3>
                    <p className="interest-meta">{interest.meta}</p>
                  </div>
                </div>
                <p className="interest-text">{interest.text}</p>
                {interest.id === "food" && <TorontoSkyline />}
                {interest.id === "raptors" && <ArenaPhoto />}
              </li>
            ))}
          </ul>
        </Stage>

        <Stage id="contact" gate>
          <p className="contact-lead">{contact.lead}</p>
          <div className="actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <ExternalLink className="button" href={profile.linkedin}>
              Connect on LinkedIn
            </ExternalLink>
          </div>
          <ul className="contact-links">
            <li>
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
            </li>
            <li>
              <a href={resumeHref} download>
                Resume
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
          </ul>
        </Stage>
      </main>

      <footer className="site-footer">
        <p>
          © {year} {profile.name}
        </p>
      </footer>

      {shownProjects.map(
        (project) => project.details && <ProjectDialog key={project.details.slug} project={project} details={project.details} />,
      )}

      <PipelineController />
      <ProjectDialogController />
      <CardLightController />
    </>
  );
}

// The full write-up for one project, in a native <dialog>: the browser traps
// focus inside it, closes it on Esc and makes the page behind it inert.
// ProjectDialogController opens it from the card and keeps the URL in step.
function ProjectDialog({ project, details }: { project: Project; details: ProjectDetails }) {
  const titleId = `${details.slug}-dialog-title`;
  return (
    <dialog className="project-dialog" data-project-dialog={details.slug} aria-labelledby={titleId}>
      <button type="button" className="dialog-close" data-dialog-close aria-label="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" className="line-icon">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <div className="dialog-scroll">
        <p className="dialog-tech">{details.tech ?? project.stack.join(" · ")}</p>
        <h2 id={titleId} className="dialog-title">
          {project.name}
        </h2>
        <p className="dialog-intro">{details.intro}</p>

        {details.media && (
          <img
            className="dialog-media"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${details.media.src}`}
            alt={details.media.alt}
            width={details.media.width}
            height={details.media.height}
            loading="lazy"
            decoding="async"
          />
        )}

        {details.results && (
          <section className="dialog-section" aria-labelledby={`${details.slug}-results`}>
            <h3 id={`${details.slug}-results`} className="dialog-heading">
              Results
            </h3>
            <dl className="dialog-results">
              {details.results.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {details.steps && (
          <section className="dialog-section" aria-labelledby={`${details.slug}-how`}>
            <h3 id={`${details.slug}-how`} className="dialog-heading">
              How it works
            </h3>
            <ol className="dialog-steps">
              {details.steps.map((step) => (
                <li key={step.name}>
                  <span className="dialog-step-name">{step.name}</span>
                  <span className="dialog-step-text">{step.text}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {details.highlights && (
          <section className="dialog-section" aria-labelledby={`${details.slug}-inside`}>
            <h3 id={`${details.slug}-inside`} className="dialog-heading">
              Inside the project
            </h3>
            <ul className="dialog-highlights">
              {details.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )}

        {(project.repo || project.live) && (
          <div className="actions dialog-actions">
            {project.repo && (
              <ExternalLink href={project.repo} className="button button-primary">
                View on GitHub
                <ArrowIcon />
              </ExternalLink>
            )}
            {project.live && (
              <ExternalLink href={project.live} className="button">
                Live site
                <ArrowIcon />
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
