
import { useState, useRef } from "react";
import type { PointerEvent } from "react";
import "./ProjectGallery.css";

const projects = [
  {
    name: "ExamMate AI",
    type: "AI Powered Learning",
    tech: "React · Spring Boot · PostgreSQL",
    color: "#dce7e8",
    image: "/projects/exammate.png",
    overview: "Add your ExamMate AI project description here.",
    features: [
      "Add your first key feature",
      "Add your second key feature",
      "Add your third key feature",
    ],
    github: "",
    demo: "",
  },
  {
    name: "Jarvis AI",
    type: "Intelligent AI Assistant",
    tech: "Python · AI · FastAPI",
    color: "#e7e1d8",
    image: "/projects/jarvis.png",
    overview: "Add your Jarvis AI project description here.",
    features: [
      "Add your first key feature",
      "Add your second key feature",
      "Add your third key feature",
    ],
    github: "",
    demo: "",
  },
  {
    name: "LiveKit Agent",
    type: "Real-time Voice AI",
    tech: "Python · LiveKit",
    color: "#e5e0ec",
    image: "/projects/livekit.png",
    overview: "Add your LiveKit Agent project description here.",
    features: [
      "Add your first key feature",
      "Add your second key feature",
      "Add your third key feature",
    ],
    github: "",
    demo: "",
  },
  {
    name: "Birthday Experience",
    type: "Interactive Web Design",
    tech: "HTML · CSS · JavaScript",
    color: "#eee0e0",
    image: "/projects/birthday.png",
    overview: "Add your birthday website description here.",
    features: [
      "Add your first key feature",
      "Add your second key feature",
      "Add your third key feature",
    ],
    github: "",
    demo: "",
  },
];

export default function ProjectGallery() {
  const [active, setActive] = useState(0);

  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const dragged = useRef(false);

  const move = (direction: number) => {
    setActive(
      (current) =>
        (current + direction + projects.length) % projects.length
    );
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
    dragged.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    const distance = e.clientX - dragStartX.current;

    if (Math.abs(distance) > 45) {
      dragged.current = true;
      move(distance < 0 ? 1 : -1);
    }

    isDragging.current = false;
  };

  const handleCardClick = (index: number) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }

    setActive(index);
  };

  const project = projects[active];

  return (
    <div className="gallery-layout">

      {/* LEFT: Curved project gallery */}
      <div className="gallery-left">
        <div className="gallery">

          <div
            className="gallery-stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              isDragging.current = false;
            }}
          >
            {projects.map((item, index) => {
              const rawOffset = index - active;

              const position =
                rawOffset > projects.length / 2
                  ? rawOffset - projects.length
                  : rawOffset < -projects.length / 2
                    ? rawOffset + projects.length
                    : rawOffset === projects.length / 2
                      ? -rawOffset
                      : rawOffset;

              const angle = position * 0.55;
              const radius = 155;

              const x = Math.sin(angle) * radius;
              const z = (Math.cos(angle) - 1) * radius;

              const distance = Math.abs(position);
              const rotation = -position * 22;
              const scale = Math.max(0.72, 1 - distance * 0.09);

              return (
                <button
                  key={item.name}
                  type="button"
                  className={`gallery-card ${
                    position === 0 ? "active-card" : ""
                  }`}
                  style={{
                    background: item.color,
                    transform: `
                      translate(-50%, -50%)
                      translate3d(${x}px, 0, ${z}px)
                      rotateY(${rotation}deg)
                      scale(${scale})
                    `,
                    opacity: distance > 2 ? 0 : 1,
                    zIndex: 20 - distance,
                  }}
                  onClick={() => handleCardClick(index)}
                >
                  <img
                    className="project-preview"
                    src={item.image}
                    alt={`${item.name} preview`}
                  />

                  <span className="card-number">
                    0{index + 1}
                  </span>

                  <span className="card-project-name">
                    {item.name}
                  </span>

                  <span className="card-project-type">
                    {item.type}
                  </span>

                  <span className="card-tech">
                    {item.tech}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="gallery-information">
            <span>SELECTED PROJECT</span>
            <h2>{project.name}</h2>
            <p>{project.type}</p>
            <small>{project.tech}</small>
          </div>

          <div className="gallery-controls">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => move(-1)}
            >
              ←
            </button>

            <span>
              0{active + 1} / 0{projects.length}
            </span>

            <button
              type="button"
              aria-label="Next project"
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: Selected project details */}
      <div className="project-details" key={project.name}>

        <div className="project-details-image">
          <img
            src={project.image}
            alt={`${project.name} preview`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="project-details-content">
          <span>PROJECT 0{active + 1}</span>

          <h2>{project.name}</h2>

          <p className="project-overview">
            {project.overview}
          </p>

          <h4>TECHNOLOGIES</h4>
          <p>{project.tech}</p>

          <h4>KEY FEATURES</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
