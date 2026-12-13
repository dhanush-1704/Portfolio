"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  Database,
  Bot,
  Sparkles,
  BriefcaseBusiness,
  FileText,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const featuredProject = {
  title: "JobGenie AI",
  subtitle: "An AI-powered career copilot",
  description:
    "I wanted to build something more useful than another resume builder: a career workspace that helps people understand their strengths, find better-matched roles, tailor their applications and keep the entire job search organised in one place.",
  live: "https://jobgenie-ai-dhanush1704.vercel.app",
  github: "https://github.com/dhanush-1704/jobgenie-ai",
  caseStudy: "/projects/jobgenie-ai",
  technologies: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "FastAPI",
    "Python",
    "SQLAlchemy",
    "Gemini API",
    "PostgreSQL",
    "JWT Auth",
    "Vercel",
    "Render",
  ],
};

const projects = [
  {
    icon: Brain,
    title: "Predictive Modeling",
    description:
      "Machine learning workflows covering data preparation, feature engineering, model comparison, validation and performance optimisation.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "PyTorch", "EfficientNet", "Model Evaluation", "Kaggle"],
  },
  {
    icon: Bot,
    title: "AI Recruitment Agent",
    description:
      "An agent-based recruitment workflow for resume analysis, job requirement extraction, ATS evaluation and tailored application assistance.",
    technologies: ["Python", "FastAPI", "Ollama", "Hermes", "LLM Tool Calling", "Browser Automation"],
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-28">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="label mx-auto"><Sparkles size={15} /> Featured Projects</div>
          <h2 className="mt-6 text-5xl font-black tracking-tight">
            Engineering Intelligent <span className="gradient-text">AI Applications</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            A few things I have been building across AI, machine learning and full-stack engineering.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card mt-16 overflow-hidden rounded-[36px]"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <div className="label w-fit">★ Featured · Full-stack AI product</div>
              <h3 className="mt-7 text-4xl font-black">{featuredProject.title}</h3>
              <p className="mt-3 font-semibold text-blue-600">{featuredProject.subtitle}</p>
              <p className="mt-7 leading-8 text-gray-600">{featuredProject.description}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-100 bg-white/80 p-4">
                  <div className="flex items-center gap-2 font-bold text-gray-900"><FileText size={18} className="text-blue-600" /> Resume workspace</div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Upload, organise and analyse resumes in one place.</p>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white/80 p-4">
                  <div className="flex items-center gap-2 font-bold text-gray-900"><BriefcaseBusiness size={18} className="text-blue-600" /> Job matching</div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">Compare a resume with a role and surface relevant skills.</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {featuredProject.technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={featuredProject.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open live app <ArrowUpRight size={18} />
                </a>
                <a href={featuredProject.caseStudy} className="btn-secondary">
                  How I built it <ArrowUpRight size={18} />
                </a>
                <a href={featuredProject.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <FaGithub size={18} /> Source
                </a>
              </div>
            </div>

            <div className="flex items-center bg-gradient-to-br from-sky-50 via-white to-blue-50 p-5 md:p-8">
              <div className="overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-xl">
                <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-2 text-xs font-medium text-gray-400">JobGenie AI · Career workspace</span>
                </div>
                <img
                  src="/jobgenie-dashboard.svg"
                  alt="Illustrated JobGenie AI dashboard showing career overview, resume insights, job matches and application tracking"
                  className="block h-auto w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 px-4 py-3 text-xs text-gray-500">
                  <span>Product interface preview</span>
                  <a href={featuredProject.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-600">
                    Explore the app <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card mt-12 overflow-hidden rounded-[32px]">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-10">
              <div className="label w-fit">Featured · Retrieval & data science</div>
              <h3 className="mt-6 text-3xl font-black">Multi-Modal RAG — Atlas RAG Studio</h3>
              <p className="mt-4 leading-8 text-gray-600">I built a no-login document intelligence app that chunks large files, combines semantic FAISS search with BM25 keyword retrieval, and lets you inspect the evidence and evaluate ranking quality.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["Python", "PyTorch", "SentenceTransformers", "FAISS", "BM25", "RRF", "Streamlit", "Pandas", "NumPy", "Scikit-learn", "pypdf", "python-docx", "python-pptx", "openpyxl"].map(t => <span key={t} className="tag">{t}</span>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://atlas-rag-studio.onrender.com" target="_blank" rel="noopener noreferrer" className="btn-primary">Open live app <ArrowUpRight size={18}/></a>
                <a href="/projects/multi-modal-rag" className="btn-secondary">How I built it <ArrowUpRight size={18}/></a>
                <a href="https://github.com/dhanush-1704/Multi-Modal-RAG" target="_blank" rel="noopener noreferrer" className="btn-secondary"><FaGithub size={18}/> Source</a>
              </div>
            </div>
            <div className="flex items-center bg-gradient-to-br from-sky-50 via-white to-blue-50 p-5 md:p-8">
              <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl">
                <div className="border-b border-gray-100 px-4 py-3 text-xs font-medium text-gray-400">Atlas RAG Studio · Hybrid retrieval workspace</div>
                <img src="/atlas-rag-dashboard.svg" alt="Atlas RAG Studio dashboard preview showing BM25 and FAISS hybrid retrieval diagnostics" className="h-auto w-full"/>
                <div className="border-t border-gray-100 px-4 py-3 text-xs text-gray-500">Illustrative interface preview</div>
              </div>
            </div>
          </div>
        </motion.article>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div key={project.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -8, scale: 1.02 }} className="card group rounded-[28px] p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"><Icon size={28} /></div>
                <h3 className="mt-6 text-2xl font-bold">{project.title}</h3>
                <p className="mt-5 leading-7 text-gray-600">{project.description}</p>
                <div className="mt-8 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-[32px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-10 text-center"
        >
          <h3 className="text-3xl font-black text-gray-900">More projects, more experiments</h3>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            I enjoy taking ideas from a rough problem statement to a working application, learning the engineering details along the way.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a href="/projects" className="btn-primary">View all projects <ArrowUpRight size={18} /></a>
            <a href="https://github.com/dhanush-1704" target="_blank" rel="noopener noreferrer" className="btn-secondary"><FaGithub size={18} /> GitHub</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
