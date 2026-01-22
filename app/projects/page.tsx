"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { PROJECTS_DATA } from "../utils/data";

/**
 * ProjectArchive Page
 * 
 * Minimal table-style list of all projects (excluding featured ones from homepage).
 * Focuses on typography, clean spacing, and data density.
 * Implements sibling dimming on hover for better scanability.
 */
export default function ProjectArchive() {
  const containerRef = useRef<HTMLElement>(null);

  // Exclude featured projects from the archive
  const archiveProjects = PROJECTS_DATA.filter(p => !p.featured);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".archive-row", {
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
      });

      gsap.from(".archive-header", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="archive-container" ref={containerRef}>
      <div className="archive-inner">
        <header className="archive-header">
          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
          <h1 className="archive-title">Project Archive</h1>
        </header>

        <div className="archive-table-wrapper">
          <table className="archive-table">
            <thead>
              <tr>
                <th className="col-year">Year</th>
                <th className="col-project">Project</th>
                <th className="col-made">Made at</th>
                <th className="col-built">Built with</th>
                <th className="col-link text-right">Link</th>
              </tr>
            </thead>
            <tbody>
              {[...archiveProjects].reverse().map((project) => (
                <tr key={project.id} className="archive-row">
                  <td className="col-year tabular">{project.year}</td>
                  <td className="col-project font-bold">{project.title}</td>
                  <td className="col-made muted">{project.madeAt}</td>
                  <td className="col-built">
                    <div className="tech-tags">
                      {project.builtWith.map((tech, i) => (
                        <span key={i} className="tech-tag">
                          {tech}{i < project.builtWith.length - 1 && ","}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="col-link text-right">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-external-link"
                    >
                      {project.link !== "#" ? "VisitSite" : "Internal"} ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {archiveProjects.length === 0 && (
            <p className="empty-message">No archive projects found.</p>
          )}
        </div>
      </div>

      <style jsx>{`
        .archive-container {
          min-height: 100vh;
          padding: 4rem 1.5rem;
          background: var(--bg);
          color: var(--fg);
        }

        @media (min-width: 1025px) {
          .archive-container {
            padding: 6rem 4rem;
          }
        }

        .archive-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .archive-header {
          margin-bottom: 3rem;
        }

        @media (min-width: 1025px) {
          .archive-header {
            margin-bottom: 5rem;
          }
        }

        .back-link {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.6;
          transition: opacity 0.3s ease;
          display: inline-block;
          margin-bottom: 2rem;
        }

        .back-link:hover {
          opacity: 1;
        }

        .archive-title {
          font-size: 2.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0;
        }

        @media (min-width: 1025px) {
          .archive-title {
            font-size: 3.5rem;
          }
        }

        .archive-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .archive-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.95rem;
        }

        th {
          padding: 1rem 0.5rem;
          border-bottom: 1px solid rgba(var(--fg-rgb, 0,0,0), 0.1);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 600;
          opacity: 0.5;
        }

        td {
          padding: 1.25rem 0.5rem;
          border-bottom: 1px solid rgba(var(--fg-rgb, 0,0,0), 0.05);
          vertical-align: middle;
        }

        .archive-row {
          transition: opacity 0.4s ease, background 0.4s ease;
        }

        .col-made, .col-built {
          display: none;
        }

        @media (min-width: 1025px) {
          .col-made, .col-built {
            display: table-cell;
          }
          
          .archive-table:hover .archive-row {
            opacity: 0.4;
          }

          .archive-row:hover {
            opacity: 1 !important;
            background: rgba(var(--fg-rgb, 0,0,0), 0.02);
          }
        }

        .col-year { width: 15%; }
        .col-project { width: 65%; }
        .col-link { width: 20%; }

        @media (min-width: 1025px) {
          .col-year { width: 10%; }
          .col-project { width: 25%; }
          .col-made { width: 15%; }
          .col-built { width: 40%; }
          .col-link { width: 10%; }
        }

        .tabular { font-variant-numeric: tabular-nums; }
        .font-bold { font-weight: 600; }
        .text-right { text-align: right; }
        .muted { opacity: 0.6; }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          opacity: 0.6;
        }

        .project-external-link {
          font-size: 0.85rem;
          opacity: 0.6;
          transition: opacity 0.3s ease;
        }

        .archive-row:hover .project-external-link {
          opacity: 1;
        }

        .empty-message {
          padding: 4rem 0;
          opacity: 0.4;
          text-align: center;
          font-size: 0.9rem;
        }
      `}</style>
    </main>
  );
}
