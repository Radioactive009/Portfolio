export const siteConfig = {
  name: "Kislay Kumar",
  title: "AI & Software Engineer",
  tagline: "Building Generative AI applications, RAG pipelines, and multi-agent systems",
  specialization:
    "I build Generative AI applications, RAG pipelines, and multi-agent systems with a focus on scalable solutions to real-world problems.",
  contact: {
    email: "kislayreigns20092002@gmail.com",
    phone: "+918434460542",
    github: "https://github.com/Radioactive009",
    linkedin: "https://www.linkedin.com/in/kislay-kumar009/",
  },
};

export type Project = {
  id: string;
  title: string;
  category: string;
  tags: string[];
  metric: string;
  description: string;
  details: string[];
  highlight?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  gradient: string;
  accentColor: string;
};

export const aiProjects: Project[] = [
  {
    id: "devagents",
    title: "DevAgents",
    category: "Agentic AI",
    tags: ["Python", "Multi-Agent Orchestration", "Pytest", "TF-IDF", "Logistic Regression"],
    metric: "Multi-Agent Developer",
    description:
      "Multi-agent AI developer where a Supervisor Agent coordinates agents for architecture, code generation, testing, and debugging.",
    details: [
      "Built a multi-agent AI developer where a Supervisor Agent coordinates agents for architecture, code generation, testing, and debugging.",
      "Engineered a self-correction loop that runs generated code, analyzes Pytest failures, and iteratively refines solutions.",
      "Added a TF-IDF + Logistic Regression model to classify test failures and guide debugging.",
    ],
    highlight: true,
    githubUrl: "https://github.com/Radioactive009/DevAgents",
    gradient: "from-neon-blue to-purple-600",
    accentColor: "#00D4FF",
  },
  {
    id: "ai-customer-intelligence",
    title: "AI Customer Intelligence Engine",
    category: "AI / NLP",
    tags: ["Python", "NLP", "LLaMA 3", "Logistic Regression", "Streamlit"],
    metric: "88% Accuracy",
    description:
      "Sentiment classifier trained on 49K+ customer reviews, with a hybrid aspect-based sentiment analysis pipeline and a real-time Streamlit dashboard.",
    details: [
      "Trained a sentiment classifier on 49K+ customer reviews with 88% accuracy.",
      "Built a hybrid Aspect-Based Sentiment Analysis pipeline (rule-based NLP + LLaMA 3), improving aspect-context mapping by 40%.",
      "Delivered a real-time Streamlit dashboard showing sentiment and aspect-level insights.",
    ],
    highlight: true,
    githubUrl:
      "https://github.com/Radioactive009/Ai-Business-Insights-and-Decision-Engine-NLP-Project-",
    gradient: "from-purple-500 to-neon-purple",
    accentColor: "#BD00FF",
  },
  {
    id: "geointel-ai",
    title: "GeoIntel AI",
    category: "Geopolitical Intelligence",
    tags: ["Python", "FastAPI", "PostgreSQL", "SQLite", "NLP"],
    metric: "Live Platform",
    description:
      "Real-time geopolitical intelligence platform with automated news ingestion, NLP event classification, and country-level risk scoring.",
    details: [
      "Built and deployed a real-time geopolitical intelligence platform with automated news ingestion using FastAPI.",
      "Implemented NLP event classification and risk scoring to turn raw news into country-level insights.",
      "Designed a PostgreSQL/SQLite data layer with deduplication and scheduled background jobs.",
    ],
    highlight: true,
    githubUrl: "https://github.com/Radioactive009/GeoIntel",
    liveUrl: "https://geo-intel-livid.vercel.app",
    gradient: "from-neon-cyan to-neon-blue",
    accentColor: "#00FFE5",
  },
  {
    id: "multi-agent-debate",
    title: "Multi-Agent Debate & Reasoning System",
    category: "Agentic AI",
    tags: ["LLMs", "LoRA", "FAISS", "Streamlit", "BLEU/ROUGE"],
    metric: "93% Evaluation Accuracy",
    description:
      "Multi-agent LLM debate system with Pro/Con agents, ML scoring, and an LLM judge.",
    details: [
      "Developed a multi-agent LLM debate system with Pro/Con agents, ML scoring, and an LLM judge, reaching 93% accuracy in evaluation.",
      "Fine-tuned a model with LoRA and built prompt-based debate orchestration to improve agent reasoning.",
      "Integrated FAISS vector memory and a Streamlit dashboard; evaluated with BLEU/ROUGE and error analysis.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/Ai-Powered-Legal-Assistant",
    gradient: "from-purple-400 to-neon-blue",
    accentColor: "#A855F7",
  },
  {
    id: "finpilot-ai",
    title: "FinPilot-AI",
    category: "Finance AI",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "LangGraph", "FAISS"],
    metric: "FinanceAI Copilot",
    description:
      "AI finance platform for analyzing invoices, expense reports, audit reports, vendor statements, and company policies.",
    details: [
      "Built with Next.js, FastAPI, PostgreSQL, SQLAlchemy, LangGraph, and Docker.",
      "Uses FAISS vector search, PyMuPDF + PaddleOCR parsing, and Groq LLM integration.",
      "Includes JWT authentication, document upload and processing, invoice extraction, and OCR text extraction.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/FinPilot-AI",
    gradient: "from-neon-blue to-purple-500",
    accentColor: "#00D4FF",
  },
];

export const devProjects: Project[] = [
  {
    id: "sprintly",
    title: "Sprintly",
    category: "Web App",
    tags: ["Next.js"],
    metric: "Live on Vercel",
    description: "Next.js web app with a live deployment on Vercel.",
    details: [
      "Next.js project bootstrapped with create-next-app.",
      "Live demo: https://sprintly-phi.vercel.app",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/Sprintly",
    liveUrl: "https://sprintly-phi.vercel.app",
    gradient: "from-neon-blue to-purple-500",
    accentColor: "#00D4FF",
  },
  {
    id: "civiclens",
    title: "CivicLens",
    category: "Civic Intelligence",
    tags: ["Django", "React", "PostgreSQL", "Redis", "Celery"],
    metric: "Full-Stack Platform",
    description:
      "Open-access political, electoral, and demographic intelligence platform for researchers, public administrators, policy think tanks, and investigative journalists.",
    details: [
      "Aggregates constituency records, historical Vidhan Sabha assembly returns, socioeconomic indices, and public interest issues, starting with Haryana, India.",
      "Includes a constituency explorer, historical election analytics, demographic analytics, side-by-side comparison, issue tracking, and report exports.",
      "Built with Django REST Framework, React, PostgreSQL, Redis, and Celery.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/CivicLens",
    gradient: "from-purple-600 to-neon-cyan",
    accentColor: "#BD00FF",
  },
];

export const aiSkills = [
  "RAG Pipelines",
  "Large Language Models (LLMs)",
  "LangChain & LangGraph",
  "Embeddings & Vector Search",
  "Prompt Engineering & Guardrails",
  "AI Agents & Multi-Agent Orchestration",
  "Supervisor / Judge Agent Workflows",
  "Self-Correction Loops",
  "LoRA Fine-Tuning",
  "BERT & NLP",
  "Sentiment Analysis",
  "Model Evaluation (BLEU/ROUGE)",
];

export const engineeringSkills = [
  "Python",
  "FastAPI",
  "REST APIs",
  "JWT",
  "Streamlit",
  "SQL",
  "Data Analysis",
  "PostgreSQL (pgvector)",
  "MySQL",
  "SQLite",
  "MongoDB",
];

export const toolsSkills = [
  "Git & GitHub",
  "LLM APIs",
  "React",
  "Pytest",
];
