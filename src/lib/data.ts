import { Project, SkillCategory, Education, Certification, NavItem } from "@/types";

export const personalInfo = {
  name: "Ayush Kumar Tiwari",
  firstName: "Ayush",
  roles: ["Full Stack Developer", "React Developer", "Backend Engineer", "Problem Solver"],
  email: "ayushkumar.nov1134@gmail.com",
  phone: "+91 82502 96430",
  github: "https://github.com/Ayush41310",
  linkedin: "https://www.linkedin.com/in/ayush-tiwari-55398931b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  summary:
    "Aspiring software developer with strong problem-solving skills and hands-on experience building full-stack web applications using modern technologies including React, Node.js, and relational/non-relational databases.",
  location: "Bhubaneswar, Odisha, India",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    skills: ["Java", "Python", "C/C++", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Frameworks",
    icon: "layers",
    skills: ["Node.js", "Express.js", "React.js", "Next.js", "TypeScript", "Django"],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export const projects: Project[] = [
  {
    title: "Full Stack Task Management Web App",
    description:
      "A full stack task management application with user authentication, RESTful APIs for CRUD operations, and a responsive React UI with dynamic state management.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    features: [
      "User authentication with JWT and secure password hashing",
      "RESTful APIs for task creation, updating, and deletion",
      "Persistent database storage with MongoDB",
      "Responsive UI with dynamic state management",
    ],
    date: "December 2025",
    github: "#",
  },
  {
    title: "Real-Time Chat Application",
    description:
      "A real-time chat platform with live messaging, user rooms, and message broadcasting, built on a scalable backend architecture supporting multiple concurrent users.",
    techStack: ["React", "Node.js", "Express", "Socket.io", "WebSockets"],
    features: [
      "Live messaging with WebSockets (Socket.io)",
      "User rooms and message broadcasting",
      "Scalable backend for concurrent users",
      "Interactive React frontend interface",
    ],
    date: "December 2025 – January 2026",
    github: "#",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive developer portfolio website showcasing projects, skills, and contact functionality with modern UI principles and responsive layout.",
    techStack: ["React", "HTML", "CSS", "JavaScript"],
    features: [
      "Responsive layout with modern UI principles",
      "Projects and skills showcase",
      "Professional networking contact functionality",
      "Deployed via GitHub Pages / Vercel",
    ],
    date: "March 2026",
    live: "#",
    github: "#",
  },
];

export const education: Education[] = [
  {
    institution: "Kalinga Institute of Industrial Technology",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Bhubaneswar, Odisha",
    period: "August 2023 – June 2027",
    gpa: "7.69",
  },
];

export const certifications: Certification[] = [
  {
    title: "Python Full Stack Developer",
    issuer: "EduSkills",
  },
  {
    title: "Web Development (Frontend)",
    issuer: "Raise Digital",
  },
];
