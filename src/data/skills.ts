export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'genai'
  | 'ml'
  | 'databases'
  | 'cloud'
  | 'core';

export interface SkillTag {
  name: string;
  note?: 'Hands-on' | 'Coursework';
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: 'violet' | 'teal';
  items: SkillTag[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, DSA, backend & web',
    accent: 'violet',
    items: [
      { name: 'C++' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Component architecture, state & responsive UI',
    accent: 'teal',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React.js' },
      { name: 'Next.js' },
      { name: 'Vite' },
      { name: 'Tailwind CSS' },
      { name: 'Zustand' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, auth flows & real-time services',
    accent: 'violet',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI' },
      { name: 'REST APIs' },
      { name: 'JWT Authentication' },
      { name: 'Authorization' },
      { name: 'Socket.IO' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & Agentic AI',
    subtitle: 'Multi-agent routing, RAG, evaluation & safety',
    accent: 'teal',
    items: [
      { name: 'LLMs' },
      { name: 'Prompt Engineering' },
      { name: 'RAG' },
      { name: 'Agentic AI' },
      { name: 'Multi-Agent Systems' },
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'Google ADK' },
      { name: 'MCP' },
      { name: 'Tool Calling' },
      { name: 'Hugging Face Transformers' },
      { name: 'LLM Evaluation' },
      { name: 'Guardrails' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Deep Learning',
    subtitle: 'Model training, vision CNNs & data analysis',
    accent: 'violet',
    items: [
      { name: 'PyTorch' },
      { name: 'Scikit-learn' },
      { name: 'CNN' },
      { name: 'Embeddings' },
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Matplotlib' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational persistence & vector retrieval',
    accent: 'teal',
    items: [
      { name: 'PostgreSQL' },
      { name: 'SQL' },
      { name: 'SQLAlchemy' },
      { name: 'Qdrant' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Hands-on EC2/S3 deployment & AWS coursework',
    accent: 'violet',
    items: [
      { name: 'AWS EC2', note: 'Hands-on' },
      { name: 'AWS S3', note: 'Hands-on' },
      { name: 'Docker' },
      { name: 'Nginx' },
      { name: 'PM2' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'CI/CD fundamentals' },
      { name: 'AWS IAM', note: 'Coursework' },
      { name: 'VPC', note: 'Coursework' },
      { name: 'CloudFront', note: 'Coursework' },
      { name: 'Route 53', note: 'Coursework' },
      { name: 'RDS', note: 'Coursework' },
      { name: 'CloudWatch', note: 'Coursework' },
    ],
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    subtitle: 'Foundational CS theory & system thinking',
    accent: 'teal',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'System Design Fundamentals' },
    ],
  },
];
