export const seedProjects = [
  {
    slug: 'spotify-backend',
    name: 'Spotify Backend',
    category: 'Backend & API',
    description:
      'Developed a scalable backend application for a music streaming platform using Node.js, Express.js, and RESTful APIs. Integrated MongoDB with Mongoose, JWT authentication, bcryptjs password hashing, and media uploads via Multer and ImageKit.',
    image: '/images/projects/spotify.svg',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'Multer', 'ImageKit'],
    github: 'https://github.com/yashdhonde88',
    demo: '#projects',
    featured: true,
    stars: 24,
    order: 1,
  },
  {
    slug: 'zoom-video-chat',
    name: 'Zoom - Video Chat Application',
    category: 'Full Stack MERN',
    description:
      'Developed a browser-based video conferencing application with full frontend and backend components using the MERN stack. Integrated MongoDB for persistent data storage and structured modular components for maintainability.',
    image: '/images/projects/zoom.svg',
    technologies: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/yashdhonde88',
    demo: '#projects',
    featured: true,
    stars: 21,
    order: 2,
  },
  {
    slug: 'space-mern-portfolio',
    name: 'Space MERN Developer Portfolio',
    category: 'Full Stack MERN',
    description:
      'Interactive space-themed developer portfolio built on the MERN stack featuring a 3D animated starfield canvas, blackhole horizon effect, MongoDB Atlas persistence, and real-time Resend contact email notifications.',
    image: '/images/projects/portfolio.svg',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Resend'],
    github: 'https://github.com/yashdhonde88',
    demo: '#home',
    featured: false,
    stars: 31,
    order: 3,
  },
]

export const seedSkills = [
  // Row 1 — Frontend
  { name: 'HTML5', icon: 'html', category: 'Frontend', row: 1, color: '#E34F26', order: 1 },
  { name: 'CSS3', icon: 'css', category: 'Frontend', row: 1, color: '#1572B6', order: 2 },
  { name: 'JavaScript', icon: 'javascript', category: 'Frontend', row: 1, color: '#F7DF1E', order: 3 },
  { name: 'React.js', icon: 'react', category: 'Frontend', row: 1, color: '#61DAFB', order: 4 },
  { name: 'Material UI', icon: 'mui', category: 'Frontend', row: 1, color: '#007FFF', order: 5 },
  { name: 'Bootstrap', icon: 'bootstrap', category: 'Frontend', row: 1, color: '#7952B3', order: 6 },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend', row: 1, color: '#38BDF8', order: 7 },
  { name: 'Framer Motion', icon: 'framer', category: 'Frontend', row: 1, color: '#BB4B96', order: 8 },

  // Row 2 — Backend, Auth & Databases
  { name: 'Node.js', icon: 'node', category: 'Backend', row: 2, color: '#68A063', order: 1 },
  { name: 'Express.js', icon: 'express', category: 'Backend', row: 2, color: '#FFFFFF', order: 2 },
  { name: 'MongoDB', icon: 'mongodb', category: 'Backend', row: 2, color: '#47A248', order: 3 },
  { name: 'Mongoose', icon: 'mongoose', category: 'Backend', row: 2, color: '#880000', order: 4 },
  { name: 'MySQL', icon: 'mysql', category: 'Backend', row: 2, color: '#4479A1', order: 5 },
  { name: 'REST APIs', icon: 'api', category: 'Backend', row: 2, color: '#22D3EE', order: 6 },
  { name: 'JWT', icon: 'jwt', category: 'Backend', row: 2, color: '#D63AFF', order: 7 },
  { name: 'bcryptjs', icon: 'bcrypt', category: 'Backend', row: 2, color: '#10B981', order: 8 },

  // Row 3 — Developer Tools
  { name: 'Git', icon: 'git', category: 'Tools', row: 3, color: '#F05032', order: 1 },
  { name: 'GitHub', icon: 'github', category: 'Tools', row: 3, color: '#FFFFFF', order: 2 },
  { name: 'VS Code', icon: 'vscode', category: 'Tools', row: 3, color: '#007ACC', order: 3 },
  { name: 'Docker', icon: 'docker', category: 'Tools', row: 3, color: '#2496ED', order: 4 },

  // Row 4 — Programming Languages
  { name: 'C++', icon: 'cpp', category: 'Languages', row: 4, color: '#00599C', order: 1 },
  { name: 'Python', icon: 'python', category: 'Languages', row: 4, color: '#3776AB', order: 2 },
]

export const seedExperience = [
  {
    title: 'Full Stack Engineer Intern',
    company: 'Signimus Technologies',
    duration: 'Sep 2026 – Present',
    type: 'internship',
    description:
      'Contributing to full-stack web application development and feature implementation across responsive frontend interfaces and backend APIs.',
    responsibilities: [
      'Developing responsive user interfaces and reusable components using React.js, JavaScript, and Material UI',
      'Working on backend APIs, database integration, and frontend-backend communication',
      'Debugging application issues and improving code quality, functionality, and user experience',
    ],
    order: 1,
  },
  {
    title: 'Artificial Intelligence Intern',
    company: 'Codec Technologies Pvt. Ltd.',
    duration: 'Jan 2026',
    type: 'internship',
    description:
      'Completed a one-month internship focused on Machine Learning, Deep Learning, and practical NLP workflows.',
    responsibilities: [
      'Performed data preprocessing, exploratory data analysis, and model development for AI applications',
      'Worked with Python, TensorFlow, Keras, and NLTK on practical AI and NLP tasks',
      'Applied Machine Learning and Deep Learning concepts to end-to-end experimental pipelines',
    ],
    order: 2,
  },
]
