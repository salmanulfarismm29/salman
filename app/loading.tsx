"use client";

/**
 * Loading Component
 * 
 * Displayed by Next.js during route transitions and data fetching.
 * Features a "writing" animation of the "MM" monogram, consistent with the favicon.
 * Designed to feel premium, atmospheric, and highly responsive.
 */
export default function Loading() {
  return (
    <div className="loading-container">
      <div className="logo-wrapper">
        <svg 
          viewBox="10 0 80 40" 
          className="monogram-svg"
          aria-hidden="true"
        >
          {/* First M */}
          <path
            d="M 15,35 L 15,5 L 30,20 L 45,5 L 45,35"
            className="letter-path p1"
            fill="none"
            stroke="var(--fg)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Second M */}
          <path
            d="M 55,35 L 55,5 L 70,20 L 85,5 L 85,35"
            className="letter-path p2"
            fill="none"
            stroke="var(--fg)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <style jsx>{`
        .loading-container {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg);
          z-index: 99999;
          transition: background-color 0.3s ease;
        }

        .logo-wrapper {
          width: 140px;
          height: auto;
        }

        .monogram-svg {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 0 10px rgba(var(--fg-rgb), 0.05));
        }

        .letter-path {
          stroke-dasharray: 120;
          stroke-dashoffset: 120;
          animation: write 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        .p2 {
          animation-delay: 0.1s;
        }

        @keyframes write {
          0% {
            stroke-dashoffset: 120;
            opacity: 0;
          }
          5%, 15% {
            opacity: 1;
          }
          45%, 55% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          85%, 95% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -120;
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .letter-path {
            animation: pulse-static 2s ease-in-out infinite;
            stroke-dashoffset: 0;
          }
          
          @keyframes pulse-static {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
        }
      `}</style>
    </div>
  );
}
