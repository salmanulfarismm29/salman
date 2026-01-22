"use client";

import { useEffect } from "react";

/**
 * ScrollSpy Props
 */
interface ScrollSpyProps {
  /** Callback fired when the active section changes */
  onChange: (sectionId: string) => void;
  
  /** If true, ScrollSpy will not trigger updates (useful during click scrolling) */
  paused?: boolean;
}

/**
 * ScrollSpy Component
 * 
 * Monitors which section is currently in the viewport using a simpler,
 * more reliable scroll-based approach that checks section positions directly.
 * 
 * @param props - onChange callback to notify about section changes
 */
export default function ScrollSpy({ onChange, paused = false }: ScrollSpyProps): null {
  useEffect(() => {
    if (paused) return;

    const updateActiveSection = () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-section]");
      if (sections.length === 0) return;

      const scrollPosition = window.scrollY + window.innerHeight * 0.3; // Check at 30% from top
      
      // Check if we're at the bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
      
      if (isAtBottom) {
        // Always activate the last section when at bottom
        const lastSection = sections[sections.length - 1];
        const lastId = lastSection.dataset.section;
        if (lastId) {
          onChange(lastId);
        }
        return;
      }

      // Find the section that the scroll position is currently within
      let activeSection: HTMLElement | null = null;
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionBottom = sectionTop + rect.height;
        
        // Check if scroll position is within this section
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          activeSection = section;
        }
      });

      // If we found an active section, update
      if (activeSection && activeSection.dataset.section) {
        onChange(activeSection.dataset.section);
      } else {
        // Fallback: find the closest section above the scroll position
        let closestSection: HTMLElement | null = null;
        let closestDistance = Infinity;
        
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;
          const distance = Math.abs(scrollPosition - sectionTop);
          
          if (scrollPosition >= sectionTop && distance < closestDistance) {
            closestDistance = distance;
            closestSection = section;
          }
        });
        
        if (closestSection && closestSection.dataset.section) {
          onChange(closestSection.dataset.section);
        }
      }
    };

    // Initial check
    updateActiveSection();

    // Add scroll listener with throttling
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Also run on resize to handle viewport changes
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [onChange, paused]);

  return null;
}
