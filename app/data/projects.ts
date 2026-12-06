
export type Project = {
  id: number;
  name: string;
  category: string;
  description: string;
  year: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export const homeProjectsLimit = 3;

export const projects: Project[] = [
  {
    id: 1,
    name: "Project One",
    category: "WEB DEVELOPMENT",
    description: "A modern digital experience focused on performance and usability.",
    year: "2026",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/project-1.jpg",
    liveUrl: "#",
    featured: true,
  },
  {
    id: 2,
    name: "Project Two",
    category: "E-COMMERCE",
    description: "An e-commerce experience built for a seamless shopping journey.",
    year: "2026",
    technologies: ["WordPress", "WooCommerce", "PHP"],
    image: "/images/projects/project-2.jpg",
    liveUrl: "#",
    featured: true,
  },
  {
    id: 3,
    name: "Project Three",
    category: "WEB DEVELOPMENT",
    description: "A responsive website with a structured user experience.",
    year: "2025",
    technologies: ["React", "JavaScript", "CSS"],
    image: "/images/projects/project-3.jpg",
    featured: true,
  },
  {
    id: 4,
    name: "Project Four",
    category: "E-COMMERCE",
    description: "A digital storefront designed around the customer journey.",
    year: "2025",
    technologies: ["Salla", "CSS", "JavaScript"],
    image: "/images/projects/project-4.jpg",
    featured: false,
  },
];
