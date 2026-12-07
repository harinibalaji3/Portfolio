import seafoodImage from "../assets/Seafood.png";
import weatherImage from "../assets/Weathermap.png";
import libraryImage from "../assets/Library.png";
import gamehubImage from "../assets/Gamehub.png";
import bakeryImage from "../assets/bakeryImage.png";
import cameraImage from "../assets/cameraImage.png";
import foldFreshImage from "../assets/foldFreshImage.png";

export const ROLES = [
  "Aspiring Software Engineer",
  "Full-Stack Web Developer",
  "Java & React Developer",
  "Backend Architecture Enthusiast",
];

export const INTERESTS = [
  {
    id: "swe",
    label: "Software Engineer",
    summary:
      "Designing reliable, maintainable software systems with clean code, modular architecture, and strong problem-solving fundamentals.",
    relatedSkills: ["Java", "Basic DSA", "OOP", "Git", "GitHub"],
    filterCategory: "All",
  },
  {
    id: "java",
    label: "Java Developer",
    summary:
      "Building structured object-oriented applications, JDBC-backed systems, Servlets/JSP backends, and interactive desktop GUIs.",
    relatedSkills: ["Java", "Servlets", "JSP", "MySQL", "OOP", "Eclipse"],
    filterCategory: "Java",
  },
  {
    id: "fullstack",
    label: "Full-stack Developer",
    summary:
      "Connecting responsive React & Tailwind frontends with Node.js, Express.js REST APIs, and relational MySQL databases.",
    relatedSkills: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs", "Tailwind CSS"],
    filterCategory: "Full-Stack",
  },
];

export const TECHNICAL_SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend",
    iconType: "monitor",
    description: "Crafting responsive, accessible, and interactive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    iconType: "server",
    description: "Developing RESTful services, server logic, and database integrations.",
    skills: ["Java", "Node.js", "Express.js", "Servlets", "JSP"],
  },
  {
    id: "database",
    title: "Database",
    iconType: "database",
    description: "Designing relational schemas, queries, and persistent data workflows.",
    skills: ["MySQL"],
  },
  {
    id: "tools",
    title: "Tools & Other",
    iconType: "wrench",
    description: "Version control, local IDEs, and modern static/web deployments.",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "Netlify"],
  },
  {
    id: "concepts",
    title: "Concepts",
    iconType: "bulb",
    description: "Core engineering patterns and computer science fundamentals.",
    skills: ["REST APIs", "CRUD", "OOP", "Basic DSA"],
  },
];

export const SOFT_SKILLS = [
  {
    id: "communication",
    title: "Communication",
    description: "Effective verbal and written communication",
    iconType: "chat",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description: "Analytical thinking and creative solution finding",
    iconType: "brain",
  },
  {
    id: "creative-thinking",
    title: "Creative Thinking",
    description: "Innovative ideas and out-of-the-box solutions",
    iconType: "bulb",
  },
  {
    id: "teamwork",
    title: "Teamwork",
    description: "Collaboration and effective team player",
    iconType: "users",
  },
];

export const PROJECTS = [
  {
    id: "seafood-scm",
    title: "Global Seafood Supply Chain Management System",
    category: "Full-Stack",
    description:
      "A full-stack web application to manage seafood supply chain operations including inventory, suppliers, shipment tracking, and product management.",
    tech: ["React.js", "MySQL", "Node.js", "Express.js"],
    image: seafoodImage,
    imageAlt: "Global Seafood Supply Chain Management System",
    liveDemo: "https://supplychain-management.netlify.app/",
    liveDemoLabel: "Live Demo",
    github: "https://github.com/harinibalaji3/Global-SCM-for-Seafood",
    featured: true,
  },
  {
    id: "weather-app",
    title: "Weather Forecasting Website",
    category: "Frontend",
    description:
      "Responsive weather forecasting app with real-time weather updates using OpenWeather API.",
    tech: ["React.js", "OpenWeatherMap API", "CSS"],
    image: weatherImage,
    imageAlt: "Weather Forecasting Website",
    liveDemo: "https://transcendent-belekoy-a9ba2c.netlify.app/",
    liveDemoLabel: "Live Demo",
    github: "https://github.com/harinibalaji3/weatherapp",
  },
  {
    id: "library-management",
    title: "Library Management System",
    category: "Java",
    description:
      "A Console-based library management application that allows users to manage books, track borrowings, and maintain records of library activities.",
    tech: ["Java", "MySQL", "JDBC"],
    image: libraryImage,
    imageAlt: "Library Management System",
    github: "https://github.com/harinibalaji3/librarymanagements",
  },
  {
    id: "gamehub",
    title: "GameHub",
    category: "Java",
    description:
      "A collection of two popular classic games - Tic-Tac-Toe and Snake - developed using Java with Swing GUI.",
    tech: ["Java", "Swing GUI"],
    image: gamehubImage,
    imageAlt: "GameHub",
    imagePosition: "object-top",
    github: "https://github.com/harinibalaji3/Gamehub",
  },
  {
    id: "halide-camera",
    title: "Halide Camera Store",
    category: "Frontend",
    description:
      "A vintage camera and film photography e-commerce website where enthusiasts can explore restored cameras, lenses, film stocks, and darkroom supplies, view detailed product specifications, and submit equipment for trade-in appraisal.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: cameraImage,
    imageAlt: "Halide Camera Store",
    liveDemo: "https://harinibalaji3.github.io/halide-camera-store/",
    liveDemoLabel: "Live Demo",
    github: "https://github.com/harinibalaji3/halide-camera-store",
  },
  {
    id: "bakery-website",
    title: "Bakery Website",
    category: "Frontend",
    description:
      "A visually appealing bakery and cake ordering website where customers can explore pastries, customize cakes, upload design inspirations, choose flavors and sizes, schedule pickup or delivery, manage subscriptions, and track their orders.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: bakeryImage,
    imageAlt: "Bakery Website",
    liveDemo: "https://harinibalaji3.github.io/bakery/",
    liveDemoLabel: "Live Demo",
    github: "https://github.com/harinibalaji3/bakery",
  },
  {
    id: "fold-and-fresh",
    title: "Fold & Fresh",
    category: "Frontend",
    description:
      "A convenient laundry and dry-cleaning website that offers doorstep pickup and delivery, multiple garment-care services, transparent pricing, flexible scheduling, and real-time order tracking.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: foldFreshImage,
    imageAlt: "Fold & Fresh",
    liveDemo: "https://harinibalaji3.github.io/fold-and-fresh/",
    liveDemoLabel: "Live Demo",
    github: "https://github.com/harinibalaji3/fold-and-fresh",
  },
];

export const PROJECT_CATEGORIES = ["All", "Full-Stack", "Frontend", "Java"];

export const SUBJECT_PRESETS = [
  "Software Engineer Opportunity",
  "Project Collaboration",
  "Full-Stack Developer Role",
  "Internship Inquiry",
];
