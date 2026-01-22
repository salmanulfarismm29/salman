"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ExperienceItem from "../components/layout/ExperienceItem";
import { EXPERIENCE_DATA } from "../utils/data";

gsap.registerPlugin(ScrollTrigger);

/**
 * Experience Section
 * 
 * Displays professional work history timeline with animated entrance.
 * Implements sibling dimming effect on hover for better focus.
 */
export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll(".experience-card-wrapper");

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

      gsap.from(".resume-cta", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".resume-cta",
          start: "top 95%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      data-section="experience"
      className="content-section"
      ref={sectionRef}
      aria-labelledby="experience-heading"
    >
      <header className="section-header">
        <h2 id="experience-heading">Experience - Salmanul Faris M M</h2>
      </header>

      <div className="container" ref={listRef}>
        <div className="experience-list">
          {EXPERIENCE_DATA.map((exp, index) => (
            <div key={index} className="experience-card-wrapper">
              <ExperienceItem {...exp} tech={exp.tech} />
            </div>
          ))}
        </div>

        <div className="resume-cta">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-link"
            title="Download Salmanul Faris M M Resume"
          >
            👉 View Full Résumé <span className="resume-arrow">→</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .experience-list {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        @media (min-width: 1025px) {
          .experience-list {
            gap: 1.5rem;
          }
        }

        .experience-list:hover :global(.experience-card) {
          opacity: 0.4;
          filter: grayscale(1);
          transition: opacity 0.4s ease, filter 0.4s ease;
        }

        .experience-card-wrapper {
          position: relative;
          z-index: 1;
        }

        .resume-cta {
          margin-top: 4rem;
          padding-bottom: 2rem;
          text-align: center;
        }

        @media (min-width: 1025px) {
          .resume-cta {
            margin-top: 3rem;
            text-align: left;
          }
        }

        .resume-link {
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          opacity: 0.6;
          transition: opacity 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          color: var(--fg);
        }

        .resume-link:hover {
          opacity: 1;
        }

        .resume-arrow {
          transition: transform 0.3s ease;
        }

        .resume-link:hover .resume-arrow {
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
}
