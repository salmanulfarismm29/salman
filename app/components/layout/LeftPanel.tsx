"use client";

import HeroCanvas from "../canvas/HeroCanvas";
import Navigation from "./Navigation";
import SocialLinks from "../common/SocialLinks";
import useTheme from "../theme/useTheme";

/**
 * LeftPanel Props
 */
interface LeftPanelProps {
  /** Currently active section ID */
  activeSection: string;
  
  /** Callback fired when user clicks a navigation item */
  onSectionClick: (sectionId: string) => void;
}

/**
 * LeftPanel Component
 * 
 * Sticky panel containing branding (Identity), navigation, and the 3D particle field.
 * Handles theme switching and branding internally.
 */
export default function LeftPanel({ activeSection, onSectionClick }: LeftPanelProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="left-panel">
      {/* Particle background */}
      <div className="canvas-background">
        <HeroCanvas />
        <div className="canvas-overlay" />
      </div>

      {/* Content container */}
      <div className="left-panel-content">
        <div className="identity-section">
          <div className="branding">
            <h1>SALMANUL FARIS M M</h1>
            <p className="role">Software Engineer & Technical Consultant</p>
            <p className="description">
              Expert Software Engineer crafting high-performance digital experiences. <strong>Salmanul Faris M M</strong> specializes in scalable systems architecture and visionary technical strategy.
            </p>
          </div>

          <div className="nav-wrapper">
            <Navigation
              activeSection={activeSection}
              onSectionClick={onSectionClick}
            />
          </div>
        </div>

        <div className="theme-toggle-container">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="theme-toggle-btn"
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
          <div className="divider" />
          <SocialLinks />
        </div>
      </div>

      <style jsx>{`
        .left-panel {
          position: relative;
          width: 100%;
          height: auto;
          min-height: 50vh;
          overflow: hidden;
        }

        @media (min-width: 1025px) {
          .left-panel {
            position: sticky;
            top: 0;
            width: 35vw;
            min-width: 380px;
            height: 100vh;
          }
        }

        .canvas-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          opacity: 0.4;
        }

        .canvas-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--bg) 50%, rgba(var(--bg-rgb), 0.9) 70%, transparent 100%);
          z-index: 1;
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
        }

        .left-panel-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 4rem 1.5rem;
          pointer-events: none;
          text-shadow: 0 2px 10px rgba(var(--bg-rgb), 0.5);
        }

        @media (min-width: 1025px) {
          .left-panel-content {
            justify-content: space-between;
            align-items: flex-start;
            padding: 6rem 4rem 6rem 6rem;
          }
        }

        .identity-section {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        @media (min-width: 1025px) {
          .identity-section {
            gap: 4rem;
          }
        }

        .branding {
          width: 100%;
          text-align: left;
          pointer-events: auto;
        }

        .branding h1 {
          margin: 0;
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: var(--fg);
        }

        @media (min-width: 1025px) {
          .branding h1 {
            font-size: 2.5rem;
          }
        }

        .role {
          margin: 0.75rem 0 1.25rem;
          font-size: 1.1rem;
          color: var(--fg);
          font-weight: 500;
          opacity: 1;
        }

        @media (min-width: 1025px) {
          .role {
            font-size: 1.2rem;
          }
        }

        .description {
          margin: 0;
          max-width: 480px;
          opacity: 0.6;
          font-size: 1rem;
          line-height: 1.6;
        }

        @media (min-width: 1025px) {
          .description {
            max-width: 320px;
          }
        }

        .nav-wrapper {
          width: 100%;
          pointer-events: auto;
        }

        .theme-toggle-container {
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 2rem;
          width: 100%;
          margin-top: 3rem;
        }

        @media (min-width: 1025px) {
          .theme-toggle-container {
            margin-top: 0;
          }
        }

        .divider {
          width: 1px;
          height: 20px;
          background: var(--fg);
          opacity: 0.2;
        }

        .theme-toggle-btn {
          background: none;
          border: none;
          padding: 0;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          color: inherit;
          opacity: 0.5;
          transition: opacity 0.3s;
          font-weight: 600;
        }

        .theme-toggle-btn:hover {
          opacity: 1;
        }
      `}</style>
    </aside>
  );
}
