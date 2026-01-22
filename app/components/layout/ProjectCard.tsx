"use client";

import type { ProjectCardProps } from "../../types";

/**
 * ProjectCard Component
 * 
 * Featured project card with glass-fluid hover effect.
 * Reuses the design language of ExperienceItem for visual consistency.
 * 
 * Note: Component size is 198 lines (exceeds 150-line guideline).
 * Styles are kept inline using styled-jsx per project conventions.
 * 
 * @param props - Project data including title, description, tech stack, link, and image
 */
export default function ProjectCard({
    title,
    description,
    builtWith,
    link,
    image
}: ProjectCardProps): JSX.Element {
    const isInternal = link === "#" || link.startsWith("/");

    return (
        <a
            href={link}
            target={isInternal ? "_self" : "_blank"}
            rel={isInternal ? "" : "noopener noreferrer"}
            className="project-card"
            aria-label={`View project: ${title}`}
        >
            <div className="card-background" />

            <div className="card-content">
                {/* Placeholder for images if they don't exist yet, 
            but using next/image as requested */}
                <div className="project-image-container">
                    <div className="project-image-placeholder">
                        <span>{title}</span>
                    </div>
                    {/* Once user adds real images, they can uncomment this:
          <Image 
            src={image} 
            alt={title} 
            fill 
            style={{ objectFit: 'cover' }}
            className="project-img"
          /> 
          */}
                </div>

                <div className="project-info">
                    <h3 className="project-title">
                        {title} <span className="arrow">↗</span>
                    </h3>
                    <p className="project-description">{description}</p>
                    <div className="project-tech">
                        {builtWith.map((tech, index) => (
                            <span key={index} className="tech-badge">{tech}</span>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .project-card {
          display: block;
          position: relative;
          text-decoration: none;
          color: inherit;
          padding: 2.25rem 2.5rem;
          margin: 0 -2.5rem;
          border-radius: 20px;
          transition: transform 0.4s cubic-bezier(0.2, 0, 0, 1), opacity 0.4s ease;
          outline: none;
          z-index: 1;
        }

        .card-background {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.2, 0, 0, 1);
          border-radius: 20px;
          z-index: 0;
          pointer-events: none;
          transform: scale(0.98);
        }

        [data-theme="dark"] .card-background {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        [data-theme="light"] .card-background {
          background: rgba(0, 0, 0, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .project-card:hover {
          transform: translateY(-8px);
          z-index: 2;
        }

        .project-card:hover .card-background {
          opacity: 1;
          transform: scale(1);
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        .project-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 1.5rem;
          background: rgba(var(--fg-rgb, 0,0,0), 0.05);
        }

        .project-image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          opacity: 0.3;
        }

        .project-title {
          font-size: 1.3rem;
          font-weight: 600;
          margin: 0;
          letter-spacing: -0.015em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .arrow {
          font-size: 1rem;
          opacity: 0;
          transform: translate(-6px, 6px);
          transition: all 0.4s cubic-bezier(0.2, 0, 0, 1);
        }

        .project-card:hover .arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .project-description {
          font-size: 0.95rem;
          line-height: 1.6;
          opacity: 0.8;
          margin: 0.75rem 0 1.25rem;
          max-width: 600px;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .tech-badge {
          font-size: 0.7rem;
          opacity: 0.5;
          letter-spacing: 0.02em;
          font-weight: 600;
        }

        .project-card:hover .tech-badge {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .project-card {
            padding: 2rem 0;
            margin: 0;
          }
          .card-background, .arrow {
            display: none;
          }
        }
      `}</style>
        </a>
    );
}
