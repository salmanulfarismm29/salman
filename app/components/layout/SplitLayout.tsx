"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import ScrollSpy from "./ScrollSpy";

/**
 * SplitLayout Props
 */
interface SplitLayoutProps {
  /** Child components (sections) to render in the right panel */
  children: ReactNode;
}

/**
 * SplitLayout Component
 * 
 * The main layout wrapper that handles the split-screen design.
 * Coordinates state between the LeftPanel (navigation/visuals) and RightPanel (content).
 * Optimized for a single-scroll experience using window-level scrolling.
 * 
 * Architecture:
 * - LeftPanel: Sticky positioning, contains nav and 3D canvas
 * - RightPanel: Scrollable content area
 * - ScrollSpy: Monitors viewport to update active section
 * 
 * @param props - Children to render in the content area
 */
export default function SplitLayout({ children }: SplitLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const rightPanelRef = useRef<HTMLElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const scrollToSection = useCallback((sectionId: string): void => {
    // Immediately set active state for responsive UI
    setActiveSection(sectionId);
    setIsScrolling(true);
    
    // Clear existing timeout if clicking rapidly
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    const container = rightPanelRef.current;
    if (!container) return;

    const section = container.querySelector<HTMLElement>(`[data-section="${sectionId}"]`);
    if (!section) return;

    // Calculate position relative to the document
    // Subtract offset to ensure section is within ScrollSpy detection area
    const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
    const offset = window.innerHeight * 0.2; // 20vh from top
    
    window.scrollTo({
      top: sectionTop - offset,
      behavior: "smooth",
    });

    // Re-enable ScrollSpy after scroll animation finishes (approx 800ms)
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
    }, 800);
  }, []);

  return (
    <div className="site-shell">
      <ScrollSpy onChange={setActiveSection} paused={isScrolling} />

      <LeftPanel
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />

      <RightPanel ref={rightPanelRef}>
        {children}
      </RightPanel>
    </div>
  );
}
