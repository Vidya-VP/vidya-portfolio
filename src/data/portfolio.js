export const resumeUrl = `${import.meta.env.BASE_URL}Vidya_Patil_Resume.pdf`

export const profile = {
  name: 'Vidya Patil',
  firstName: 'Vidya',
  role: 'Software Developer',
  location: 'Bengaluru, Karnataka',
  email: 'vidyavp9535@gmail.com',
  phone: '+91 7892940825',
  phoneRaw: '7892940825',
  github: 'https://github.com/Vidya-VP',
  linkedin: 'https://www.linkedin.com/in/vidya-patil-433b97292',
  summary:
    'BCA graduate with experience building React.js interfaces, REST API integrations, and database-driven applications. Seeking entry-level software development and analytics opportunities.',
  tagline:
    'Software Developer building full-stack web applications, AI retrieval workflows, and data analytics solutions.',
}

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const skills = [
  {
    title: 'Languages',
    icon: 'code',
    accent: 'cyan',
    blurb: 'Core programming fundamentals',
    items: ['Java', 'JavaScript (ES6+)', 'Python'],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    accent: 'violet',
    blurb: 'Interfaces that feel effortless',
    items: [
      'React.js',
      'HTML5',
      'CSS3',
      'Responsive Design',
      'React Hooks',
      'Form Validation',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'server',
    accent: 'cyan',
    blurb: 'Services and API integration',
    items: ['FastAPI', 'Node.js', 'Express.js', 'RESTful APIs', 'Fetch API', 'JSON'],
  },
  {
    title: 'Databases',
    icon: 'database',
    accent: 'violet',
    blurb: 'Structured, reliable data',
    items: ['PostgreSQL', 'SQL', 'MongoDB', 'CRUD Operations', 'Relational Databases'],
  },
  {
    title: 'AI & Retrieval',
    icon: 'sparkles',
    accent: 'cyan',
    blurb: 'Grounded, validated AI responses',
    items: [
      'LangChain',
      'ChromaDB',
      'Retrieval-Augmented Generation (RAG)',
      'Response Validation',
    ],
  },
  {
    title: 'Tools & Testing',
    icon: 'wrench',
    accent: 'violet',
    blurb: 'A practical day-to-day toolkit',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'Browser DevTools'],
  },
]

export const projects = [
  {
    title: 'AI Support Ticket Triage Assistant',
    category: 'AI · Backend · Retrieval',
    icon: 'bot',
    accent: 'cyan',
    tech: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'PostgreSQL'],
    highlights: [
      'Built an AI assistant to classify support tickets by category and urgency.',
      'Implemented RAG to retrieve FAQ content and generate reference-backed responses.',
      'Added validation checks to flag unsupported answers for human review and stored ticket history in PostgreSQL.',
    ],
  },
  {
    title: 'E-Commerce Delivery Performance & Customer Experience Analytics',
    category: 'Data · Analytics · BI',
    icon: 'chart',
    accent: 'violet',
    tech: ['SQL (PostgreSQL)', 'Python (Pandas)', 'Power BI', 'Power Query', 'DAX'],
    highlights: [
      'Built a Python and PostgreSQL workflow to clean and join Olist order, seller, item, and review data.',
      'Designed SQL KPI views using joins, CTEs, and window functions to analyze delivery delays.',
      'Built a 3-page Power BI dashboard validated against SQL metrics.',
    ],
  },
  {
    title: 'Employee Management System',
    category: 'Frontend · React',
    icon: 'users',
    accent: 'cyan',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    highlights: [
      'Implemented full CRUD operations to create, view, edit, and delete employee records.',
      'Connected actions to React state using hooks for real-time dynamic table updates.',
      'Built a responsive CSS3 layout that adapts cleanly across screen sizes.',
    ],
  },
]

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Rani Chennamma University, Belagavi',
    period: '2021 – 2024',
    score: 'CGPA 7.79 / 10',
    progress: 77.9,
    icon: 'cap',
    note: 'Computer science foundation across programming, web development, and databases.',
  },
  {
    degree: 'Higher Secondary (Science – PCMB)',
    institution: 'CM Panchakattimutt PU College, Lokapur',
    period: '2021',
    score: '70.83%',
    progress: 70.83,
    icon: 'book',
    note: 'Physics, Chemistry, Mathematics, and Biology.',
  },
  {
    degree: 'Secondary School',
    institution: 'RBG High School, Lokapur',
    period: '2019',
    score: '65.44%',
    progress: 65.44,
    icon: 'school',
    note: 'Early foundation in mathematics and the sciences.',
  },
]

export const techMarquee = [
  'React.js',
  'JavaScript',
  'Python',
  'FastAPI',
  'Node.js',
  'PostgreSQL',
  'MongoDB',
  'LangChain',
  'ChromaDB',
  'SQL',
  'Git',
  'REST APIs',
]

export const focusAreas = [
  {
    icon: 'layers',
    title: 'Full-Stack Interfaces',
    text: 'React.js interfaces wired to REST APIs and real, database-backed data.',
  },
  {
    icon: 'bot',
    title: 'AI & Retrieval',
    text: 'RAG workflows with LangChain, ChromaDB, and validation for trustworthy answers.',
  },
  {
    icon: 'chart',
    title: 'Data & Analytics',
    text: 'SQL modelling and Power BI dashboards grounded in clean, validated metrics.',
  },
]
