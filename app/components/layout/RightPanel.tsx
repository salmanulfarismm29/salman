"use client";

import { forwardRef, type ReactNode } from "react";

/**
 * RightPanel Props
 */
interface RightPanelProps {
  /** Child components (sections) to render */
  children: ReactNode;
}

/**
 * RightPanel Component
 * 
 * The main content area of the portfolio.
 * Acts as a standard container allowing the body scroll to handle the interaction.
 * Uses forwardRef to allow parent components to access the DOM element for scroll calculations.
 * 
 * @param props - Children to render in the content area
 * @param ref - Forward ref for scroll position calculations
 */
const RightPanel = forwardRef<HTMLElement, RightPanelProps>(({ children }, ref) => {
  return (
    <main
      ref={ref}
      id="main-content"
      className="right-panel"
    >
      <div className="content-container">
        {children}
      </div>

      <style jsx>{`
        .right-panel {
          position: relative;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        @media (min-width: 1025px) {
          .right-panel {
            padding: 6rem 4rem 2rem 4rem;
          }
        }

        .content-container {
          width: 100%;
          max-width: 680px;
        }
      `}</style>
    </main>
  );
});

RightPanel.displayName = "RightPanel";

export default RightPanel;
