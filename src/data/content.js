// src/data/content.js
// All portfolio text lives here. Edit this file to update the site.

export const profile = {
  name: "Vidya Patil",
  title: "Software Developer",
  location: "Bengaluru, Karnataka",
  tagline:
    "BCA graduate building React.js interfaces, REST APIs, AI/RAG workflows, and data-driven applications.",
  email: "vidyavp9535@gmail.com",
  phone: "+91 7892940825",
  github: "https://github.com/Vidya-VP",
  linkedin: "https://www.linkedin.com/in/vidya-patil-433b97292",
};

export const about =
  "I am a Bachelor of Computer Applications (BCA) graduate from Rani Chennamma University (CGPA: 7.79/10) seeking entry-level software development and analytics roles. I have hands-on experience across full-stack web development, AI retrieval systems, and SQL/Power BI analytics.";

export const skills = [
  {
    category: "Languages",
    items: ["Java", "JavaScript (ES6+)", "Python"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "React Hooks",
      "Form Validation",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Fetch API",
      "JSON",
    ],
  },
  {
    category: "Databases & Analytics",
    items: [
      "PostgreSQL",
      "SQL",
      "MongoDB",
      "Python (Pandas)",
      "Power BI",
      "Power Query",
      "DAX",
    ],
  },
  {
    category: "AI & Retrieval",
    items: [
      "LangChain",
      "ChromaDB",
      "Retrieval-Augmented Generation (RAG)",
      "Response Validation",
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "OOP",
      "DSA Fundamentals",
      "Agile/SDLC",
    ],
  },
];

export const projects = [
  {
    title: "AI Support Ticket Triage Assistant",
    tech: ["Python", "FastAPI", "LangChain", "ChromaDB", "PostgreSQL"],
    description:
      "Built an AI assistant that classifies tickets by category and urgency, uses RAG to generate reference-backed FAQ responses, flags uncertain answers for human review, and stores ticket history in PostgreSQL via FastAPI.",
    // TODO: replace with the exact repo URL
    github: "https://github.com/Vidya-VP",
  },
  {
    title: "E-Commerce Delivery Performance & Customer Experience Analytics",
    tech: ["PostgreSQL", "Python", "Pandas", "Power BI", "DAX"],
    description:
      "Built an ETL and SQL KPI analytics workflow (using joins, CTEs, and window functions) on Olist e-commerce data and created a 3-page interactive Power BI dashboard analyzing delivery delays and customer reviews.",
    // TODO: replace with the exact repo URL
    github: "https://github.com/Vidya-VP",
  },
  {
    title: "Employee Management System",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3"],
    description:
      "Developed a responsive CRUD web application using React Hooks and dynamic state management to create, view, edit, and delete employee records in real time.",
    // TODO: replace with the exact repo URL
    github: "https://github.com/Vidya-VP",
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Rani Chennamma University, Belagavi",
  years: "2021–2024",
  cgpa: "7.79/10",
};