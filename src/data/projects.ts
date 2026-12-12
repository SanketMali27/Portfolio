export type ProjectCategory = 'AI/ML' | 'Full-Stack' | 'Backend' | 'Other';
export type ProjectTier = 'flagship' | 'featured' | 'standard' | 'archive';
export type ArchitectureDiagramType =
  | 'langgraph-rag'
  | 'cloudshare-s3'
  | 'foodbridge-geo'
  | 'documind-cnn'
  | 'ml-comparison'
  | 'multi-agent-archive'
  | 'banking-docker';

export interface ProjectItem {
  id: string;
  priorityOrder: number;
  tier: ProjectTier;
  title: string;
  tagline: string;
  shortDescription: string;
  problemSolved: string;
  architectureSummary: string;
  diagramType: ArchitectureDiagramType;
  categories: ProjectCategory[];
  techStack: string[];
  features: string[];
  githubUrl?: string;
  demoUrl?: string;
  linkNote?: string;
}

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'AI/ML',
  'Full-Stack',
  'Backend',
  'Other',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'autonomous-research-analytics-agent',
    priorityOrder: 1,
    tier: 'flagship',
    title: 'Autonomous Research & Analytics Agent',
    tagline: 'LangGraph-orchestrated AI research workspace with RAG, web search & Python execution',
    shortDescription:
      'A full-stack AI research workspace that uses LangGraph to orchestrate intelligent workflows across document retrieval, web research and Python-based data analysis.',
    problemSolved:
      'Standard LLM chat interfaces struggle when a task spans private documents, live web facts, and quantitative computation—often hallucinating answers without retrieval grounding or execution verification. This platform routes each query dynamically through specialized tools with persistent state, guardrails, and full trace observability.',
    architectureSummary:
      'React/TypeScript client -> FastAPI REST API -> LangGraph Supervisor Router -> [Qdrant Document RAG with Query Rewriting & Retrieval Grading | Tavily Web Research | Python Execution Tool] -> PostgreSQL + SQLAlchemy persistent memory & checkpoints -> LangSmith tracing & guardrail evaluation.',
    diagramType: 'langgraph-rag',
    categories: ['AI/ML', 'Full-Stack', 'Backend'],
    techStack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'PostgreSQL',
      'SQLAlchemy',
      'Qdrant',
      'Groq',
      'LangSmith',
      'React',
      'TypeScript',
    ],
    features: [
      'LangGraph supervisor and agent routing across tools and direct conversation',
      'Document ingestion, chunking, embeddings, and RAG pipeline',
      'Qdrant vector retrieval with query rewriting and retrieval grading',
      'Tavily-powered live web research integration',
      'Sandboxed Python execution tool for quantitative data analysis',
      'Persistent conversational memory via PostgreSQL and SQLAlchemy',
      'LangGraph checkpointing with conversation summaries and recent context',
      'LangSmith tracing and end-to-end workflow observability',
      'AI guardrails and evaluation workflows for grounded responses',
    ],
    linkNote: 'Repository & live deployment links are not yet published in this portfolio.',
  },
  {
    id: 'cloudshare-secure-file-sharing',
    priorityOrder: 2,
    tier: 'featured',
    title: 'CloudShare – Secure File Sharing Platform',
    tagline: 'Authenticated cloud file sharing with S3 signed URLs, redeem codes & EC2 deployment',
    shortDescription:
      'A full-stack cloud file-sharing platform with secure authentication and controlled file-sharing functionality.',
    problemSolved:
      'Exposing object storage directly or sharing unrestricted public links creates security and bandwidth risks. CloudShare enforces per-user ownership, short-lived JWT access/refresh rotation, time-bounded redeem codes, download limits, and pre-signed S3 transfers behind an Nginx reverse proxy.',
    architectureSummary:
      'React frontend -> Nginx reverse proxy -> Node.js/Express REST API (PM2 managed) -> JWT access/refresh auth + per-user metadata -> AWS S3 pre-signed upload/download URLs + QR & redeem-code share endpoints.',
    diagramType: 'cloudshare-s3',
    categories: ['Full-Stack', 'Backend'],
    techStack: ['React', 'Node.js', 'Express.js', 'JWT', 'AWS S3', 'EC2', 'Nginx', 'PM2'],
    features: [
      'JWT access and refresh-token authentication flow',
      'AWS S3 signed URLs for direct, secure upload and download',
      'Per-user file metadata tracking and access control',
      'Configurable redeem-code expiration windows',
      'Enforced per-link download limits',
      'QR-code generation for instant mobile sharing',
      'Dedicated public share pages with validation',
      'AWS EC2 production hosting with Nginx reverse proxy and PM2 process management',
    ],
    linkNote: 'Repository & live deployment links are not yet published in this portfolio.',
  },
  {
    id: 'foodbridge-food-redistribution',
    priorityOrder: 3,
    tier: 'featured',
    title: 'FoodBridge – Intelligent Food Redistribution Platform',
    tagline: 'Multi-criteria food matching, GeoJSON discovery & real-time Socket.IO coordination',
    shortDescription:
      'A platform connecting food donors, recipients and NGOs through intelligent food redistribution workflows.',
    problemSolved:
      'Surplus food loses safety and usability rapidly when matching relies on manual calls or naive nearest-neighbor lists. FoodBridge ranks and routes donations using NGO-configurable multi-criteria scoring across waiting time, demand match, distance, quantity suitability, and pickup availability.',
    architectureSummary:
      'React + Leaflet GeoJSON map UI <-> Node.js/Express REST API & Socket.IO real-time hub -> Role-based donor/NGO workflows + Multi-criteria ranking engine (distance, wait time, demand, quantity, pickup window).',
    diagramType: 'foodbridge-geo',
    categories: ['Full-Stack', 'Backend'],
    techStack: ['React', 'Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Leaflet', 'GeoJSON'],
    features: [
      'End-to-end donation listing and recipient request workflows',
      'Location-based donation discovery using Leaflet and GeoJSON',
      'NGO-configurable multi-criteria ranking preferences',
      'Demand matching and quantity suitability scoring',
      'Distance-based prioritization and waiting-time consideration',
      'Pickup availability verification in ranking logic',
      'Real-time Socket.IO notifications for status and match updates',
      'Interactive geographical visualization of donors and requests',
    ],
    githubUrl: 'https://github.com/SanketMali27/capstone-Proj',
  },
  {
    id: 'documind-ai-document-classification',
    priorityOrder: 4,
    tier: 'standard',
    title: 'DocuMind AI – Document Classification',
    tagline: 'PyTorch CNN pipeline classifying invoices, scientific papers & resumes',
    shortDescription:
      'A CNN-based document image classification system for invoices, scientific publications and resumes.',
    problemSolved:
      'Automated document processing pipelines require accurate upfront routing before running domain-specific OCR or extraction. DocuMind AI learns structural visual patterns across document classes with reproducible preprocessing and best-checkpoint selection.',
    architectureSummary:
      'Hugging Face Datasets -> Custom PyTorch Dataset & DataLoader (resize + tensor normalization) -> Convolutional Neural Network -> CrossEntropyLoss + Adam optimizer -> Train/Validation split + Best-model checkpointing -> Unseen document inference.',
    diagramType: 'documind-cnn',
    categories: ['AI/ML'],
    techStack: ['Python', 'PyTorch', 'Hugging Face Datasets', 'CNN'],
    features: [
      'Structured image preprocessing, resizing, and tensor conversion',
      'Custom PyTorch Dataset and DataLoader implementation',
      'CNN architecture tailored for document layout classification',
      'Train and validation evaluation pipelines',
      'CrossEntropyLoss optimization with Adam optimizer',
      'Best-model checkpointing based on validation performance',
      'Inference pipeline on unseen document images',
    ],
    linkNote: 'Repository link is not yet published in this portfolio.',
  },
  {
    id: 'ml-model-comparison-system',
    priorityOrder: 5,
    tier: 'standard',
    title: 'ML Model Comparison System',
    tagline: 'Controlled five-classifier benchmarking pipeline on Heart Disease data',
    shortDescription:
      'An ML workflow comparing multiple classification algorithms on a Heart Disease dataset.',
    problemSolved:
      'Comparing machine learning models across ad-hoc notebooks often introduces data leakage or inconsistent scaling. This system evaluates five distinct classifiers under an identical preprocessing pipeline and selects the best performer automatically.',
    architectureSummary:
      'Heart Disease CSV -> Shared preprocessing & feature scaling -> Parallel evaluation (Logistic Regression, Random Forest, SVM, KNN, Decision Tree) -> Accuracy, Precision, Recall, F1-score matrix -> Best-model selector + Matplotlib comparison plots.',
    diagramType: 'ml-comparison',
    categories: ['AI/ML'],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    features: [
      'Consistent preprocessing and feature scaling across all models',
      'Side-by-side training for Logistic Regression, Random Forest, SVM, KNN, and Decision Tree',
      'Automated computation of Accuracy, Precision, Recall, and F1-score',
      'Programmatic best-model selection from evaluation metrics',
      'Comparative metric visualizations generated with Matplotlib',
    ],
    linkNote: 'Repository link is not yet published in this portfolio.',
  },
  {
    id: 'personal-ai-advisor',
    priorityOrder: 6,
    tier: 'archive',
    title: 'Personal AI Advisor (Multi-Agent RAG System)',
    tagline: 'Domain-specific RAG advisors across medical, finance, education & legal contexts',
    shortDescription:
      'A multi-agent AI system providing document-grounded domain assistance using Qdrant vector retrieval and Groq inference.',
    problemSolved:
      'Generic single-prompt assistants mix unrelated context across sensitive domains. Isolating vector collections per domain keeps retrieval focused on uploaded reference material.',
    architectureSummary:
      'React Client -> Node.js/Express API -> Domain Router -> Qdrant Vector Collections -> Groq LLM Response + Chat History Persistence.',
    diagramType: 'multi-agent-archive',
    categories: ['AI/ML', 'Full-Stack', 'Other'],
    techStack: ['React', 'Node.js', 'MongoDB', 'RAG', 'Qdrant', 'Groq API'],
    features: [
      'Document upload and embedding pipeline per domain',
      'Domain-isolated Qdrant vector search retrieval',
      'Persistent chat history and user authentication',
    ],
    githubUrl: 'https://github.com/SanketMali27/personal-ai-advisor',
  },
  {
    id: 'multi-agent-research-team',
    priorityOrder: 7,
    tier: 'archive',
    title: 'Multi-Agent Research Team',
    tagline: 'Role-specialized Researcher, Critic, Synthesizer & Writer agent pipeline',
    shortDescription:
      'A MERN-based multi-agent workflow where specialized LLM roles collaborate via compressed shared memory to produce structured reports.',
    problemSolved:
      'Passing full raw transcripts between sequential agents bloats token usage. Compressing intermediate outputs into shared memory preserves key findings across agent handoffs.',
    architectureSummary:
      'Topic Prompt -> Researcher -> Critic -> Synthesizer -> Writer via Shared Compressed Memory -> Structured Report.',
    diagramType: 'multi-agent-archive',
    categories: ['AI/ML', 'Other'],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'LLM', 'Groq API'],
    features: [
      'Sequential Researcher, Critic, Synthesizer, and Writer roles',
      'Token-efficient shared memory compression across pipeline stages',
      'Structured research report output generation',
    ],
    githubUrl: 'https://github.com/SanketMali27/Research-agent-Ai',
  },
  {
    id: 'bank-management-system',
    priorityOrder: 8,
    tier: 'archive',
    title: 'Bank Management & Investment System',
    tagline: 'Full-stack banking ledger, transfers & asset tracking with Docker support',
    shortDescription:
      'A full-stack banking simulation platform supporting JWT-authenticated account operations, transaction ledgers, and asset tracking.',
    problemSolved:
      'Combines transactional account workflows (deposits, withdrawals, transfers) with portfolio tracking in a containerized Node.js and MongoDB architecture.',
    architectureSummary:
      'React UI -> Express REST API (JWT Auth) -> MongoDB Account & Ledger Collections -> Containerized via Docker.',
    diagramType: 'banking-docker',
    categories: ['Full-Stack', 'Backend', 'Other'],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Docker'],
    features: [
      'JWT-authenticated account management and fund transfers',
      'Transaction ledger and asset tracking for stocks and metals',
      'Containerized deployment configuration with Docker',
    ],
    githubUrl: 'https://github.com/SanketMali27/bank-management-system',
  },
];
