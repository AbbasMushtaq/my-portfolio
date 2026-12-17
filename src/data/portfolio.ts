export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  credential: string;
  duration: string;
  location?: string;
  coursework?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  features?: string[];
  techStack: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PORTFOLIO_DATA = {
  // Basic Profile Information
  name: "Abbas Mushtaq",
  initials: "AM",
  role: "Software Engineer | Full-Stack Developer",
  availability: "Open to Software Engineer & Full-Stack Developer roles",
  shortIntro:
    "BS Software Engineering graduate from PAF-IAST building full-stack web applications with Next.js, React, TypeScript, Node.js, Python, FastAPI, PostgreSQL, and Prisma ORM.",

  // Assets & Contact
  profileImage: "/profile.jpeg",
  cvPath: "/Abbas_Mushtaq_CV.pdf",
  cvFileName: "Abbas_Mushtaq_CV.pdf",
  email: "abbasmkmushtaq6@gmail.com",
  phone: "+92 311 5286677",
  location: "Haripur, Pakistan",

  // Optional Social Links (add { label: "GitHub", href: "https://..." } anytime)
  socialLinks: [] as SocialLink[],

  // Navigation Links
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],

  // About Me
  about: {
    heading: "Full-Stack Web & Software Development",
    intro:
      "I am a Software Engineering graduate from PAF-IAST with a strong focus on full-stack web development. I enjoy building end-to-end applications—from clean, responsive user interfaces to REST APIs, relational databases, and AI-powered integrations.",
    practicalLearning:
      "Through my academic studies, projects, and internships, I have gained practical experience with TypeScript, JavaScript, React.js, Next.js 16, Tailwind CSS, Node.js, Python, FastAPI, PostgreSQL, Prisma ORM, and Google Gemini API integrations, along with foundational work in React Native and WordPress.",
    highlights: [
      "TypeScript & JavaScript",
      "React.js & Next.js 16",
      "Node.js & FastAPI",
      "PostgreSQL & Prisma ORM",
      "Google Gemini API & RAG",
    ],
  },

  // Education History
  educationHistory: [
    {
      institution: "Pak-Austria Fachhochschule (PAF-IAST)",
      credential: "Bachelor of Software Engineering",
      duration: "October 2022 – June 2026",
      location: "Haripur, KPK, Pakistan",
      coursework:
        "Data Structures & Algorithms, OOP, Web Development, Software Project Management",
    },
    {
      institution: "Bright Vision Model School and College",
      credential: "FSc Pre-Engineering",
      duration: "June 2020 – June 2022",
      location: "Haripur, Pakistan",
    },
  ] satisfies EducationItem[],

  // Internship Experience
  experiences: [
    {
      role: "Web Development Intern",
      company: "Learning Lab Institute",
      location: "Haripur, Pakistan",
      duration: "July 2024 – August 2024",
      type: "Internship",
      description:
        "Practiced HTML, CSS, JavaScript, responsive design, and frontend development through learning exercises and practice projects.",
    },
    {
      role: "Web Development Intern",
      company: "Brainex World Pvt Ltd",
      location: "Abbottabad, Pakistan",
      duration: "August 2023 – October 2023",
      type: "Internship",
      description:
        "Completed internship training covering HTML, CSS, JavaScript fundamentals, webpage development, and small practice projects.",
    },
  ] satisfies ExperienceItem[],

  // Technical Skills
  skillGroups: [
    {
      category: "Frontend Development",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js 16",
        "Tailwind CSS",
        "Responsive Design",
      ],
    },
    {
      category: "Backend & APIs",
      items: [
        "Node.js",
        "Next.js Route Handlers",
        "Python",
        "FastAPI",
        "REST APIs",
      ],
    },
    {
      category: "Database & ORM",
      items: ["PostgreSQL", "Prisma ORM", "pgvector"],
    },
    {
      category: "AI & ML Integration",
      items: [
        "Google Gemini API",
        "RAG",
        "Embeddings",
        "Semantic Search",
      ],
    },
    {
      category: "Programming Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL", "C++"],
    },
    {
      category: "Auth & Infrastructure",
      items: [
        "Auth.js",
        "Vercel",
        "Git",
        "GitHub",
        "VS Code",
        "S3-Compatible Object Storage",
      ],
    },
    {
      category: "Mobile & CMS",
      items: ["React Native (Basic)", "WordPress"],
    },
  ] satisfies SkillGroup[],

  // Projects (add entries here to display project cards automatically)
  projects: [
    {
      title: "DukaanFlow",
      description:
        "Multi-tenant retail management SaaS built for Pakistani stores and wholesalers, unifying fast counter POS, real-time inventory, digital Khata, supplier purchases, and multi-branch reporting in one workspace.",
      features: [
        "Counter POS & billing with Cash, JazzCash, EasyPaisa, and Bank Transfer",
        "Built-in Digital Khata for customer credit and supplier payables",
        "Real-time inventory tracking with low-stock alerts in PKR",
        "Multi-branch workspace switching with role-based permissions",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma ORM",
      ],
      image: "/projects/dukaan-flow.png",
      liveUrl: "https://dukaan-flow-nine.vercel.app",
    },
    {
      title: "DocuMind",
      description:
        "AI-powered document intelligence platform where users upload PDF, DOCX, and TXT files, ask questions in natural language, and receive answers backed by exact source citations.",
      features: [
        "AI Document Chat with exact page and section source citations",
        "Smart executive overviews and section-by-section summaries",
        "Side-by-side document comparison across file versions",
        "Semantic search across structured document workspaces",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Google Gemini API",
        "RAG",
      ],
      image: "/projects/documind.png",
      liveUrl: "https://documind-ochre-rho.vercel.app",
    },
    {
      title: "Sehat AI – Final Year Project",
      description:
        "AI-based healthcare Final Year Project at PAF-IAST (2025 – 2026). Contributed as Team Member for Mobile App Development from planning to final report and presentation.",
      features: [
        "Built the React Native mobile application with a partner",
        "Collaborated across project planning, implementation, final report, and presentation",
      ],
      techStack: ["React Native", "Mobile App"],
    },
  ] as ProjectItem[],

  // Fallback year for initial SSR snapshot before client year sync
  copyrightYear: 2026,
};
