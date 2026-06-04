import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  threejs,
  laravel,
  nextjs,
  php,
  postgresql,
  freelancer,
  upwork,
  fiverr,
  truelancer,
  portfolio3d,
  aiInterview,
  zoomClone,
  canverso,
  iphoneClone,
  homeRental,
  adminDashboard,
  universityAuth,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "API Integration",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "PHP",
    icon: php,
  },
  {
    name: "Laravel",
    icon: laravel,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
];

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Upwork",
    icon: upwork,
    iconBg: "#E6F4F1",
    date: "2021 - Present",
    points: [
      "Developed and delivered 50+ web applications using React.js, Next.js, and Node.js for clients worldwide.",
      "Built scalable REST APIs and integrated third-party services including payment gateways, authentication systems, and cloud services.",
      "Implemented responsive designs with Tailwind CSS ensuring cross-browser compatibility and mobile-first approach.",
      "Maintained 100% job success rate with consistent 5-star ratings through excellent communication and timely delivery.",
    ],
  },
  {
    title: "React & React Native Developer",
    company_name: "Fiverr",
    icon: fiverr,
    iconBg: "#1DBF73",
    date: "2022 - Present",
    points: [
      "Created custom React and React Native applications with focus on performance optimization and user experience.",
      "Specialized in API integration, connecting frontend applications with various backend services and databases.",
      "Developed mobile applications using React Native with features like push notifications, offline storage, and real-time updates.",
      "Achieved Level 2 Seller status with over 200 completed orders and excellent client satisfaction ratings.",
    ],
  },
  {
    title: "Web Developer & API Specialist",
    company_name: "Freelancer",
    icon: freelancer,
    iconBg: "#0E1724",
    date: "2021 - Present",
    points: [
      "Built full-stack applications using modern JavaScript frameworks including Next.js, React.js, and Electron.js.",
      "Specialized in PHP and Laravel backend development with MySQL and PostgreSQL databases.",
      "Integrated complex APIs including payment systems (Stripe, PayPal), social media APIs, and custom REST/GraphQL endpoints.",
      "Delivered projects ranging from e-commerce platforms to SaaS applications with clean, maintainable code.",
    ],
  },
  {
    title: "Frontend & Backend Developer",
    company_name: "Truelancer",
    icon: truelancer,
    iconBg: "#FFFFFF",
    date: "2022 - Present",
    points: [
      "Developed responsive web applications with HTML5, CSS3, JavaScript, and modern frameworks like React and Next.js.",
      "Created RESTful APIs and backend services using Node.js, Express, and Laravel frameworks.",
      "Implemented authentication systems, database design, and server-side logic for various client projects.",
      "Collaborated with international clients to deliver custom solutions meeting specific business requirements.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Portfolio 3D",
    description:
      "A modern 3D portfolio website showcasing my development skills and projects. Features interactive 3D elements, smooth animations, and a responsive design built with React and Three.js.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "framer-motion",
        color: "blue-text-gradient",
      },
    ],
    image: portfolio3d,
    source_code_link: "https://github.com/",
  },
  {
    name: "AI Interview Platform",
    description:
      "An intelligent AI-powered interview platform designed to help candidates practice for job interviews. Features automated feedback, customizable interview scenarios, and performance analytics to improve interview skills.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
      {
        name: "vapi",
        color: "blue-text-gradient",
      },
    ],
    image: aiInterview,
    source_code_link: "https://github.com/",
  },
  {
    name: "Zoom Clone",
    description:
      "A zoom clone application built with Next.js and Node.js. Features real-time video conferencing, screen sharing and screen recording.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "clerk",
        color: "green-text-gradient",
      },
      {
        name: "stream",
        color: "blue-text-gradient",
      },
    ],
    image: zoomClone,
    source_code_link: "https://github.com/",
  },
  {
    name: "Canverso",
    description:
      "An AI-powered learning platform that uses natural language processing to create personalized education paths and interactive learning experiences for students of all levels.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "clerk",
        color: "green-text-gradient",
      },
      {
        name: "supabase",
        color: "blue-text-gradient",
      },
    ],
    image: canverso,
    source_code_link: "https://github.com/",
  },
  {
    name: "iPhone Clone",
    description:
      "A modern Apple iPhone showcase website with detailed product information, interactive 3D models, and a seamless shopping experience. Features include product comparison, customization options, and technical specifications.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
    ],
    image: iphoneClone,
    source_code_link: "https://github.com/",
  },
  {
    name: "Home Rental Platform",
    description:
      "A full-featured home rental platform with property listings, search filters, and booking system. Includes user authentication and payment integration.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "stripe",
        color: "blue-text-gradient",
      },
    ],
    image: homeRental,
    source_code_link: "https://github.com/",
  },
  {
    name: "Admin Dashboard",
    description:
      "A comprehensive admin dashboard with user management, analytics, and data visualization. Built with React and modern UI components.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "chartjs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: adminDashboard,
    source_code_link: "https://github.com/",
  },
  {
    name: "University AttendanceHub",
    description:
      "A comprehensive, real-time attendance tracking platform for educational institutions with role-based access. Features include automated reporting, analytics, messaging system, and offline support built with Next.js, TypeScript, and Supabase.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "supabase",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "blue-text-gradient",
      },
    ],
    image: universityAuth,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
