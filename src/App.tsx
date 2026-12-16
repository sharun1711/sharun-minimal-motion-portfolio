import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  ChevronDown,
  Cloud,
  Database,
  GraduationCap,
  Layout,
  MapPin,
  Server,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";
import gsap from "gsap";
import CertificationsSection from "./components/CertificationsSection";
import ProjectGallery from "./components/ProjectGallery";
import {
  aboutParagraphs,
  achievements,
  educationList,
  navSections,
  profileInfo,
  skillCategories,
} from "./data/portfolioData";
import { scrollToSection } from "./main";

const categoryIcons: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  ai: Sparkles,
  cloud: Cloud,
};

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [hasProfilePhoto, setHasProfilePhoto] = useState(true);
  const [expandedAchievement, setExpandedAchievement] = useState<string | null>(
    achievements[0]?.id ?? null
  );

  useEffect(() => {
    if (!root.current) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.utils.toArray<HTMLElement>(".portfolio-section").forEach((section) => {
          const content = section.querySelector(".section-content");
          if (!content) return;

          gsap.fromTo(
            content,
            { opacity: 0.4, y: 50, scale: 0.97, rotateX: 2 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                end: "top 35%",
                scrub: 0.9,
              },
            }
          );

          gsap.to(section, {
            scale: 0.97,
            opacity: 0.72,
            scrollTrigger: {
              trigger: section,
              start: "bottom 55%",
              end: "bottom top",
              scrub: 0.9,
            },
          });
        });

        gsap.fromTo(
          ".hero-title",
          { y: 70, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          ".hero-photo-frame",
          { y: 36, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.15,
            delay: 0.12,
            ease: "power3.out",
          }
        );
      },
      root
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!root.current) return;

    const sectionElements = Array.from(
      root.current.querySelectorAll<HTMLElement>(".portfolio-section")
    );
    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-32% 0px -45% 0px",
        threshold: [0, 0.1, 0.35],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAnchorNav = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    scrollToSection(id);
  };

  const totalSections = String(navSections.length).padStart(2, "0");

  return (
    <main ref={root}>
      <nav className="navigation" aria-label="Primary">
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleAnchorNav(e, "home")}
        >
          {profileInfo.brand}
        </a>
        <div className="nav-links">
          {navSections.map((section) => {
            const isActive = activeSection === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`nav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleAnchorNav(e, section.id)}
              >
                {section.navLabel}
              </a>
            );
          })}
        </div>
      </nav>

      {navSections.map((section, index) => (
        <section
          id={section.id}
          key={section.id}
          className={`portfolio-section section-${section.id}`}
        >
          <div className="section-content">
            {index === 0 ? (
              <div className="hero-layout">
                <div className="hero-intro">
                  <span className="section-number">
                    {section.number} / {totalSections}
                  </span>
                  <span className="eyebrow">
                    PORTFOLIO — 2026 · {profileInfo.location.toUpperCase()}
                  </span>
                  <h1 className="hero-title">{profileInfo.heroHeading}</h1>
                  <p className="hero-role">{profileInfo.role}</p>
                  <p className="hero-description">
                    {profileInfo.heroDescription}
                  </p>

                  <div className="hero-actions">
                    <a
                      href="#projects"
                      className="contact-link"
                      onClick={(e) => handleAnchorNav(e, "projects")}
                    >
                      View My Work ↗
                    </a>
                    <a
                      href="#contact"
                      className="contact-link contact-link--glass"
                      onClick={(e) => handleAnchorNav(e, "contact")}
                    >
                      Contact Me ↗
                    </a>
                  </div>

                  <div className="hero-social-links">
                    <a
                      href={profileInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={profileInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>

                <div className="hero-photo-frame glass-panel">
                  <div className="hero-photo-inner">
                    <div
                      className="hero-photo-placeholder"
                      aria-hidden={hasProfilePhoto}
                    >
                      <User className="hero-photo-icon" strokeWidth={1.35} />
                    </div>
                    {hasProfilePhoto && (
                      <img
                        src={profileInfo.portraitSrc}
                        alt={profileInfo.name}
                        className="hero-photo-img"
                        onLoad={(e) => {
                          if (e.currentTarget.naturalWidth === 0) {
                            setHasProfilePhoto(false);
                          }
                        }}
                        onError={() => setHasProfilePhoto(false)}
                      />
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <span className="section-number">
                  {section.number} / {totalSections}
                </span>
                <h1>{section.title}</h1>
                <p>{section.subtitle}</p>
              </>
            )}

            {section.id === "about" && (
              <div className="glass-panel about-panel">
                <div className="about-copy">
                  {aboutParagraphs.map((paragraph) => (
                    <p key={paragraph} className="description">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="about-meta">
                  <span>
                    <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                    {profileInfo.location}
                  </span>
                  <span>
                    <GraduationCap
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    GRT Institute of Engineering and Technology
                  </span>
                </div>
              </div>
            )}

            {section.id === "skills" && (
              <div className="skills-categories">
                {skillCategories.map((group) => {
                  const Icon = categoryIcons[group.id] ?? Layout;

                  return (
                    <div
                      key={group.id}
                      className="glass-panel skills-category-card"
                    >
                      <div className="skills-category-header">
                        <Icon
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <h2>{group.category}</h2>
                      </div>
                      <div className="skills-list">
                        {group.items.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {section.id === "projects" && (
              <div className="projects-full-width">
                <ProjectGallery />
              </div>
            )}

            {section.id === "education" && (
              <div className="education-timeline">
                {educationList.map((edu) => (
                  <div
                    key={edu.id}
                    className={`education-timeline-item${edu.isCurrent ? " is-current" : ""}`}
                  >
                    <span className="education-node" aria-hidden="true" />
                    <article className="glass-panel education-card">
                      <div className="education-header">
                        <div className="education-heading">
                          <span className="education-degree">{edu.label}</span>
                          {edu.institutions ? (
                            <ul className="education-school-list">
                              {edu.institutions.map((school) => (
                                <li key={school}>{school}</li>
                              ))}
                            </ul>
                          ) : (
                            <h2>{edu.title}</h2>
                          )}
                        </div>
                        {edu.period && (
                          <span className="education-period">{edu.period}</span>
                        )}
                      </div>
                      <div className="education-meta">
                        {edu.details.map((detail) => (
                          <span key={detail}>{detail}</span>
                        ))}
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            )}

            {section.id === "certifications" && <CertificationsSection />}

            {section.id === "achievements" && (
              <div className="achievements-list">
                {achievements.map((item) => {
                  const isExpanded = expandedAchievement === item.id;

                  return (
                    <article
                      key={item.id}
                      className="glass-panel achievement-card"
                    >
                      <div className="achievement-header">
                        <div className="achievement-heading">
                          <span className="achievement-badge">
                            <Trophy
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            {item.recognition} · {item.year}
                          </span>
                          <h2>{item.title}</h2>
                          <p className="achievement-organizers">
                            Organized by {item.organizers}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="achievement-toggle"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedAchievement(isExpanded ? null : item.id)
                          }
                        >
                          <span>{isExpanded ? "Collapse" : "Details"}</span>
                          <ChevronDown
                            size={15}
                            className={isExpanded ? "is-rotated" : ""}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="achievement-body">
                          <p>{item.description}</p>
                          {item.image && (
                            <div className="achievement-image">
                              <img
                                src={item.image}
                                alt={`${item.title} certificate`}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {section.id === "contact" && (
              <div className="glass-panel contact-details">
                <div className="contact-actions">
                  <a
                    className="contact-link"
                    href={`mailto:${profileInfo.email}?subject=Portfolio%20Enquiry`}
                  >
                    Email Me ↗
                  </a>

                  <a
                    className="contact-link contact-link--glass"
                    href={profileInfo.phoneHref}
                  >
                    Call Me ↗
                  </a>
                </div>

                <div className="contact-direct-meta">
                  <span>{profileInfo.email}</span>
                  <span>{profileInfo.location}</span>
                </div>

                <div className="social-links">
                  <a
                    href={profileInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a href={profileInfo.phoneHref}>
                    {profileInfo.phoneDisplay} ↗
                  </a>
                  <a
                    href={profileInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            )}
          </div>
          <span className="side-index">{section.number}</span>
        </section>
      ))}
    </main>
  );
}
