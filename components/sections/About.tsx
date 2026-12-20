"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";

const stats = [
  { label: "CGPA", value: "7.19" },
  { label: "Graduating", value: "May 2027" },
  { label: "BTech Year", value: "Final" },
];

const experience = [
  {
    role: "AI & Software Engineer Intern",
    company: "Shnoor International LLC",
    period: "Nov 2026 – Ongoing",
    points: [
      "Built an internal HR policy and document Q&A chatbot (RAG) for company SOPs and Word files in the HRMS portal.",
      "Developed a FastAPI service that extracts text from .docx files, chunks it, stores embeddings in pgvector, and retrieves context with semantic search and role-based filtering.",
      "Added prompt guardrails and source citations, and built a React chat UI with streaming responses inside the document management module.",
    ],
    stack: "Python, FastAPI, LangChain, PostgreSQL (pgvector), LLM APIs, React",
  },
  {
    role: "Tech Generalist Intern",
    company: "EddyBits",
    period: "Jun 2025 – Aug 2025",
    points: [
      "Built and improved responsive web interfaces using HTML, CSS, JavaScript, and Bootstrap.",
      "Led SEO work (backlinks, keyword research) with Ahrefs and SEMrush, raising the site's SEO score from 32 to 98.",
      "Researched payment gateway integrations and Zoho Books to support digital operations.",
    ],
    stack: "HTML, CSS, JavaScript, Bootstrap, Ahrefs, SEMrush",
  },
];

const specializations = [
  {
    title: "Generative AI & RAG",
    desc: "Building RAG pipelines with LangChain, embeddings, vector search, prompt guardrails, and source citations.",
  },
  {
    title: "Agentic AI",
    desc: "Designing multi-agent workflows with supervisor and judge agents, self-correction loops, and FAISS memory.",
  },
  {
    title: "Applied NLP",
    desc: "Working with sentiment analysis, aspect-based analysis, BERT, and model evaluation with BLEU/ROUGE.",
  },
  {
    title: "Backend & Data",
    desc: "Building FastAPI services and REST APIs with JWT, PostgreSQL (pgvector), MySQL, SQLite, and MongoDB.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-void/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="ABOUT ME" title="Thinking in Systems" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* LEFT: Portrait & Quick Stats */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
              <Image
                src="/assets/kislay.jpg"
                alt="Kislay Kumar"
                fill
                className="object-cover object-[45%_15%] transition-all duration-700 scale-105 group-hover:scale-100"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              
              {/* Corner Tag */}
              <div className="absolute top-6 left-6 glass px-3 py-1.5 rounded-full border border-white/10">
                <p className="text-[9px] font-bold text-white tracking-[0.2em] uppercase">CS ENGINEER</p>
              </div>
            </div>

            {/* Stats Bar (Now vertically stacked under image for better organization) */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-2xl glass border border-white/5">
                  <p className="text-xl font-display font-bold text-neon-blue mb-1">{stat.value}</p>
                  <p className="text-[8px] text-white/30 font-bold tracking-widest uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Detailed Bio & Specializations */}
          <div className="lg:col-span-8 space-y-12">
            {/* Bio Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white leading-tight">
                Building <span className="text-neon-blue">Generative AI</span> and <span className="text-neon-purple">Scalable Systems</span>.
              </h3>
              <p className="text-white/50 leading-relaxed text-base">
                I am a final-year B.Tech Computer Science student at BML Munjal University, graduating in May 2027 with a CGPA of 7.19. I build Generative AI applications, RAG pipelines, and multi-agent systems, with a strong focus on scalable solutions to real-world problems.
              </p>
            </motion.div>

            {/* Experience Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase whitespace-nowrap">Experience</span>
                <div className="h-px flex-1 bg-white/5" />
              </div>

              <div className="space-y-4">
                {experience.map((job, idx) => (
                  <motion.div
                    key={job.role}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-sm font-bold text-white tracking-wide">{job.role}</h4>
                        <p className="text-xs text-neon-blue font-semibold mt-1">{job.company}</p>
                      </div>
                      <span className="text-[10px] font-bold text-white/30 tracking-[0.2em] uppercase whitespace-nowrap">
                        {job.period}
                      </span>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {job.points.map((point) => (
                        <li key={point} className="text-xs text-white/40 leading-relaxed flex gap-2">
                          <span className="text-neon-blue mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-white/25 tracking-wide uppercase">{job.stack}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="flex items-center gap-4 pt-2">
              <div className="h-px flex-1 bg-white/5" />
              <span className="text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase whitespace-nowrap">Focus Areas</span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            {/* Specializations Grid (Clean 2x2 Layout) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specializations.map((spec, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 group">
                    <h4 className="text-xs font-bold text-white mb-3 tracking-widest uppercase group-hover:text-neon-blue transition-colors">
                      {spec.title}
                    </h4>
                    <p className="text-xs text-white/40 leading-relaxed">
                      {spec.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
