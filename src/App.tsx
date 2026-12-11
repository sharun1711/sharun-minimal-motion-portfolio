import ProjectGallery from "./components/ProjectGallery";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sections = [
  { id: "home", number: "01", title: "Crafting Digital Experiences", subtitle: "Sharun — CSE Student & Developer" },
  { id: "about", number: "02", title: "About Me", subtitle: "Curious mind. Creative problem solver." },
  { id: "skills", number: "03", title: "My Skills", subtitle: "Technologies I work with" },
  { id: "projects", number: "04", title: "Selected Projects", subtitle: "Ideas transformed into experiences" },
  { id: "education", number: "05", title: "Education & Achievements", subtitle: "My learning journey" },
  { id: "contact", number: "06", title: "Let's Connect", subtitle: "Have an opportunity in mind?" },
];

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".portfolio-section").forEach((section) => {
        const content = section.querySelector(".section-content");

        gsap.fromTo(
          content,
          { opacity: 0.35, y: 65, scale: 0.96, rotateX: 3 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "center 50%",
              scrub: 1,
            },
          }
        );

        gsap.to(section, {
          scale: 0.96,
          opacity: 0.65,
          scrollTrigger: {
            trigger: section,
            start: "bottom 55%",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      gsap.fromTo(
        ".hero-title",
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={root}>
      <nav className="navigation">
        <a href="#home" className="logo">SHARUN.</a>
        <div>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title === "Education & Achievements" ? "Education" : section.title === "Selected Projects" ? "Projects" : section.title === "Crafting Digital Experiences" ? "Home" : section.title === "Let's Connect" ? "Contact" : section.title}
            </a>
          ))}
        </div>
      </nav>

      {sections.map((section, index) => (
        <section
          id={section.id}
          key={section.id}
          className={`portfolio-section section-${section.id}`}
        >
          <div className="section-content">
            <span className="section-number">{section.number} / 06</span>
            {index === 0 && <span className="eyebrow">PORTFOLIO — 2026</span>}
            <h1 className={index === 0 ? "hero-title" : ""}>{section.title}</h1>
            <p>{section.subtitle}</p>

            {section.id === "skills" && (
              <div className="skills-list">
                {["Java", "Python", "JavaScript", "React", "HTML5", "CSS3", "Spring Boot", "PostgreSQL"].map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            )}

           {section.id === "projects" && (
  <div className="projects-full-width">
    <ProjectGallery />
  </div>
)}
            {section.id === "about" && (
              <p className="description">
                I am a Computer Science student passionate about building
                useful digital experiences, exploring AI, and solving problems
                through technology.
              </p>
            )}

            {section.id === "education" && (
              <div className="project-placeholder">
                <p>COMPUTER SCIENCE & ENGINEERING</p>
                <span>GRT Institute of Engineering and Technology · CGPA 8.5</span>
              </div>
            )}

            
{section.id === "contact" && (
  <div className="contact-details">
    <a
      className="contact-link"
      href="mailto:sharuns184@gmail.com?subject=Portfolio%20Enquiry"
    >
      Email Me ↗
    </a>

<a
  className="contact-link"
  href="tel:+919445801973"
>
  Call Me ↗
</a>


    <div className="social-links">
      <a
        href="https://github.com/sharun1711"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub ↗
      </a>
      <a href="tel:+919445801973">
  +91 94458 01973 ↗
</a>

      <a
        href="https://www.linkedin.com/in/sharun-s-54988a382/"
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
