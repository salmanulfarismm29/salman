"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectRow from "../components/layout/ProjectRow";
import { PROJECTS_DATA } from "../utils/data";

gsap.registerPlugin(ScrollTrigger);

/**
 * Projects Section (Featured)
 * 
 * Displays the first 4 featured projects in a horizontal row layout.
 * Implements sibling dimming on hover for better visual hierarchy.
 */
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Show ONLY featured projects (Home page)
  const featuredProjects = PROJECTS_DATA.filter(p => p.featured).slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll(".project-row-wrapper");

      if (items && listRef.current) {
        gsap.fromTo(items, 
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 85%",
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      data-section="projects"
      className="content-section"
      ref={sectionRef}
      aria-labelledby="projects-heading"
    >
      <header className="section-header">
        <h2 id="projects-heading">Selected Projects by Salmanul Faris M M</h2>
      </header>

      <div className="container" ref={listRef}>
        <div className="projects-list">
          {featuredProjects.map((project) => (
            <div key={project.id} className="project-row-wrapper">
              <ProjectRow {...project} />
            </div>
          ))}
        </div>

        <div className="archive-cta">
          <Link href="/projects" className="archive-link" title="Explore Salmanul Faris M M Project Archive">
            → View Full Project Archive
          </Link>
        </div>
      </div>

      <style jsx>{`
        .projects-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 1025px) {
          .projects-list {
            gap: 1rem;
          }
        }

        .projects-list:hover :global(.project-row) {
          opacity: 0.4;
          filter: grayscale(1);
          transition: opacity 0.4s ease, filter 0.4s ease;
        }

        .project-row-wrapper {
          position: relative;
          z-index: 1;
        }

        .archive-cta {
          margin-top: 4rem;
          padding-bottom: 2rem;
          text-align: center;
        }

        @media (min-width: 1025px) {
          .archive-cta {
            margin-top: 3rem;
            padding-bottom: 1rem;
            text-align: left;
          }
        }

        .archive-link {
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          opacity: 0.6;
          transition: all 0.3s ease;
          text-transform: uppercase;
          font-weight: 600;
          display: inline-block;
          color: var(--fg);
        }

        .archive-link:hover {
          opacity: 1;
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
}
