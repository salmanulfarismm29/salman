import type { Project, Experience } from '../types';

/**
 * Projects Data
 * 
 * Collection of all portfolio projects with properly typed interfaces.
 */
export const PROJECTS_DATA: Project[] = [
    {
        id: "mes-erp",
        year: "2024",
        title: "MES School ERP System",
        madeAt: "Rayblaze Global Pvt Ltd",
        builtWith: ["Laravel", "PostgreSQL", "JavaScript", "Pest", "Docker"],
        description: "Developed a scalable ERP system with core modules for HR, Admission, and Parent Portal. Implemented RESTful APIs, reusable Blade components, and ensured reliability through Pest testing and custom Artisan automation.",
        link: "#",
        featured: true,
        image: "/assets/projects/project_1.jpg"
    },
    {
        id: "asas-builders",
        year: "2024",
        title: "Project Management System – ASAS Builders",
        madeAt: "Rayblaze Global Pvt Ltd",
        builtWith: ["NestJS", "Angular", "PostgreSQL"],
        description: "Built a construction-focused project management system with task tracking, reporting, and role-based access control using RESTful APIs.",
        link: "#",
        featured: true,
        image: "/assets/projects/project_1.jpg"
    },
    {
        id: "tbh-erp",
        year: "2024",
        title: "TBH Education ERP System",
        madeAt: "Rayblaze Global Pvt Ltd",
        builtWith: ["Laravel", "MySQL", "JavaScript", "Docker"],
        description: "Refactored and customized a School ERP into a tailored education management system, optimizing backend logic and key modules for performance and scalability.",
        link: "#",
        featured: true,
        image: "/assets/projects/project_1.jpg"
    },
    {
        id: "zephyr-crm",
        year: "2025",
        title: "Zephyr CRM System",
        madeAt: "Rayblaze Global Pvt Ltd",
        builtWith: ["Laravel", "MySQL", "Vue.js", "Sail"],
        description: "Developed a CRM platform with omnichannel lead and telephony integration, Razorpay payments, and optimized workflows.",
        link: "#",
        featured: true,
        image: "/assets/projects/project_1.jpg"
    },
    {
        id: "my-mahal",
        year: "2023",
        title: "My Mahal – Mahal Management System",
        madeAt: "HYZ Ventures",
        builtWith: ["Laravel", "Vue.js", "PostgreSQL"],
        description: "Developed a community management web application with multilingual support and optimized backend workflows for accessibility and performance.",
        link: "#",
        featured: false,
        image: "/assets/projects/project_1.jpg"
    }
];

/**
 * Experience Data
 * 
 * Work experience history with properly typed interfaces.
 */
export const EXPERIENCE_DATA: Experience[] = [
    {
        company: "Self-Employed",
        role: "Freelance Software Engineer",
        period: "OCTOBER 2025 — PRESENT",
        description: "Providing end-to-end technical consultancy and development services. Specializing in technical stack selection, architecture design, and building high-performance web applications that balance innovation with long-term stability.",
        tech: ["Full Stack Architecture", "Technical Consulting", "System Design", "Scalable Interfaces"],
        link: "#"
    },
    {
        company: "Rayblaze Global Pvt Ltd",
        role: "Software Engineer",
        period: "MAY 2024 — SEPTEMBER 2025",
        description: "Developed scalable ERP, CRM and Project Management systems focusing on RESTful APIs, automation and optimized workflows for construction and education sectors.",
        tech: ["Laravel", "PostgreSQL", "NestJs", "Angular", "Vue.js", "Docker", "Pest"],
        link: "https://www.rayblaze.com/"
    },
    {
        company: "HYZ Ventures",
        role: "Assistant Software Engineer",
        period: "FEBRUARY 2023 — APRIL 2024",
        description: "Developed a community management web application as a full-stack developer, implementing multi-language translation features and optimizing backend workflows.",
        tech: ["Laravel", "Vue.js", "PostgreSQL", "Translation Engine"],
        link: "https://hyzventures.com/"
    }
];
