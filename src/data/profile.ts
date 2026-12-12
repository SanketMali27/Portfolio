export interface JourneyMilestone {
  id: string;
  period: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  topics: string[];
  link?: {
    label: string;
    url: string;
  };
}

export const PROFILE = {
  name: 'Sanket Mali',
  initials: 'SM',
  handle: 'SanketMali27',
  positioning: 'Software Engineer | Full-Stack Developer | Generative AI Engineer',
  headline: 'Building Intelligent Software & AI-Powered Products.',
  supportingDescription:
    "I'm a Computer Science student and developer passionate about building scalable applications, intelligent AI systems, autonomous agents and practical software solutions.",
  heroHighlights: [
    'Full-stack development',
    'Agentic AI',
    'RAG systems',
    'Backend engineering',
    'Cloud deployment',
  ],
  aboutParagraphs: [
    "I'm a B.Tech Computer Science and Business Systems student at JSPM Rajarshi Shahu College of Engineering, Pune, graduating in 2027.",
    'I enjoy building full-stack applications and intelligent software systems. My work includes REST API development, cloud deployment, document-based RAG pipelines, multi-agent workflows and AI-powered applications.',
    "I'm particularly interested in Agentic AI, backend engineering, system design and building reliable real-world software.",
  ],
  location: 'Pune, Maharashtra, India',
  email: 'sanketsmali27@gmail.com',
  githubUrl: 'https://github.com/SanketMali27',
  linkedinUrl: 'https://linkedin.com/in/sanket-mali27',
  leetcodeUrl: 'https://leetcode.com/u/sanketmali27/',
  resumeUrl: 'https://drive.google.com/file/d/14sO7cauC2SsHc-t2XM2gFRuU7wcvJKpI/view?usp=sharing',
  liveUrl: 'https://portfolio-iota-six-fghvbmyvbm.vercel.app/',
  repoUrl: 'https://github.com/SanketMali27/Portfolio',
} as const;

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  major: 'Computer Science and Business Systems (CSBS)',
  institution: 'JSPM Rajarshi Shahu College of Engineering, Pune',
  university: 'Savitribai Phule Pune University (SPPU)',
  period: '2023 – 2027',
  focusAreas: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'System Design Fundamentals',
  ],
} as const;

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'cs-foundations',
    period: '2023 – 2024',
    phase: 'Foundations & Algorithmic Thinking',
    title: 'Computer Science Core & C++ Problem Solving',
    description:
      'Started B.Tech in Computer Science and Business Systems at JSPM RSCOE, Pune. Built strong fundamentals in C++, OOP, DBMS, Operating Systems, and Computer Networks while practicing algorithmic problem solving consistently on LeetCode.',
    tags: ['C++', 'Data Structures & Algorithms', 'OOP', 'DBMS', 'OS & Networks'],
  },
  {
    id: 'fullstack-backend',
    period: '2024 – 2025',
    phase: 'Full-Stack & Backend Systems',
    title: 'REST APIs, Authentication & Real-Time Web Applications',
    description:
      'Transitioned into end-to-end web engineering with React, TypeScript, Node.js, Express.js, and PostgreSQL. Built real-time communication workflows with Socket.IO, role-based access control, and geospatial matching in FoodBridge.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Socket.IO', 'PostgreSQL'],
  },
  {
    id: 'cloud-deployment',
    period: '2025 – Early 2026',
    phase: 'Cloud Infrastructure & Production Deployment',
    title: 'AWS (EC2, S3), Nginx, PM2 & Secure File Workflows',
    description:
      'Engineered CloudShare with JWT access/refresh tokens, AWS S3 signed URLs, and configurable redeem-code controls. Deployed applications on AWS EC2 behind Nginx reverse proxies with PM2 process management and explored Docker containerization.',
    tags: ['AWS EC2', 'AWS S3', 'JWT', 'Nginx', 'PM2', 'Docker'],
  },
  {
    id: 'genai-agents',
    period: '2026 – Present',
    phase: 'Generative AI, Agentic Workflows & AI Security',
    title: 'LangGraph Agents, Qdrant RAG, Guardrails & ML Pipelines',
    description:
      'Focused on production-oriented AI engineering: built the Autonomous Research & Analytics Agent with FastAPI, LangGraph routing, Qdrant vector retrieval, PostgreSQL conversational memory, and LangSmith observability, alongside PyTorch CNN and Scikit-learn ML systems.',
    tags: ['FastAPI', 'LangGraph', 'Qdrant', 'LangSmith', 'PyTorch', 'Guardrails'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'leetcode-400',
    title: '400+ LeetCode Problems Solved',
    metric: '400+ Solved',
    subtitle: 'Primary Language: C++',
    description:
      'Consistent algorithmic practice focused on time-space trade-offs, clean C++ implementations, and core problem-solving patterns.',
    topics: ['Arrays & Hashing', 'Strings', 'Trees & BST', 'Graphs & Traversals', 'Dynamic Programming'],
    link: {
      label: 'View LeetCode Profile',
      url: 'https://leetcode.com/u/sanketmali27/',
    },
  },
  {
    id: 'hackathons-contests',
    title: 'Hackathons & Coding Contests',
    metric: 'Active Participant',
    subtitle: 'Team Prototyping & Competitive Programming',
    description:
      'Participated in hackathons and coding contests to build rapid prototypes under time constraints, collaborate across roles, and apply algorithmic reasoning to real-world prompts.',
    topics: ['Rapid Prototyping', 'Full-Stack Collaboration', 'Timed Problem Solving', 'System Trade-offs'],
  },
];
