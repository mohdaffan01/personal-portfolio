
export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [

  {
  title: "Distributed API Gateway",

  description:
    "Distributed API Gateway system with a load balancer, multiple gateway instances, health checks, reverse proxying, API routing, and Redis caching for scalable and fault-tolerant request handling.",

  tech: [
    "Node.js",
    "Express.js",
    "HTTP Proxy",
    "Load Balancing",
    "Gateway Instances",
    "Health Checks",
    "Redis",
    "API Routing",
    "Docker",
    "REST API"
  ],

  github: "https://github.com/mohdaffan01/distributed-api-gateway",

  demo: "https://github.com/mohdaffan01/distributed-api-gateway",
},

  {
    title: "Proxy-Server (C)",
    description:
      "Multithreaded HTTP Proxy Server in C using socket programming and POSIX threads with LRU caching for efficient request handling and faster repeated responses.",
    tech: [
      "C",
      "Socket Programming",
      "POSIX Threads (pthreads)",
      "HTTP Protocol",
      "LRU Cache",
      "Linux Networking",
      "Semaphore & Mutex Synchronization"
    ],
    github: "https://github.com/mohdaffan01/proxy-server",
    demo: "https://github.com/mohdaffan01/proxy-server",
  },
  {
    title: "Admin Dashboard",
    description:
      "Full-stack Admin Dashboard built with MERN stack featuring secure authentication, user management, and responsive UI using Tailwind CSS.",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    github: "https://github.com/mohdaffan01/MERN-projects/tree/main/admin-dashboard",
    demo: "https://github.com/mohdaffan01/MERN-projects/tree/main/admin-dashboard",
  },
  {
    title: "Personal Portfolio",
    description: "A modern and responsive personal portfolio showcasing projects, skills, and experience with smooth animations.",
    tech: ["React", "Tailwind CSS", "vite"],
    github: "https://github.com/mohdaffan01/personal-portfolio",
    demo: "https://affan-personalportfolio.netlify.app/",
  },
];


