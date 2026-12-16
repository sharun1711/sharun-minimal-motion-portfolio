import { useState, useRef } from "react";
import type { PointerEvent, KeyboardEvent } from "react";
import { Layers } from "lucide-react";
import { projects } from "../data/portfolioData";
import "./ProjectGallery.css";

export default function ProjectGallery() {
  const [active, setActive] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const dragged = useRef(false);

  const move = (direction: number) => {
    setActive(
      (current) => (current + direction + projects.length) % projects.length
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

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      move(1);
    }
  };

  const markImageFailed = (projectId: string) => {
    setFailedImages((prev) =>
      prev[projectId] ? prev : { ...prev, [projectId]: true }
    );
  };

  const project = projects[active];
  const showDetailImage = !failedImages[project.id];

  return (
    <div className="gallery-layout">
      {/* LEFT: Curved project gallery */}
      <div className="gallery-left">
        <div
          className="gallery"
          role="region"
          aria-label="Project showcase carousel"
          onKeyDown={handleStageKeyDown}
        >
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
                  key={item.id}
                  type="button"
                  className={`gallery-card ${
                    position === 0 ? "active-card" : ""
                  }`}
                  aria-pressed={position === 0}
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
                  {!failedImages[item.id] && (
                    <img
                      className="project-preview"
                      src={item.image}
                      alt={`${item.name} preview`}
                      loading="lazy"
                      onError={() => markImageFailed(item.id)}
                    />
                  )}

                  <span className="card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="card-project-name">{item.name}</span>

                  <span className="card-project-type">{item.category}</span>

                  <span className="card-tech">{item.tech}</span>
                </button>
              );
            })}
          </div>

          <div className="gallery-information glass-panel">
            <span>{project.featured ? "FLAGSHIP PROJECT" : "SELECTED PROJECT"}</span>
            <h2>{project.name}</h2>
            <p>{project.category}</p>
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

            <span className="gallery-counter">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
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
      <div className="project-details glass-panel" key={project.id}>
        <div className="project-details-image">
          {showDetailImage ? (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              loading="lazy"
              onError={() => markImageFailed(project.id)}
            />
          ) : (
            <div className="project-image-fallback">
              <Layers size={28} strokeWidth={1.35} aria-hidden="true" />
              <span>{project.name}</span>
              <small>Preview available at public{project.image}</small>
            </div>
          )}
        </div>

        <div className="project-details-content">
          <div className="project-meta-row">
            <span>
              PROJECT {String(active + 1).padStart(2, "0")}
            </span>
            {project.featured && (
              <span className="project-flagship-badge">Flagship</span>
            )}
          </div>

          <h2>{project.name}</h2>

          <p className="project-overview">{project.overview}</p>

          <h4>TECHNOLOGIES</h4>
          <p>{project.tech}</p>

          <h4>KEY CAPABILITIES</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          {(project.github || project.demo) && (
            <div className="project-links">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo ↗
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
