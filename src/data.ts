import pinnedRepositories from "./pinned-repositories.json";
import type { Repository } from "./types";

export const profile = {
  name: "Alvin Mahmud",
  role: "Software Engineer",
  location: "New York, NY",
  email: "alvin.mahmud@gmail.com",
  phone: "(917) 572-0010",
  github: "https://github.com/alvinmahmud",
  linkedin: "https://www.linkedin.com/in/alvin-mahmud/",
  resumeUrl: "/assets/alvin_mahmud_resume.pdf",
  status: "Available to connect",
  tagline: "Full stack engineer building products from frontend to backend.",
} as const;

// Public Formspree endpoint; leave empty until the receiving form is configured.
export const contactFormEndpoint: string = "https://formspree.io/f/xeaggqba";

export const stack = [
  { title: "Frontend", items: ["React", "TypeScript", "HTML", "CSS"] },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Java", "Python", "Spring Boot"],
  },
  {
    title: "Cloud & DevOps",
    items: ["GCP", "Docker", "Kubernetes"],
  },
] as const;

export const metrics = [{ label: "Years Experience", value: "4+" }] as const;

// Refreshed from GitHub's pinned items during deployment, in profile order.
export const featuredRepos: Repository[] = pinnedRepositories;

export const projectDemoUrls: Record<string, string> = {
  ReactDex: "/ReactDex/",
  SuperMarioSurvivors: "/SuperMarioSurvivors/",
};

export const experience = [
  {
    role: "Software Engineer II",
    organization: "VCS Software",
    period: "Sep 2025 — Present",
    location: "Freehold, NJ",
  },
  {
    role: "Software Engineer",
    organization: "Fiserv (Clover)",
    period: "Jul 2022 — Dec 2024",
    location: "Berkeley Heights, NJ",
  },
  {
    role: "Software Engineer Research Assistant",
    organization: "Stony Brook University",
    period: "Jan 2021 — May 2021",
    location: "Stony Brook, NY",
  },
] as const;

export const education = [
  {
    role: "B.S. in Computer Information Systems",
    organization: "Stony Brook University",
    period: "2017 — 2021",
    location: "Stony Brook, NY",
  },
] as const;

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "SQL", "HTML/CSS"],
  },
  {
    title: "Frameworks & Technologies",
    items: [
      "React",
      "Node.js",
      "Express",
      "Spring Boot",
      "SQL Server",
      "REST APIs",
      "Kafka",
    ],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GCP",
      "Grafana",
      "Datadog",
      "GitHub Copilot",
      "Claude Code",
      "Cursor",
      "Codex",
    ],
  },
] as const;
