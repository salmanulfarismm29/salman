/**
 * Core Type Definitions
 * 
 * Centralized type definitions for the entire portfolio application.
 * These types ensure type safety across all components and utilities.
 */

/**
 * Technology stack identifier
 */
export type TechStack = string;

/**
 * Project data structure
 */
export interface Project {
  /** Unique identifier for the project */
  id: string;
  
  /** Year the project was completed */
  year: string;
  
  /** Project title */
  title: string;
  
  /** Company or organization where the project was built */
  madeAt: string;
  
  /** Array of technologies used in the project */
  builtWith: TechStack[];
  
  /** Detailed project description */
  description: string;
  
  /** Project link (URL or '#' for internal/unavailable) */
  link: string;
  
  /** Whether this project should be featured prominently */
  featured: boolean;
  
  /** Path to project image */
  image: string;
}

/**
 * Work experience data structure
 */
export interface Experience {
  /** Company name */
  company: string;
  
  /** Job role/title */
  role: string;
  
  /** Employment period (formatted string) */
  period: string;
  
  /** Role description */
  description: string;
  
  /** Technologies used in this role */
  tech: TechStack[];
  
  /** Company website URL or '#' if unavailable */
  link: string;
}

/**
 * Component Props: ProjectRow
 */
export interface ProjectRowProps {
  /** Project title */
  title: string;
  
  /** Project description */
  description: string;
  
  /** Technologies used */
  builtWith: TechStack[];
  
  /** Project link */
  link: string;
  
  /** Project image path */
  image: string;
}

/**
 * Component Props: ProjectCard
 */
export interface ProjectCardProps {
  /** Project title */
  title: string;
  
  /** Project description */
  description: string;
  
  /** Technologies used */
  builtWith: TechStack[];
  
  /** Project link */
  link: string;
  
  /** Project image path */
  image: string;
}

/**
 * Component Props: ExperienceItem
 */
export interface ExperienceItemProps {
  /** Company name */
  company: string;
  
  /** Job role */
  role: string;
  
  /** Employment period */
  period: string;
  
  /** Role description */
  description: string;
  
  /** Technologies used */
  tech: TechStack[];
  
  /** Company link */
  link: string;
}

/**
 * Theme types
 */
export type Theme = 'light' | 'dark';

/**
 * Theme context type
 */
export interface ThemeContextType {
  /** Current theme */
  theme: Theme;
  
  /** Toggle between light and dark theme */
  toggleTheme: () => void;
}
