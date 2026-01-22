"use client";

import type { ExperienceItemProps } from "../../types";

/**
 * ExperienceItem Component
 * 
 * Individual experience entry displayed as a clickable card.
 * Mobile-first: Simple list item on small screens, premium glass card on desktop.
 */
export default function ExperienceItem({
  company,
  role,
  period,
  description,
  tech,
  link
}: ExperienceItemProps) {
  const isInternal = link === "#" || link.startsWith("/");

  return (
    <a
      href={link}
      target={isInternal ? "_self" : "_blank"}
      rel={isInternal ? "" : "noopener noreferrer"}
      className="experience-card"
      aria-label={`View role as ${role} at ${company}`}
    >
      <div className="card-content">
        <div className="card-header">
          <div className="header-meta">
            <span className="experience-period">{period}</span>
            <div className="role-company-wrapper">
              <h3 className="experience-role">{role}</h3>
              <span className="experience-company">
                <span className="company-name">{company}</span>
                <span className="arrow">↗</span>
              </span>
            </div>
          </div>
        </div>

        <p className="experience-description">{description}</p>

        <div className="experience-tech">
          {tech.map((item, index) => (
            <span key={index} className="tech-badge">{item}</span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-card {
          display: block;
          position: relative;
          text-decoration: none;
          color: inherit;
          padding: 1.5rem 0;
          border-bottom: 1px solid rgba(var(--fg-rgb), 0.1);
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
          outline: none;
          z-index: 1;
        }

        .experience-card:last-child {
          border-bottom: none;
        }

        @media (min-width: 1025px) {
          .experience-card {
            padding: 1rem 1.5rem;
            margin: 0 -1.5rem;
            border-radius: 12px;
            border: 1px solid transparent;
          }

          .experience-card:hover {
            transform: translateY(-4px);
            background: rgba(var(--fg-rgb), 0.03);
            border-color: rgba(var(--fg-rgb), 0.05);
            opacity: 1 !important;
            filter: grayscale(0) !important;
            z-index: 2;
          }

          [data-theme="dark"] .experience-card:hover {
             background: rgba(255, 255, 255, 0.05);
             border-color: rgba(255, 255, 255, 0.08);
          }
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        .card-header {
          margin-bottom: 0.75rem;
        }

        .header-meta {
          display: flex;
          flex-direction: column;
        }

        .experience-period {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          opacity: 0.6;
          margin-bottom: 0.5rem;
        }

        .role-company-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .experience-role {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0;
          color: var(--fg);
        }

        .experience-company {
          font-size: 1rem;
          opacity: 0.8;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .arrow {
          font-size: 0.8rem;
          transition: transform 0.3s ease;
        }

        .experience-card:hover .arrow {
          transform: translate(2px, -2px);
        }

        .experience-description {
          font-size: 0.95rem;
          line-height: 1.6;
          opacity: 0.8;
          margin: 1rem 0;
          max-width: 600px;
        }

        .experience-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .tech-badge {
          font-size: 0.75rem;
          opacity: 0.8;
          border-radius: 12px;
          background: rgba(var(--fg-rgb), 0.05);
          padding: 0.25rem 0.6rem;
          font-weight: 500;
        }
      `}</style>
    </a>
  );
}
