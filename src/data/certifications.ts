export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  duration?: string;
  typeLabel: string;
  description: string;
  skills: string[];
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ai-security-bootcamp',
    title: 'AI Security Bootcamp – Guardrails, LLM Gateways, Observability',
    issuer: 'Udemy',
    date: 'October 2026',
    duration: '75 Hours',
    typeLabel: 'Course Completion (75 Hours)',
    credentialId: 'UC-ed92062-d52a-47d7-819f-ad47a5a8bd46',
    verificationUrl: 'https://www.udemy.com/certificate/UC-ed920621-d52a-47d7-819f-ad47a5a8bd46/',
    imageUrl: 'https://res.cloudinary.com/doqqy5ays/image/upload/v1797142168/ai-cert_xyfkkw.jpg',
    description:
      'Completed a 75-hour hands-on curriculum covering LLM guardrails, gateway architecture, prompt-injection defenses, red-team testing, and observability for AI applications.',
    skills: [
      'LLM Guardrails',
      'LLM Gateways',
      'Observability',
      'Red-Team Testing',
      'AI Security',
    ],
  },

  {
    id: 'full-stack-genai-agentic-python',
    title: 'Full Stack Generative & Agentic AI with Python',
    issuer: 'Udemy',
    date: 'February 2026',
    typeLabel: 'Course Completion',
    credentialId: 'UC-d2998d55-4e25-4839-8ba4-bf6582b91727',
    verificationUrl: 'https://ude.my/UC-d2998d55-4e25-4839-8ba4-bf6582b91727',
    imageUrl: 'https://res.cloudinary.com/doqqy5ays/image/upload/v1775882467/udemy-c_ndpzr1.jpg',
    description:
      'Covers full-stack development of generative AI applications and agent-based systems using Python, LLM integration, RAG workflows, and backend API orchestration.',
    skills: [
      'Generative AI',
      'Agentic AI',
      'Python',
      'LLMs',
      'RAG',
      'Backend Integration',
    ],
  },
];
