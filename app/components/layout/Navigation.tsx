"use client";

/**
 * Navigation item structure
 */
interface NavItem {
  id: string;
  label: string;
}

/**
 * Navigation items configuration
 */
const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
];

/**
 * Navigation Props
 */
interface NavigationProps {
  /** Currently active section ID */
  activeSection: string;
  
  /** Callback fired when user clicks a navigation item */
  onSectionClick: (sectionId: string) => void;
}

/**
 * Navigation Component
 * 
 * Renders the vertical menu and handles section switching via smooth scrolling.
 * Highlights the active section and provides keyboard navigation support.
 * 
 * @param props - Active section and click handler
 */
export default function Navigation({ activeSection, onSectionClick }: NavigationProps) {
  return (
    <nav className="left-nav">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onSectionClick(item.id)}
            aria-current={isActive ? "true" : undefined}
            className={`nav-item ${isActive ? "active" : ""}`}
          >
            {item.label}
          </button>
        );
      })}

      <style jsx>{`
        .left-nav {
          margin-top: 4rem;
        }

        /* The Horizontal Line Indicator */
        .nav-item::before {
          content: "";
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          height: 1px; /* Horizontal line */
          width: 25px; /* Lengthy start */
          background: var(--fg);
          opacity: 0.4;
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
        }

        .nav-item {
          display: block;
          position: relative;
          background: none;
          border: none;
          padding: 0.6rem 0 0.6rem 3rem; /* More padding for line space */
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          letter-spacing: 0.12em;
          cursor: pointer;
          opacity: 0.6;
          font-weight: 500;
          text-align: left;
          color: var(--fg);
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
          width: 100%;
        }

        .nav-item:hover {
          opacity: 1;
          padding-left: 3.5rem; /* Slide text */
        }

        .nav-item:hover::before {
          width: 45px; /* Extend line on hover */
          opacity: 1;
        }

        .nav-item.active {
          font-size: 1.1rem;
          opacity: 1;
          font-weight: 700;
          padding-left: 3.5rem;
        }

        .nav-item.active::before {
          width: 45px; /* Extended active line */
          opacity: 1;
          height: 2px; /* Slightly thicker */
        }
      `}</style>
    </nav>
  );
}
