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
  {
    id: "infravision",
    title: "InfraVision",
    category: "Smart City Analytics",
    tags: ["Python", "Next.js", "GeoAI", "Machine Learning", "GIS"],
    metric: "Smart City Platform",
    description:
      "Smart city analytics platform for infrastructure gap scores, health access and urban green balance indexes, road and housing planning, and congestion heatmaps.",
    details: [
      "Full-stack smart city analytics platform that combines machine learning, geospatial analysis, and interactive visualization for urban planning.",
      "Scores school, hospital, and park coverage, with a Health Access Index (HAI) and Urban Green Balance Index (UGBI).",
      "Adds road network and housing planning, traffic congestion heatmaps, urban growth forecasting, and AI decision support.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/Infra-Vision",
    liveUrl: "https://infra-vision-delta.vercel.app",
    gradient: "from-neon-cyan to-neon-blue",
    accentColor: "#00FFE5",
  },
  {
    id: "shl-conversational-recommender",
    title: "SHL Conversational Assessment Recommender",
    category: "Conversational AI",
    tags: ["FastAPI", "Groq Llama 3.3", "ChromaDB", "RAG", "BM25"],
    metric: "Assessment Recommender",
    description:
      "Stateless RAG API that recommends SHL assessments from recruiter intent using FastAPI, Groq Llama 3.3, and ChromaDB.",
    details: [
      "Stateless conversational RAG API that recommends SHL assessments from recruiter intent and grounded catalog data.",
      "Combines BM25 keyword search with ChromaDB semantic search and a custom reranker, then generates structured responses with Groq Llama 3.3.",
      "Supports clarification, comparison, and refinement, filters to individual assessments, and declines off-topic requests.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/SHL-Chatbot-AI",
    gradient: "from-purple-500 to-neon-purple",
    accentColor: "#BD00FF",
  },
  {
    id: "rag-research-paper-ai",
    title: "RAG-based Research Paper AI",
    category: "Research AI",
    tags: ["Streamlit", "LangChain", "FAISS", "ChromaDB", "Ollama"],
    metric: "Modular RAG Pipeline",
    description:
      "Modular RAG pipeline over research papers: ingestion, chunking, embeddings, vector stores, retrieval, LLM answers, and a Streamlit chat app.",
    details: [
      "Built a modular RAG pipeline over research papers with PDF ingestion, text extraction, and OCR fallback.",
      "Splits papers into overlapping chunks, creates embeddings, and supports FAISS and ChromaDB vector stores.",
      "Retrieves relevant passages, answers questions with an Ollama LLM using context-only rules, and serves the flow in a Streamlit chat app.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/RAG-based-Research-Paper-AI",
    gradient: "from-neon-blue to-purple-500",
    accentColor: "#00D4FF",
  },
  {
    id: "smart-classroom-analytics",
    title: "Smart Classroom Analytics",
    category: "Speech Analytics",
    tags: ["Streamlit", "Whisper", "KeyBERT", "Transformers", "Librosa"],
    metric: "Speech Analytics App",
    description:
      "Analyzes classroom audio for transcription, keywords, sentiment, speaking metrics, and AI-generated summaries.",
    details: [
      "Upload a classroom recording and transcribe it with Whisper.",
      "Extracts keywords with KeyBERT, scores sentiment with Transformers, and measures speaking rate, pauses, and filler words.",
      "Generates a summary with a Transformers summarization model and presents the results in a Streamlit app.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/Smart-Classroom-Analytics",
    gradient: "from-purple-400 to-neon-blue",
    accentColor: "#A855F7",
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
  {
    id: "chronoportal",
    title: "ChronoPortal",
    category: "Fun Web Project",
    tags: ["HTML", "CSS", "JavaScript"],
    metric: "Time Travel Site",
    description:
      "A fun time-travel website where you enter a year to see historical events and facts from that time.",
    details: [
      "A fun time-travel website where you enter a year and launch a rocket to the results page.",
      "Fetches historical events for the chosen year and a summary of that year in India, then shows them as fact cards.",
      "Built as a simple HTML, CSS, and JavaScript site with a themed landing page and results view.",
    ],
    highlight: false,
    githubUrl: "https://github.com/Radioactive009/ChronoPortal",
    liveUrl: "https://chrono-portal.netlify.app/index.html",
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
