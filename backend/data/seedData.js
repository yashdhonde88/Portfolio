export const seedProjects = [
  {
    slug: 'zerodha-clone',
    name: 'Zerodha Kite Trading Platform',
    category: 'Full Stack MERN',
    description:
      'A full-featured stock trading & market analytics platform inspired by Zerodha Kite — featuring real-time market watchlists, interactive holdings & positions dashboards, order execution modal, and responsive dark telemetry UI.',
    image: '/images/projects/zerodha.svg',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/yashdhonde88',
    demo: '#projects',
    featured: true,
    stars: 24,
    order: 1,
  },
  {
    slug: 'spotify-clone',
    name: 'Spotify Cosmic Stream',
    category: 'Frontend',
    description:
      'A sleek music streaming web application replicating core Spotify functionality — dynamic playlists, interactive audio playback bar, search & artist discovery, and spatial dark-mode UI.',
    image: '/images/projects/spotify.svg',
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Framer Motion'],
    github: 'https://github.com/yashdhonde88',
    demo: '#projects',
    featured: false,
    stars: 18,
    order: 2,
  },
  {
    slug: 'restaurant-pos',
    name: 'Restaurant POS & Billing System',
    category: 'Full Stack MERN',
    description:
      'End-to-end point-of-sale platform for restaurants enabling live table tracking, menu order queues, automated GST billing, and daily revenue analytics persisted in MongoDB.',
    image: '/images/projects/restaurant-pos.svg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/yashdhonde88',
    demo: '#projects',
    featured: false,
    stars: 15,
    order: 3,
  },
  {
    slug: 'space-mern-portfolio',
    name: 'Space MERN Developer Portfolio',
    category: 'Full Stack MERN',
    description:
      'Interactive space-themed developer portfolio powered by the MERN stack, featuring a 3D animated starfield canvas, blackhole horizon shader, cosmic security lock, and MongoDB Atlas API integration.',
    image: '/images/projects/portfolio.svg',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/yashdhonde88',
    demo: '#home',
    featured: false,
    stars: 31,
    order: 4,
  },
]

export const seedSkills = [
  // Row 1 — Core Web & Frontend (wide pyramid base, matching spaceportfolio.netlify.app)
  { name: 'HTML 5', icon: 'html', category: 'Frontend', row: 1, color: '#E34F26', order: 1 },
  { name: 'CSS 3', icon: 'css', category: 'Frontend', row: 1, color: '#1572B6', order: 2 },
  { name: 'JavaScript', icon: 'javascript', category: 'Frontend', row: 1, color: '#F7DF1E', order: 3 },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend', row: 1, color: '#38BDF8', order: 4 },
  { name: 'React.js', icon: 'react', category: 'Frontend', row: 1, color: '#61DAFB', order: 5 },
  { name: 'Framer Motion', icon: 'framer', category: 'Frontend', row: 1, color: '#BB4B96', order: 6 },
  { name: 'Vite', icon: 'vite', category: 'Frontend', row: 1, color: '#646CFF', order: 7 },

  // Row 2 — MERN & Backend Databases
  { name: 'Node.js', icon: 'node', category: 'Backend', row: 2, color: '#68A063', order: 1 },
  { name: 'Express.js', icon: 'express', category: 'Backend', row: 2, color: '#FFFFFF', order: 2 },
  { name: 'MongoDB', icon: 'mongodb', category: 'Backend', row: 2, color: '#47A248', order: 3 },
  { name: 'MySQL', icon: 'mysql', category: 'Backend', row: 2, color: '#4479A1', order: 4 },
  { name: 'REST APIs', icon: 'api', category: 'Backend', row: 2, color: '#22D3EE', order: 5 },
  { name: 'JWT Auth', icon: 'jwt', category: 'Backend', row: 2, color: '#D63AFF', order: 6 },
  { name: 'Postman', icon: 'postman', category: 'Backend', row: 2, color: '#FF6C37', order: 7 },

  // Row 3 — DevOps & Developer Tools
  { name: 'Docker', icon: 'docker', category: 'Tools', row: 3, color: '#2496ED', order: 1 },
  { name: 'Git', icon: 'git', category: 'Tools', row: 3, color: '#F05032', order: 2 },
  { name: 'GitHub', icon: 'github', category: 'Tools', row: 3, color: '#FFFFFF', order: 3 },
  { name: 'VS Code', icon: 'vscode', category: 'Tools', row: 3, color: '#007ACC', order: 4 },

  // Row 4 — Core Languages
  { name: 'Python', icon: 'python', category: 'AI & Languages', row: 4, color: '#3776AB', order: 1 },
  { name: 'C++', icon: 'cpp', category: 'AI & Languages', row: 4, color: '#00599C', order: 2 },
]

export const seedExperience = [
  {
    title: 'Full Stack MERN Developer',
    company: 'Independent & Open Source Projects',
    duration: '2024 — Present',
    type: 'fullstack',
    description:
      'Architecting full-stack MERN applications with RESTful Express APIs, MongoDB Atlas persistence, Helmet/XSS security hardening, and interactive cosmic React interfaces.',
    responsibilities: [
      'Built production-grade UI clones and full-stack POS & trading dashboards with React, Tailwind CSS, and Framer Motion',
      'Designed secure Node.js + Express REST APIs with rate limiting, input sanitization, and MongoDB Mongoose schemas',
      'Integrated responsive dark-mode layouts, 3D starfield effects, and real-time API state synchronization',
    ],
    order: 1,
  },
  {
    title: 'AI & Data Science Engineering Student',
    company: 'Jaywantrao Sawant College of Engineering, Pune',
    duration: '2023 — Present',
    type: 'academic',
    description:
      'Pursuing Bachelor of Engineering in Artificial Intelligence and Data Science, combining core computer science fundamentals with machine learning and modern web engineering.',
    responsibilities: [
      'Applying Python, C++, and data structures to build algorithmic and data-driven solutions',
      'Exploring machine learning pipelines, data visualization, and intelligent web systems',
      'Collaborating on technical projects bridging AI workflows with scalable MERN web platforms',
    ],
    order: 2,
  },
]
