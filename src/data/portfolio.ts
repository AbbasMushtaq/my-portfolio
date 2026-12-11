export interface NavLink {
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
}

export const PORTFOLIO_DATA = {
  name: "Abbas Mushtaq",
  role: "Software Engineer & Frontend Developer",
  tagline:
    "Software Engineering graduate from PAF-IAST focused on building clean, responsive, and user-friendly web interfaces.",
  email: "abbasmkmushtaq6@gmail.com",
  educationHistory: [
    {
      institution: "Pak-Austria Fachhochschule (PAF-IAST)",
      credential: "Bachelor of Software Engineering",
      duration: "October 2022 – June 2026",
      location: "Haripur, KPK, Pakistan",
    },
    {
      institution: "Bright Vision Model School and College",
      credential: "FSc Pre-Engineering",
      duration: "June 2020 – June 2022",
    },
  ] satisfies EducationItem[],
  about: {
    intro:
      "I am a Software Engineering graduate from PAF-IAST with a strong interest in frontend and web development. I enjoy building clean, responsive, and user-friendly interfaces that prioritize readability, accessibility, and maintainable code.",
    practicalLearning:
      "Through my academic studies, self-directed practice, and internships, I have gained practical learning experience with HTML and CSS, JavaScript and TypeScript, as well as component-based development using React.js and Next.js. I have also explored mobile interface fundamentals with React Native and website building with WordPress.",
    highlights: [
      "HTML & CSS",
      "JavaScript & TypeScript",
      "React.js & Next.js",
      "React Native",
      "WordPress",
    ],
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
  skillGroups: [
    {
      category: "Frontend Development",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Responsive Design",
      ],
    },
    {
      category: "Mobile Development",
      items: ["React Native (Basic)"],
    },
    {
      category: "Programming Languages",
      items: ["Python", "C++"],
    },
    {
      category: "CMS",
      items: ["WordPress"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub"],
    },
  ] satisfies SkillGroup[],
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
  copyrightYear: 2026,
};
