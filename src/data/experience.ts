export type ExperienceItem = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  description: string;
  features: string[];
  focusAreas?: string[];
  tech: string[];
  github?: string;
};

export const experienceItems: ExperienceItem[] = [
  {
    slug: "workora-internship",
    name: "Workora",
    tagline: "Full Stack Development Virtual Internship",
    status: "2026",
    description:
      "A structured full-stack development program built around milestones, covering frontend, backend and deployment work.",
    features: [
      "Completed assigned milestones in a structured full-stack program",
      "Converted development tasks into working frontend, backend and deployment outputs",
      "Documented milestone progress and program updates on LinkedIn",
      "Applied React, Node.js and Express.js skills to independent projects",
    ],
    tech: ["React", "Node.js", "Express.js"],
  },
  {
    slug: "independent-full-stack",
    name: "Independent Full-Stack Project Development",
    tagline: "Self-directed project work",
    status: "June – July 2026",
    description:
      "Independently designed, built and deployed full-stack web applications, including Live Weather Observatory.",
    features: [
      "Built Live Weather Observatory end to end",
      "Express backend that proxies the OpenWeatherMap API",
      "Dynamic sky backgrounds and sunrise/sunset visualization",
      "Deployed on Vercel",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js"],
    github: "https://github.com/harshtrivedi4480-cyber/live-weather-observatory",
  },
  {
    slug: "expense-tracker",
    name: "Expense Tracker",
    tagline: "Personal project",
    status: "Secondary Project",
    description:
      "A browser-based expense tracker for recording, categorizing and summarizing everyday spending.",
    features: [
      "Create, read, update and delete expenses (CRUD)",
      "Expense categorization",
      "Input validation",
      "Automatic expense summaries",
    ],
    tech: ["JavaScript", "HTML5", "CSS3"],
  },
  {
    slug: "dsa-practice",
    name: "Data Structures & Algorithms",
    tagline: "Continuous Practice",
    status: "Ongoing",
    description:
      "Daily coding practice focused on consistency and continuous learning across multiple languages, shared in a public repository.",
    features: [
      "Daily coding practice in C++, JavaScript, Python and SQL",
      "Arrays, strings, linked lists and recursion",
      "Backtracking, sliding window and binary search",
      "SQL window functions, self-joins and GROUP BY / HAVING",
    ],
    focusAreas: [
      "C++",
      "JavaScript",
      "Python",
      "SQL",
      "Arrays",
      "Strings",
      "Linked Lists",
      "Recursion",
      "Backtracking",
      "Sliding Window",
      "Binary Search",
    ],
    tech: ["C++", "JavaScript", "Python", "SQL"],
    github: "https://github.com/harshtrivedi4480-cyber/daily-code-practice",
  },
];
