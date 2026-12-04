# Yash Dhonde - Premium Space-Themed MERN Portfolio

A premium, production-ready, futuristic space-themed developer portfolio built with the MERN stack (React + Vite frontend, Node.js + Express backend, MongoDB Atlas). Inspired by premium space-themed portfolios with animated galaxy backgrounds, smooth Framer Motion animations, and a fully functional contact form integrated with MongoDB.

## Live Demo

Frontend: Vercel | Backend: Render

## Tech Stack

**Frontend**
- React.js 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- React Icons
- Axios (API client)

**Backend**
- Node.js + Express.js
- MongoDB Atlas + Mongoose
- dotenv, cors, helmet
- express-rate-limit (rate limiting)
- validator, xss (input sanitization)

## Folder Structure

```
yash-portfolio/
├── frontend/                 # React + Vite frontend
│   ├── public/
│   │   ├── images/
│   │   │   ├── profile.png
│   │   │   ├── logo.png
│   │   │   ├── projects/
│   │   │   └── planets/
│   │   ├── resume.pdf
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/
│   │   │   ├── fonts/
│   │   │   └── styles/
│   │   │       ├── animations.css
│   │   │       └── responsive.css
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── background/
│   │   │   └── cards/
│   │   ├── sections/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── package.json
│   └── .env.example
│
├── backend/                  # Node + Express backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── validators/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js >= 18
- npm
- MongoDB Atlas account (for the contact form)

## Installation

Clone the repository and install dependencies for both frontend and backend:

```bash
# From the root directory
npm run install:all
```

Or install individually:

```bash
cd frontend && npm install
cd ../backend && npm install
```

## Environment Variables

Create `.env` files from the provided `.env.example` files (never commit actual `.env` files).

**frontend/.env**
```
VITE_API_URL=http://localhost:5000
```

**backend/.env**
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### MongoDB Atlas Setup

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user and note the credentials
3. Whitelist your IP address (or allow access from anywhere for development)
4. Copy the connection string and paste it into `backend/.env` as `MONGODB_URI`
5. Create a database (e.g., `portfolio`) — the `contacts` collection is created automatically

## Local Development

### Run both frontend and backend together (root)

```bash
npm run dev
```

### Run frontend only

```bash
npm run client
# or
cd frontend && npm run dev
```

### Run backend only

```bash
npm run server
# or
cd backend && npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health check: http://localhost:5000/api/health

## API Endpoint

**POST /api/contact**

Request:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Portfolio Inquiry",
  "message": "Hello, I would like to connect."
}
```

Success response (201):
```json
{
  "success": true,
  "message": "Message submitted successfully."
}
```

Validation error (400):
```json
{
  "success": false,
  "message": "Validation failed",
  ...
}
```

The contact form saves submissions to MongoDB Atlas and is protected by rate limiting (10 requests per 15 minutes per IP).

## Scripts

**Root (`package.json`)**
- `npm run dev` — Start frontend and backend together (via concurrently)
- `npm run client` — Start frontend (Vite) only
- `npm run server` — Start backend (Node) only
- `npm run install:all` — Install root, frontend, and backend dependencies

**Frontend**
- `npm run dev` — Start Vite dev server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build

**Backend**
- `npm run dev` — Start with watch mode
- `npm start` — Start production server

## Personal Information

All personal information is centralized in `frontend/src/data/personalInfo.js`. Update the email placeholder there when your actual email is provided.

- Name: Yash Dhonde
- Title: Full Stack Developer | AI & Data Science Engineer
- Education: BE in Artificial Intelligence and Data Science
- College: Jaywantrao Sawant College of Engineering, Pune
- GitHub: https://github.com/yashdhonde88
- LinkedIn: https://www.linkedin.com/in/yash-dhonde

## Deployment

### Frontend (Vercel)

1. Push your code to a GitHub repository
2. Import the project in Vercel (select the `frontend` directory or root with appropriate settings)
3. Set the build command to `cd frontend && npm run build` and output directory to `frontend/dist`
4. Add the environment variable `VITE_API_URL` pointing to your deployed backend
5. Deploy

### Backend (Render)

1. Push your code to a GitHub repository
2. Create a new Web Service on Render, connecting the repository
3. Set the root directory to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `PORT`, `MONGODB_URI`, `CLIENT_URL`, `NODE_ENV`
7. Deploy

### Production API Configuration

Once the backend is deployed, update `frontend/.env` (or the Vercel environment variable) `VITE_API_URL` to point to your live Render backend URL (e.g., `https://your-backend.onrender.com`). The frontend uses the Vite proxy in development (`/api` -> `http://localhost:5000`) and the `VITE_API_URL` in production.

## Features

- Futuristic space-themed design with animated starfield, shooting stars, and floating particles
- Glassmorphism cards with glowing borders
- Responsive navbar with active section highlighting and mobile menu
- Hero section with animated role typewriter effect and profile portrait
- About, Skills, Projects, Experience, Education, and Contact sections
- Reusable ProjectCard, SkillCard, and ExperienceCard components
- Functional contact form with client-side validation, loading states, and success/error notifications
- Contact submissions saved to MongoDB Atlas via Express API with rate limiting
- SEO meta tags and Open Graph support
- Responsive design for mobile, tablet, and desktop
- Scroll-to-top button and smooth section navigation

## Design System

- Background: `#050816` (deep navy)
- Card: `#0B1224`
- Primary accent: `#6366F1` (indigo)
- Secondary accent: `#8B5CF6` (purple)
- Cyan accent: `#22D3EE`
- Primary text: `#FFFFFF`
- Secondary text: `#A1A1AA`

## License

MIT
