// Mock data for portfolio - Replace with real data later

export const personalInfo = {
  name: "Alex Rodriguez",
  title: "Senior Software Engineer",
  tagline: "Building Scalable Systems & Crafting Digital Experiences",
  bio: "Passionate software engineer with 8+ years of experience building high-performance web applications and distributed systems. Specialized in full-stack development with expertise in modern JavaScript frameworks, cloud architecture, and system design.",
  email: "alex.rodriguez@example.com",
  phone: "+1 (555) 123-4567",
  github: "https://github.com/alexrodriguez",
  linkedin: "https://linkedin.com/in/alexrodriguez",
  location: "San Francisco, CA"
};

export const experience = [
  {
    id: 1,
    company: "TechCorp Inc.",
    position: "Senior Software Engineer",
    duration: "2021 - Present",
    description: "Lead development of cloud-native microservices architecture serving 10M+ users. Architected and implemented real-time data processing pipeline using Apache Kafka and Redis.",
    technologies: ["React", "Node.js", "AWS", "Kubernetes", "PostgreSQL"]
  },
  {
    id: 2,
    company: "StartupHub",
    position: "Full Stack Developer",
    duration: "2019 - 2021",
    description: "Built and scaled SaaS platform from MVP to 1000+ enterprise clients. Reduced API response time by 60% through optimization and caching strategies.",
    technologies: ["Vue.js", "Python", "Django", "Docker", "MongoDB"]
  },
  {
    id: 3,
    company: "Digital Solutions Ltd.",
    position: "Software Developer",
    duration: "2017 - 2019",
    description: "Developed responsive web applications and RESTful APIs. Collaborated with design team to implement pixel-perfect UI components and smooth animations.",
    technologies: ["Angular", "Express.js", "MySQL", "Git", "SASS"]
  }
];

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect - Professional",
    issuer: "Amazon Web Services",
    year: "2023",
    icon: "☁️"
  },
  {
    id: 2,
    name: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    year: "2022",
    icon: "🔷"
  },
  {
    id: 3,
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    year: "2022",
    icon: "⎈"
  },
  {
    id: 4,
    name: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    year: "2021",
    icon: "🍃"
  }
];

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Language" },
  { name: "Django", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "GraphQL", category: "API" },
  { name: "REST API", category: "API" },
  { name: "Git", category: "Tools" },
  { name: "CI/CD", category: "DevOps" },
  { name: "Terraform", category: "DevOps" },
  { name: "WebGL", category: "Graphics" }
];

export const projects = [
  {
    id: 1,
    title: "CloudScale Platform",
    description: "Enterprise-grade cloud infrastructure management platform with real-time monitoring and auto-scaling capabilities. Built to handle millions of requests per day.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js", "AWS", "Kubernetes", "Redis"],
    link: "#",
    featured: true
  },
  {
    id: 2,
    title: "DataFlow Analytics",
    description: "Real-time data visualization and analytics dashboard for enterprise clients. Processes and visualizes complex datasets with sub-second latency.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    technologies: ["Vue.js", "Python", "PostgreSQL", "D3.js", "WebSocket"],
    link: "#",
    featured: true
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "AI-powered content creation platform leveraging GPT models. Generates high-quality marketing copy, blog posts, and social media content.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    technologies: ["Next.js", "OpenAI API", "MongoDB", "Tailwind CSS"],
    link: "#",
    featured: true
  },
  {
    id: 4,
    title: "SecureAuth System",
    description: "Multi-factor authentication and identity management system with biometric support. Implemented zero-trust security architecture.",
    image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&h=600&fit=crop",
    technologies: ["React", "Django", "JWT", "OAuth 2.0", "Docker"],
    link: "#",
    featured: false
  },
  {
    id: 5,
    title: "E-Commerce Suite",
    description: "Full-featured e-commerce platform with payment integration, inventory management, and real-time order tracking. Scaled to support 50K+ daily transactions.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    technologies: ["React", "Stripe API", "Node.js", "PostgreSQL", "Redis"],
    link: "#",
    featured: false
  }
];
