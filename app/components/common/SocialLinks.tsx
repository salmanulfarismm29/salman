"use client";

import { useState } from "react";

const SOCIAL_DATA = [
  {
    name: "Email Salmanul Faris M M",
    url: "mailto:salmanulfarismm29@gmail.com",
    isEmail: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    name: "Salmanul Faris M M on LinkedIn",
    url: "https://linkedin.com/in/salmanulfarismm29",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: "Salmanul Faris M M on Instagram",
    url: "https://instagram.com/salmanulfarismm",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export default function SocialLinks() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("salmanulfarismm29@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <nav className="social-row" aria-label="Social Links - Salmanul Faris M M">
      {SOCIAL_DATA.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target={link.isEmail ? "_self" : "_blank"}
          rel={link.isEmail ? "" : "noopener noreferrer"}
          onClick={link.isEmail ? handleCopy : undefined}
          className={`social-icon-btn ${link.isEmail && copied ? "copied" : ""}`}
          aria-label={link.name}
          title={link.name}
        >
          {link.isEmail && copied ? (
             <span style={{ fontSize: '0.7em', fontWeight: 600, whiteSpace: "nowrap" }}>Copied</span>
          ) : link.icon}
        </a>
      ))}

      <style jsx>{`
        .social-row {
          display: flex;
          gap: 1.25rem;
          margin-top: 0;
          pointer-events: auto;
        }

        .social-icon-btn {
          color: var(--fg);
          opacity: 0.5;
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .social-icon-btn:hover {
          opacity: 1;
          transform: translateY(-2px);
          color: var(--fg);
        }

        .social-icon-btn.copied {
          color: #10b981;
          opacity: 1;
        }
      `}</style>
    </nav>
  );
}
