"use client";

import Image from "next/image";
import type { ProjectRowProps } from "../../types";

/**
 * ProjectRow Component
 * 
 * Featured project row.
 * Refined Zooming: Image zooms INSIDE the wrapper on hover (premium editorial feel),
 * rather than the wrapper itself scaling.
 */
export default function ProjectRow({
    title,
    description,
    builtWith,
    image
}: ProjectRowProps) {
    return (
        <div
            className="project-row"
            aria-label={`Project: ${title}`}
        >
            <div className="row-content">
                <div className="project-image-wrapper">
                    <Image
                        src={image}
                        alt={title}
                        width={400}
                        height={240}
                        className="project-thumb"
                        style={{ objectFit: "cover" }}
                    />
                </div>

                <div className="project-info">
                    <h3 className="project-title">{title}</h3>
                    <p className="project-description">{description}</p>
                    
                    <div className="project-tech">
                        {builtWith.map((tech, index) => (
                            <span key={index} className="tech-badge">{tech}</span>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .project-row {
          display: block;
          position: relative;
          padding: 2.5rem 0;
          border-bottom: 1px solid rgba(var(--fg-rgb), 0.1);
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
          z-index: 1;
        }

        .project-row:last-child {
          border-bottom: none;
        }

        .row-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 1025px) {
          .project-row {
            padding: 2rem;
            margin: 0 -2rem;
            border-radius: 16px;
            border: 1px solid transparent;
          }

          .project-row:hover {
            background: rgba(var(--fg-rgb), 0.03);
            border-color: rgba(var(--fg-rgb), 0.05);
            opacity: 1 !important;
            filter: grayscale(0) !important;
            z-index: 2;
          }

          .row-content {
            flex-direction: row;
            align-items: flex-start;
          }
        }

        .project-image-wrapper {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(var(--fg-rgb), 0.05);
          border: 1px solid rgba(var(--fg-rgb), 0.1);
          flex-shrink: 0;
          position: relative;
        }

        @media (min-width: 1025px) {
          .project-image-wrapper {
            width: 130px;
            height: 85px;
            aspect-ratio: auto;
          }
        }

        /* PREMIUM ZOOM: Scale the image, not the container */
        :global(.project-thumb) {
          transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1) !important;
          width: 100%;
          height: 100%;
        }

        .project-row:hover :global(.project-thumb) {
          transform: scale(1.1);
        }

        @media (min-width: 1025px) {
          .project-row:hover .project-image-wrapper {
            border-color: rgba(var(--fg-rgb), 0.2);
            box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.15);
          }
        }

        .project-info {
          flex: 1;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0 0 1rem;
          color: var(--fg);
          letter-spacing: -0.01em;
        }

        .project-description {
          font-size: 1rem;
          line-height: 1.6;
          opacity: 0.7;
          margin: 0.75rem 0 1.25rem;
          max-width: 520px;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .tech-badge {
          font-size: 0.7rem;
          opacity: 0.6;
          border-radius: 20px;
          background: rgba(var(--fg-rgb), 0.05);
          padding: 0.3rem 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border: 1px solid rgba(var(--fg-rgb), 0.05);
        }
      `}</style>
        </div>
    );
}
