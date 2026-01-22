"use client";

/**
 * Contact Section
 * 
 * Emphasizes consulting services and technical advisory.
 * Makes it clear the user is available for stack selection and project guidance.
 */
export default function Contact() {
  return (
    <section data-section="contact" className="content-section">
      <header className="section-header">
        <h2>Contact</h2>
      </header>
      <div className="container contact-grid">
        <div className="contact-content">
          <div className="status-badge">
            <span className="pulsing-dot" />
            <span className="status-text">Available for Consulting & Projects</span>
          </div>
          
          <h3 className="contact-heading">Need help with stack selection or technical decisions?</h3>
          
          <p className="contact-text">
            I help startups and businesses make critical technology choices—from selecting 
            the right framework to architecting scalable systems. Whether you need guidance 
            on frontend interfaces, backend strategy, or full-stack development, reach out via{" "}
            <a href="mailto:salmanulfarismm29@gmail.com" className="inline-link">
              email
            </a>{" "}
            to discuss your project.
          </p>

          <div className="consultation-focus">
            <span className="focus-label">Consultation Focus:</span>
            <span className="focus-item">Stack Selection</span>
            <span className="focus-item">Technical Architecture</span>
            <span className="focus-item">Performance Audits</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .consultation-focus {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 2rem;
          align-items: center;
        }

        .focus-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 700;
          opacity: 0.4;
          width: 100%;
          margin-bottom: 0.5rem;
        }

        .focus-item {
          font-size: 0.85rem;
          padding: 0.5rem 1rem;
          background: rgba(var(--fg-rgb), 0.05);
          border: 1px solid rgba(var(--fg-rgb), 0.1);
          border-radius: 2rem;
          opacity: 0.8;
          font-weight: 500;
        }
        section[data-section="contact"] {
          min-height: 20vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 0;
          padding-bottom: 2rem !important;
        }

        .contact-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(var(--fg-rgb), 0.05);
          border-radius: 2rem;
          margin-bottom: 1.5rem;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--fg);
          border: 1px solid rgba(var(--fg-rgb), 0.1);
        }

        .pulsing-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          position: relative;
        }

        .pulsing-dot::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background-color: #10b981;
          opacity: 0.4;
          animation: pulse 2s infinite ease-out;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.4; }
          70% { transform: scale(3); opacity: 0; }
          100% { transform: scale(3); opacity: 0; }
        }

        .contact-heading {
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0 0 1rem;
          letter-spacing: -0.02em;
        }

        @media (min-width: 1025px) {
          .contact-heading {
            font-size: 2.2rem;
          }
        }

        .contact-text {
          font-size: 1.1rem;
          line-height: 1.7;
          opacity: 0.7;
          max-width: 520px;
          margin: 0;
        }

        .inline-link {
          color: var(--fg);
          text-decoration: underline;
          text-underline-offset: 4px;
          opacity: 1;
          font-weight: 500;
          transition: opacity 0.2s;
        }

        .inline-link:hover {
          opacity: 0.7;
        }
      `}</style>
    </section>
  );
}
