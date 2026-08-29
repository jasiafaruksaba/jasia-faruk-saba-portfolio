export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  liveUrl: string;

  // Full-stack projects
  githubClientUrl?: string;
  githubServerUrl?: string;

  // Frontend-only projects
  githubUrl?: string;
};

export const projects: Project[] = [
  // =========================================================
  // 1. BLOODFLOW
  // =========================================================
  {
    id: "bloodflow",
    title: "BloodFlow",

    description:
      "A full-stack blood donation management platform connecting donors, volunteers and administrators.",

    longDescription:
      "BloodFlow is a full-stack blood donation management platform designed to simplify blood donation activities and connect donors with people in need. The platform provides separate functionality for donors, volunteers and administrators, along with secure authentication, role-based access control and donation management features.",

    image: "/bloodflow.png",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Stripe",
    ],

    features: [
      "Donor management",
      "Blood donation requests",
      "Volunteer functionality",
      "Admin dashboard",
      "JWT authentication",
      "Role-based access control",
      "Stripe payment integration",
      "Responsive design",
    ],

    liveUrl: "https://blood-donation-fd36a.web.app/",

    githubClientUrl:
      "https://github.com/jasiafaruksaba/blood-donation-client",

    githubServerUrl:
      "https://github.com/jasiafaruksaba/blood-donation-server",
  },

  // =========================================================
  // 2. SHOPSPHERE
  // =========================================================
  {
    id: "shopsphere",
    title: "ShopSphere",

    description:
      "A modern full-stack e-commerce platform built with React, TypeScript, PostgreSQL and Prisma.",

    longDescription:
      "ShopSphere is a full-stack e-commerce application designed for managing products, categories, reviews and customer orders. The project uses a TypeScript and Express.js backend with PostgreSQL and Prisma ORM, providing structured RESTful APIs and secure authentication for managing e-commerce operations.",

    image: "/ShopSphere.png",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],

    features: [
      "User registration and authentication",
      "Product management",
      "Category management",
      "Product reviews",
      "Order management",
      "RESTful APIs",
      "JWT authentication",
      "PostgreSQL database",
      "Prisma ORM",
      "Responsive UI",
    ],

    liveUrl: "https://scic-ejp-frontend.vercel.app/",

    githubClientUrl:
      "https://github.com/jasiafaruksaba/scic-ejp-frontend",

    githubServerUrl:
      "https://github.com/jasiafaruksaba/scic-ejp-backend",
  },

  // =========================================================
  // 3. ECOTRACK
  // =========================================================
  {
    id: "ecotrack",
    title: "EcoTrack",

    description:
      "A community-focused environmental platform for discovering challenges, tips and events.",

    longDescription:
      "EcoTrack is a community-focused web platform designed to encourage environmentally responsible activities. Users can explore environmental challenges, discover useful sustainability tips and participate in community events. The application combines a responsive React frontend with Firebase authentication and a RESTful backend.",

    image: "/ecotrack.png",

    technologies: [
      "React",
      "JavaScript",
      "Express.js",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
    ],

    features: [
      "Environmental challenges",
      "Community events",
      "Environmental tips",
      "Firebase authentication",
      "Challenge participation",
      "REST API integration",
      "Responsive design",
      "Interactive user interface",
    ],

    liveUrl: "https://ecotrack-community.web.app/",

    githubClientUrl:
      "https://github.com/jasiafaruksaba/ecotrack-community-client",

    githubServerUrl:
      "https://github.com/jasiafaruksaba/ecotrack-community-server",
  },

  // =========================================================
  // 4. EMERGENCY HOTLINE
  // =========================================================
  {
    id: "emergency-hotline",
    title: "Emergency Hotline",

    description:
      "A responsive emergency hotline website that provides quick access to important emergency services and contact information.",

    longDescription:
      "Emergency Hotline is a responsive web application designed to make emergency service information easy to access. The interface focuses on clear navigation, service information and quick access to important hotline contacts, providing a simple and user-friendly experience across different screen sizes.",

    image: "/emergency-hotline.png",

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ],

    features: [
      "Emergency service information",
      "Quick access to hotline contacts",
      "Responsive design",
      "Clean user interface",
      "Mobile-friendly layout",
      "Interactive UI elements",
    ],

    liveUrl:
      "https://jasiafaruksaba.github.io/b12a5-emergency-hotline/",

    githubUrl:
      "https://github.com/jasiafaruksaba/b12a5-emergency-hotline",
  },

  // =========================================================
  // 5. DRAGON NEWS
  // =========================================================
  {
    id: "dragon-news",
    title: "Dragon News",

    description:
      "A responsive news portal where users can browse news categories and explore articles through a modern interface.",

    longDescription:
      "Dragon News is a responsive news portal built to provide an organized and engaging news-reading experience. Users can browse different news categories, explore articles and navigate through a structured news interface. Firebase is used for authentication and the application provides a responsive experience across devices.",

    image: "/dragon-news.png",

    technologies: [
      "React",
      "JavaScript",
      "Firebase",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
    ],

    features: [
      "News category navigation",
      "Article browsing",
      "Firebase authentication",
      "Responsive design",
      "Dynamic content rendering",
      "React Router navigation",
      "Modern news portal UI",
    ],

    liveUrl:
      "https://dragon-news-breaking-ba864.web.app/category/1",

    githubUrl:
      "https://github.com/jasiafaruksaba/dragon-news-firebase",
  },

  // =========================================================
  // 6. RESPONSIVE FLOWERS WEBSITE
  // =========================================================
  {
    id: "responsive-flowers-website",
    title: "Responsive Flowers Website",

    description:
      "A clean and responsive flower website designed with a modern layout and engaging visual presentation.",

    longDescription:
      "Responsive Flowers Website is a frontend web project focused on creating a visually appealing and responsive flower-themed interface. The project demonstrates responsive layouts, reusable sections, clean styling and a user-friendly design that adapts smoothly to different screen sizes.",

    image: "/responsive-flowers-website.png",

    technologies: [
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],

    features: [
      "Responsive layout",
      "Modern landing page design",
      "Flower product presentation",
      "Clean navigation",
      "Mobile-friendly interface",
      "Reusable content sections",
      "Cross-device compatibility",
    ],

    liveUrl:
      "https://jasiafaruksaba.github.io/B12A02-responsive-flowers-website/",

    githubUrl:
      "https://github.com/jasiafaruksaba/B12A02-responsive-flowers-website",
  },
];

export const skills = [
  "React.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Firebase",
  "JWT",
  "REST API",
  "Git",
  "GitHub",
  "Vite",
];

export const stats = [
  {
    number: "6+",
    label: "Projects Built",
  },
  {
    number: "15+",
    label: "Technologies",
  },
  {
    number: "MERN",
    label: "Stack",
  },
  {
    number: "∞",
    label: "Learning",
  },
];