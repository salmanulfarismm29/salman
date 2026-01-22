"use client";

/**
 * Footer Component
 * 
 * Premium footer with refined typography and useful navigation.
 * Includes copyright, tech stack credits, and a back-to-top link.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <hr className="footer-divider" />
      <div className="footer-content">
        <div className="footer-main">
          <p className="copyright">
            © {currentYear} Salmanul Faris M M
          </p>
          <p className="tagline">
            Crafted with creative vision and technical precision
          </p>
        </div>
        
        <div className="footer-meta">
          <p className="tech-stack">
            Engineered for high performance & modern scale
          </p>
          <button 
            onClick={scrollToTop}
            className="back-to-top"
            aria-label="Scroll to top"
          >
            ↑ Back to Top
          </button>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          padding-top: 2rem;
          padding-bottom: 3rem;
        }

        .footer-divider {
          border: none;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent, 
            var(--fg), 
            transparent
          );
          opacity: 0.08;
          margin-bottom: 2.5rem;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 2rem;
        }

        .footer-main {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .copyright {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          opacity: 0.7;
          margin: 0;
        }

        .tagline {
          font-size: 0.75rem;
          letter-spacing: 0.03em;
          opacity: 0.4;
          margin: 0;
          font-style: italic;
        }

        .footer-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.75rem;
        }

        .tech-stack {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.3;
          margin: 0;
          font-weight: 500;
        }

        .back-to-top {
          background: none;
          border: none;
          padding: 0;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          color: inherit;
          opacity: 0.5;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .back-to-top:hover {
          opacity: 1;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 1.5rem;
          }

          .footer-meta {
            align-items: center;
          }
        }
      `}</style>
    </footer>
  );
}
