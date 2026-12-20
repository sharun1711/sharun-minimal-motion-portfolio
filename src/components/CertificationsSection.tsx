import { useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, MouseEvent } from "react";
import { Award, X } from "lucide-react";
import { certifications } from "../data/portfolioData";
import type { CertificationItem } from "../data/portfolioData";

export default function CertificationsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const [supportsHover, setSupportsHover] = useState(true);

  useEffect(() => {
    const mobileMedia = window.matchMedia("(max-width: 760px)");
    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setIsMobileLayout(mobileMedia.matches);
      const allowHover = !mobileMedia.matches && hoverMedia.matches;
      setSupportsHover(allowHover);
      if (!allowHover) {
        setHoveredId(null);
      }
    };
    sync();
    mobileMedia.addEventListener("change", sync);
    hoverMedia.addEventListener("change", sync);
    return () => {
      mobileMedia.removeEventListener("change", sync);
      hoverMedia.removeEventListener("change", sync);
    };
  }, []);

  const activeId = hoveredId ?? pinnedId ?? focusedId;
  const activeCert =
    certifications.find((cert) => cert.id === activeId) ?? null;

  const closePreview = () => {
    setPinnedId(null);
    setHoveredId(null);
    setFocusedId(null);
  };

  const toggleCard = (certId: string) => {
    if (pinnedId === certId) {
      closePreview();
    } else {
      setPinnedId(certId);
    }
  };

  const handleCardClick = (
    e: MouseEvent<HTMLElement>,
    certId: string
  ) => {
    if ((e.target as HTMLElement).closest("a")) return;
    toggleCard(certId);
  };

  const handleCardKeyDown = (
    e: KeyboardEvent<HTMLElement>,
    certId: string
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard(certId);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePreview();
    }
  };

  const handleWrapperBlur = (e: FocusEvent<HTMLDivElement>) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (!nextTarget || !wrapperRef.current?.contains(nextTarget)) {
      setFocusedId(null);
    }
  };

  const handleWrapperKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && activeId) {
      e.preventDefault();
      closePreview();
    }
  };

  const renderPreviewPanel = (cert: CertificationItem) => {
    const hasValidImage = Boolean(cert.image && !failedImages[cert.id]);

    return (
      <div
        key={cert.id}
        className="glass-panel certificate-preview-panel"
        role="region"
        aria-label={`${cert.title} certificate preview`}
      >
        <div className="certificate-preview-header">
          <div>
            <span className="certificate-preview-kicker">
              <Award size={13} strokeWidth={1.75} aria-hidden="true" />
              {cert.kind}
              {cert.year ? ` · ${cert.year}` : ""}
            </span>
            <h3>{cert.title}</h3>
            <p>{cert.issuer}</p>
          </div>

          <button
            type="button"
            className="certificate-preview-close"
            aria-label="Close certificate preview"
            onClick={(e) => {
              e.stopPropagation();
              closePreview();
            }}
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="certificate-preview-frame">
          {hasValidImage ? (
            <img
              src={cert.image}
              alt={`${cert.title} certificate from ${cert.issuer}`}
              className="certificate-preview-img"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
              }
            />
          ) : (
            <div className="certificate-preview-placeholder">
              <Award size={28} strokeWidth={1.35} aria-hidden="true" />
              <span>Certificate preview not configured yet</span>
              <small>Add file at {cert.suggestedFile}</small>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={wrapperRef}
      className="certifications-wrapper"
      onBlur={handleWrapperBlur}
      onKeyDown={handleWrapperKeyDown}
    >
      <div className="certifications-grid">
        {certifications.map((cert) => {
          const isActive = activeId === cert.id;

          return (
            <div key={cert.id} className="credential-slot">
              <article
                className={`glass-panel credential-card${isActive ? " is-preview-active" : ""}`}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${cert.title} — ${cert.issuer}. Activate to preview certificate.`}
                onPointerEnter={(e) => {
                  if (supportsHover && e.pointerType === "mouse") {
                    setHoveredId(cert.id);
                  }
                }}
                onPointerLeave={(e) => {
                  if (supportsHover && e.pointerType === "mouse") {
                    setHoveredId((cur) => (cur === cert.id ? null : cur));
                  }
                }}
                onFocus={() => setFocusedId(cert.id)}
                onClick={(e) => handleCardClick(e, cert.id)}
                onKeyDown={(e) => handleCardKeyDown(e, cert.id)}
              >
                <div className="credential-top">
                  <span className="credential-kind">
                    <Award size={13} strokeWidth={1.75} aria-hidden="true" />
                    {cert.kind}
                  </span>
                  {cert.year && (
                    <span className="credential-year">{cert.year}</span>
                  )}
                </div>

                <h2>{cert.title}</h2>
                <p className="credential-issuer">{cert.issuer}</p>

                {(cert.credentialId || cert.credentialUrl) && (
                  <div className="credential-footer">
                    {cert.credentialId && (
                      <small>ID: {cert.credentialId}</small>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                )}
              </article>

              {isMobileLayout && isActive && renderPreviewPanel(cert)}
            </div>
          );
        })}
      </div>

      {!isMobileLayout && activeCert && renderPreviewPanel(activeCert)}
    </div>
  );
}
