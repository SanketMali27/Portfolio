import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Server, Terminal as TerminalIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface TerminalEntry {
  command: string;
  output: string[];
}

const COMMAND_OUTPUTS: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  about     — Background, degree & engineering focus',
    '  skills    — Core stack across Full-Stack, Backend & GenAI',
    '  projects  — Prioritized engineering projects',
    '  contact   — Email, GitHub, LinkedIn & location',
    '  clear     — Reset terminal output',
  ],
  about: [
    'Sanket Mali — B.Tech CSBS (2023–2027), JSPM RSCOE, Pune.',
    'Focus: Full-stack systems, REST APIs, RAG pipelines, Agentic AI, and AWS deployment.',
  ],
  skills: [
    'Languages : C++, Python, JavaScript, TypeScript, SQL',
    'Backend   : Node.js, Express.js, FastAPI, JWT, Socket.IO',
    'Frontend  : React.js, Next.js, Vite, Tailwind CSS, Zustand',
    'AI/ML     : LangGraph, LangChain, Qdrant, PyTorch, Scikit-learn, Guardrails',
    'Infra/DB  : PostgreSQL, SQLAlchemy, AWS EC2/S3 (hands-on), Docker, Nginx, PM2',
  ],
  projects: [
    '1. Autonomous Research & Analytics Agent (LangGraph, FastAPI, Qdrant, PostgreSQL)',
    '2. CloudShare – Secure File Sharing Platform (React, Node.js, AWS S3, EC2, Nginx)',
    '3. FoodBridge – Intelligent Food Redistribution Platform (Socket.IO, Leaflet, GeoJSON)',
    '4. DocuMind AI – Document Classification (PyTorch CNN)',
    '5. ML Model Comparison System (Scikit-learn, Pandas, Matplotlib)',
  ],
  contact: [
    `Email    : ${PROFILE.email}`,
    `GitHub   : ${PROFILE.githubUrl}`,
    `LinkedIn : ${PROFILE.linkedinUrl}`,
    `Location : ${PROFILE.location}`,
  ],
};

const QUICK_HIGHLIGHTS = [
  {
    icon: Server,
    title: 'Backend & APIs',
    detail: 'RESTful services with FastAPI and Express.js, JWT refresh auth, and PostgreSQL persistence.',
  },
  {
    icon: Cpu,
    title: 'Agentic AI & RAG',
    detail: 'LangGraph tool routing, Qdrant retrieval grading, LangSmith tracing, and LLM guardrails.',
  },
  {
    icon: Database,
    title: 'Data & Persistence',
    detail: 'Relational schemas via SQLAlchemy, vector indexing on Qdrant, and stateful checkpoints.',
  },
  {
    icon: Code2,
    title: 'DSA Foundation',
    detail: '400+ LeetCode problems solved in C++ across trees, graphs, strings, and dynamic programming.',
  },
];

export function About() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'about',
      output: COMMAND_OUTPUTS.about,
    },
  ]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = COMMAND_OUTPUTS[cmd] ?? [
      `Command not found: "${cmd}". Type "help" for available commands.`,
    ];
    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering Mindset & Technical Background"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative & highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-6"
          >
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid gap-3 pt-4 sm:grid-cols-2">
              {QUICK_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <Icon className="mb-2.5 h-4 w-4 text-[var(--accent-secondary)]" />
                    <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Developer Workspace Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0c0e14] text-[#e4e4e7] shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#12151f] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <TerminalIcon className="h-3.5 w-3.5 text-violet-400" />
                    sanket@workspace:~
                  </span>
                </div>
                <span className="font-mono text-[11px] text-zinc-500">interactive-cli</span>
              </div>

              {/* Preset command chips */}
              <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#10131c] px-4 py-2.5">
                {(['help', 'about', 'skills', 'projects', 'contact', 'clear'] as const).map(
                  (cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-violet-400/60 hover:text-white cursor-pointer"
                    >
                      {cmd}
                    </button>
                  ),
                )}
              </div>

              <div className="max-h-72 min-h-[15rem] space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
                {history.length === 0 ? (
                  <p className="text-zinc-500">
                    Terminal cleared. Click a command above or type &quot;help&quot;.
                  </p>
                ) : (
                  history.map((entry, idx) => (
                    <div key={`${entry.command}-${idx}`} className="space-y-1">
                      <div className="flex items-center gap-2 text-teal-400">
                        <span>$</span>
                        <span className="text-white">{entry.command}</span>
                      </div>
                      <div className="space-y-0.5 pl-4 text-zinc-300">
                        {entry.output.map((line, lineIdx) => (
                          <p key={lineIdx} className="break-words">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-white/10 bg-[#0e1118] px-4 py-3 font-mono text-xs"
              >
                <label htmlFor="workspace-cli-input" className="text-violet-400">
                  $
                </label>
                <input
                  id="workspace-cli-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a command (help, skills, projects, contact)..."
                  aria-label="Developer workspace command input"
                  className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
                />
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
