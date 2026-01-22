"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * About Section
 * 
 * Personal introduction and professional philosophy.
 * Each paragraph animates in sequentially for readability and emphasis.
 */
export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const paragraphs = containerRef.current?.querySelectorAll("p");
      
      if (paragraphs) {
        gsap.fromTo(paragraphs, 
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section data-section="about" className="content-section" aria-labelledby="about-heading">
      <header className="section-header">
        <h2 id="about-heading">About Salmanul Faris M M</h2>
      </header>

      <div className="container" ref={containerRef}>
        <p>
          I'm <strong>Salmanul Faris M M</strong>, a software engineer and technical consultant who helps businesses make 
          critical technology decisions. I specialize in turning ambitious ideas into 
          scalable, production-ready applications—guiding teams through stack selection, 
          architecture design, and implementation strategy.
        </p>

        <p>
          Whether you're a startup choosing your first tech stack, a founder validating 
          a technical approach, or a team scaling an existing product, I provide expert 
          guidance that balances innovation with pragmatism. My approach combines creative 
          problem-solving with battle-tested engineering principles.
        </p>

        <p>
          I work with clients to define technical roadmaps, select optimal frameworks, 
          and build systems that are maintainable, performant, and future-proof. From 
          modern frontend frameworks to backend architecture and deployment strategies, I bring 
          clarity to complex technical decisions.
        </p>

        <p>
          Currently available for consulting engagements, technical advisory, and 
          full-stack development projects. Let's build something exceptional together.
        </p>

        <div className="services-block">
          <h4 className="services-title">Consulting Specialties</h4>
          <ul className="services-list">
            <li>
              <strong>Technical Stack Selection:</strong> Choosing the right tools (Frontend, Backend, Databases) to balance development speed with long-term scale.
            </li>
            <li>
              <strong>Scalable Architecture:</strong> Designing systems that grow without friction, focused on clean code and robust infrastructure.
            </li>
            <li>
              <strong>Product Strategy:</strong> Guiding founders from early concepts to production-ready products with MVP-focused engineering.
            </li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .services-block {
          margin-top: 2rem;
          padding: 1.5rem;
          background: rgba(var(--fg-rgb), 0.03);
          border-left: 2px solid var(--fg);
          border-radius: 0 12px 12px 0;
        }

        @media (min-width: 1025px) {
          .services-block {
            margin-top: 3rem;
            padding: 2rem;
          }
        }

        .services-title {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
          font-weight: 700;
          opacity: 0.9;
        }

        .services-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .services-list li {
          font-size: 1rem;
          line-height: 1.6;
          opacity: 0.8;
          position: relative;
          padding-left: 1.5rem;
        }

        .services-list li::before {
          content: "—";
          position: absolute;
          left: 0;
          opacity: 0.4;
        }

        .services-list strong {
          color: var(--fg);
          font-weight: 600;
          display: block;
          margin-bottom: 0.25rem;
        }
      `}</style>
    </section>
  );
}
