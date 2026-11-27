// Single source for the personal details shown across the site.
// Optional links render only once they are filled in.

export const site = {
  name: "Kawelo Wong",
  shortName: "KW",
  tagline: "Economics, philosophy and the software in between.",
  intro:
    "I studied Economics–Philosophy at Columbia and build software on the side: two apps I ship solo, and the technology behind a nonprofit I help run.",
  url: "https://kawelowong.com",
  github: "https://github.com/kawelo-wong",
  email: undefined as string | undefined,
  linkedin: "https://www.linkedin.com/in/kawelo-wong-07b506257/",
  youtube: "https://www.youtube.com/",
  instagram: "https://www.instagram.com/",
} as const;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  details: string[];
  stack: string[];
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "bloomer",
    name: "Bloomer",
    kind: "iOS journaling app",
    summary:
      "A local-first journal: entries live on the device first and sync in the background, so writing never waits on the network.",
    details: [
      "SQLite data layer on the device",
      "Custom bidirectional sync engine against Supabase",
      "Shipped through Xcode and TestFlight",
    ],
    stack: ["TypeScript", "React", "Rust", "Swift", "Tauri", "Tailwind"],
    href: "https://bloomerworld.com",
    linkLabel: "bloomerworld.com",
  },
  {
    slug: "noodle",
    name: "Noodle",
    kind: "Study-planning app",
    summary:
      "Turns syllabi and course documents into a plan: it parses what you upload, tracks deadlines and exams, and helps you study with LLM-assisted flows.",
    details: [
      "Document parsing for course material",
      "Deadline and exam tracking",
      "LLM-assisted study flows",
    ],
    stack: ["Python", "TypeScript", "PL/pgSQL", "Tailwind", "Supabase", "Railway"],
    href: "https://mindnoodle.app",
    linkLabel: "mindnoodle.app",
  },
  {
    slug: "nonprofit",
    name: "A World Ahead",
    kind: "Nonprofit · Chief of Staff, CTO & Secretary",
    summary:
      "A children's and environmental nonprofit. I built its website, designed and co-authored its 2030 Strategic Plan, and drafted the budget behind each target project.",
    details: [
      "Website design and engineering",
      "2030 Strategic Plan, co-author",
      "Operations, technology and board records",
    ],
    stack: ["TypeScript", "React", "TanStack Start", "Tailwind"],
  },
  {
    slug: "payload",
    name: "High-Altitude Payload",
    kind: "NASA Colorado Space Grant Consortium",
    summary:
      "Helped design and program a high-altitude payload for the NASA Colorado Space Grant Consortium.",
    details: ["Payload design", "Payload programming"],
    stack: [],
  },
];

export const education = [
  {
    school: "Columbia University",
    location: "New York, NY",
    credential: "B.A. in Economics–Philosophy; Minor in Computer Science",
    dates: "Sep 2023 – May 2026",
    note: "Research proposal on costly information acquisition and dynamic inconsistency, advised by Prof. Mark R. Dean.",
  },
  {
    school: "Orange Coast College",
    location: "Costa Mesa, CA",
    credential: "A.S. Natural Science; A.A. Liberal Arts",
    dates: "Jan 2021 – May 2024",
    note: "President’s List; Phi Theta Kappa Honor Society.",
  },
] as const;

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "Rust", "Swift", "Java", "R", "SQL"] },
  { group: "Frameworks", items: ["React", "Tauri", "Tailwind", "TanStack"] },
  { group: "Data", items: ["SQLite", "Supabase / PostgreSQL", "FRED API", "sf · ggplot2 · QGIS"] },
  { group: "Tools", items: ["Git", "LaTeX", "Excel", "Xcode"] },
] as const;
