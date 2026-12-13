"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Brain, Database, ChartNoAxesCombined, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    icon: ChartNoAxesCombined,
    title: "DemandIQ",
    category: "Demand forecasting & inventory intelligence",
    description: "An end-to-end retail demand forecasting project. It builds leakage-safe lag and rolling features, compares a seasonal-naive baseline with HistGradientBoostingRegressor, evaluates on a chronological holdout, and exposes forecasts and reorder suggestions through a FastAPI service.",
    technologies: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Pydantic", "pytest"],
    href: "https://github.com/dhanush-1704/DemandIQ",
    featured: true,
  },
  {
    icon: Brain,
    title: "Multi-Modal RAG",
    category: "Retrieval-augmented generation",
    description: "A retrieval system combining semantic and lexical retrieval with FAISS, BM25 and reranking to improve evidence discovery before generation. Built around practical document retrieval and grounded responses.",
    technologies: ["Python", "FAISS", "BM25", "Hugging Face", "PyTorch", "Docker"],
  },
  {
    icon: Database,
    title: "Mushroom Classification",
    category: "Supervised machine learning",
    description: "A classification workflow focused on preparing structured data, comparing candidate models, validating performance and selecting a model based on evidence rather than training score alone.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Feature Engineering", "Model Evaluation"],
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-28">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <div className="label mx-auto"><Sparkles size={15} /> Selected work</div>
          <h2 className="mt-6 text-5xl font-black tracking-tight">Projects built to <span className="gradient-text">solve problems.</span></h2>
          <p className="mt-6 text-lg text-gray-600">A selection of machine learning and AI engineering work. Each project reflects the full workflow — understanding the problem, building the system and evaluating what it actually does.</p>
        </motion.div>

        <div className="mt-16 grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className={`card group rounded-[28px] p-8 sm:p-9 ${project.featured ? "lg:col-span-2 lg:p-10" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Icon size={27} /></div>
                  {project.featured && <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">Featured project</span>}
                </div>
                <p className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-blue-600">{project.category}</p>
                <h3 className="mt-2 text-3xl font-black">{project.title}</h3>
                <p className="mt-5 max-w-4xl leading-8 text-gray-600">{project.description}</p>
                <div className="mt-7 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}</div>
                {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 hover:gap-3">View source on GitHub <FaGithub size={17} /><ArrowUpRight size={17} /></a>}
              </motion.article>
            );
          })}
        </div>
        <div className="mt-12 rounded-[30px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-9 text-center">
          <h3 className="text-2xl font-black">Want to explore more?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">Visit my GitHub profile for source code, experiments and ongoing work.</p>
          <a href="https://github.com/dhanush-1704" target="_blank" rel="noopener noreferrer" className="btn-primary mt-6"><FaGithub size={18} /> Explore GitHub <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}