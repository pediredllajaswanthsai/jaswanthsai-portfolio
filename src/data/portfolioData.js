export const profile = {
  fullName: 'Pediredlla Jaswanth Sai',
  shortName: 'Jaswanth Sai',
  monogram: 'JS',
  roleLine: 'B.Tech CSE (AI & ML) Student | Aspiring Software Developer',
  statusLabel: 'B.Tech Student | Open to Learning Opportunities',
  animatedRoles: [
    'Computer Science Student',
    'Aspiring Software Developer',
    'AI & ML Enthusiast',
  ],
  heroIntro:
    'Second-year Computer Science (AI & ML) student at NSRIT building strong foundations in programming, databases, and modern web development — focused on turning curiosity into clean, reliable software.',
  tagline: 'B.Tech CSE (AI & ML) Student · Aspiring Software Developer',
  educationSummary: 'B.Tech, 2nd Year – 4th Semester',
  college: 'Nadimpalli Satyanarayana Raju Institute of Technology (NSRIT)',
  collegeShort: 'NSRIT',
  duration: '2025–2029',
  experience: 'Fresher',
  careerGoal: 'Software Development, AI/ML, and Full-Stack Development',
  contact: {
    email: 'pediredllajaswanthsai@gmail.com',
    phone: '+91 9160245233',
    phoneHref: '+919160245233',
    linkedin: 'https://www.linkedin.com/in/pediredlla-jaswanth-sai-/',
    github: 'https://github.com/pediredllajaswanthsai',
  },
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
]

export const aboutContent = {
  paragraphs: [
    'I am Pediredlla Jaswanth Sai, a B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at Nadimpalli Satyanarayana Raju Institute of Technology (NSRIT), currently in my 2nd year, 4th semester.',
    'As a fresher focused on fundamentals, I am steadily building practical fluency across programming languages, structured databases, web technologies, and organized digital data management. My goal is to grow into a dependable engineer who approaches problems thoughtfully and writes maintainable code.',
  ],
  details: [
    { label: 'Education Status', value: 'B.Tech · 2nd Year, 4th Semester' },
    { label: 'Institution', value: 'NSRIT (2025–2029)' },
    { label: 'Specialization', value: 'CSE — AI & ML' },
    { label: 'Experience', value: 'Fresher · Open to Learning' },
    { label: 'Career Focus', value: 'Software Dev, AI/ML & Full-Stack' },
  ],
  mindset: [
    {
      title: 'Foundations First',
      description:
        'Prioritizing core computer science logic, problem decomposition, and clean syntax before chasing complexity.',
    },
    {
      title: 'Structured Execution',
      description:
        'Bringing discipline from data organization and documentation into every codebase and coursework project.',
    },
    {
      title: 'Continuous Learning',
      description:
        'Actively exploring AI/ML concepts, Java full-stack ecosystems, and Python workflows step by step.',
    },
  ],
}

export const skillCategories = [
  {
    id: 'data-management',
    title: 'Data Management',
    icon: 'FolderKanban',
    accent: 'blue',
    note: 'Organized handling of records and structured information.',
    skills: ['Data Entry', 'Data Organization', 'Digital Record Management'],
  },
  {
    id: 'office-tools',
    title: 'Office Tools',
    icon: 'FileSpreadsheet',
    accent: 'violet',
    note: 'Everyday productivity, spreadsheets, and documentation.',
    skills: ['MS Excel', 'MS Word', 'Google Sheets'],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'blue',
    note: 'Foundational languages studied through academics and practice.',
    skills: ['Python', 'Java', 'C'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    accent: 'violet',
    note: 'Introductory relational database concepts and querying.',
    skills: ['SQL (Basic)'],
  },
  {
    id: 'web-technologies',
    title: 'Web Technologies',
    icon: 'Globe',
    accent: 'blue',
    note: 'Core front-end building blocks for modern web interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'computer-skills',
    title: 'Computer Skills',
    icon: 'Monitor',
    accent: 'violet',
    note: 'Reliable everyday computing and online research fluency.',
    skills: ['Computer Operations', 'Internet Browsing'],
  },
]

/**
 * Editable Project Showcase Slots.
 * Replace placeholder entries below with real project details whenever ready.
 * Setting `isPlaceholder: false` and supplying `image`, `githubUrl`, and/or `liveUrl`
 * automatically switches a card from placeholder styling to a live showcase card.
 */
export const projects = [
  {
    id: 'project-slot-01',
    slotLabel: 'Slot 01',
    isPlaceholder: true,
    title: 'Project Title — Editable Placeholder',
    description:
      'Add a concise summary of what this project solves, your role, and what you learned while building it in src/data/portfolioData.js.',
    techStack: ['Tech Stack Placeholder'],
    image: '',
    imageAlt: '',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'project-slot-02',
    slotLabel: 'Slot 02',
    isPlaceholder: true,
    title: 'Project Title — Editable Placeholder',
    description:
      'Reserved for a coursework build, web application, or AI/ML experiment. Update title, description, tags, screenshot, and links anytime.',
    techStack: ['Tech Stack Placeholder'],
    image: '',
    imageAlt: '',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'project-slot-03',
    slotLabel: 'Slot 03',
    isPlaceholder: true,
    title: 'Project Title — Editable Placeholder',
    description:
      'Future software development or full-stack project slot. Populating githubUrl or liveUrl activates interactive external links automatically.',
    techStack: ['Tech Stack Placeholder'],
    image: '',
    imageAlt: '',
    githubUrl: '',
    liveUrl: '',
  },
]

export const educationTimeline = [
  {
    id: 'btech-nsrit',
    period: '2025 – 2029',
    status: 'Currently Pursuing',
    degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
    institution: 'Nadimpalli Satyanarayana Raju Institute of Technology (NSRIT)',
    detail: '2nd Year, 4th Semester',
    cgpa: null, // Editable: replace null with a string like "8.5 / 10" once ready.
    highlights: [
      'Core focus on foundational programming in C, Java, and Python.',
      'Developing early understanding of SQL databases and web technologies.',
      'Specializing in Artificial Intelligence and Machine Learning coursework.',
    ],
  },
]

/**
 * Editable Certifications list.
 * Keep empty until verified credentials are available to display the clean empty state.
 */
export const certifications = []

export const careerInterests = [
  {
    id: 'software-dev',
    index: '01',
    icon: 'Terminal',
    title: 'Software Development',
    description:
      'Building reliable, well-structured software solutions with clean logic and maintainable design.',
  },
  {
    id: 'ai-ml',
    index: '02',
    icon: 'BrainCircuit',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring how data, algorithms, and intelligent models solve real-world problems.',
  },
  {
    id: 'java-fullstack',
    index: '03',
    icon: 'Layers',
    title: 'Java Full Stack Development',
    description:
      'Connecting structured Java backends with responsive, accessible user interfaces.',
  },
  {
    id: 'python',
    index: '04',
    icon: 'Code',
    title: 'Python Programming',
    description:
      'Applying Python for automation, scripting, algorithmic thinking, and AI/ML foundations.',
  },
  {
    id: 'dbms',
    index: '05',
    icon: 'Database',
    title: 'Database Management',
    description:
      'Organizing, querying, and safeguarding structured information with relational databases.',
  },
  {
    id: 'web-dev',
    index: '06',
    icon: 'Layout',
    title: 'Web Development',
    description:
      'Crafting modern, responsive, and intuitive web experiences using HTML, CSS, and JavaScript.',
  },
]
