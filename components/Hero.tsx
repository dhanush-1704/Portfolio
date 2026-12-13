"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles, GraduationCap, Briefcase, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const technologies = ["Python", "Machine Learning", "LLMs", "FastAPI", "PyTorch", "SQL"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-[150px]" />
        <div className="absolute -bottom-20 -left-24 h-[360px] w-[360px] rounded-full bg-violet-200/40 blur-[150px]" />
      </div>
      <div className="container-custom">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="label w-fit"><Sparkles size={15} /> AI & Data Science • Open to opportunities</div>
            <h1 className="mt-8 text-5xl font-black leading-[1.04] tracking-tight lg:text-7xl">
              I build useful
              <br />AI-powered
              <br /><span className="gradient-text">software.</span>
            </h1>
            <p className="mt-6 text-xl font-semibold text-blue-600">Machine Learning · LLM Systems · Backend Engineering</p>
            <p className="mt-7 max-w-xl text-lg">
              I’m Dhanush, a Data Science and Engineering student at IIT Madras. I enjoy turning ideas into working products — from predictive ML pipelines to retrieval systems and AI-powered automation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">Explore my work <ArrowRight size={18} /></a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary"><Download size={18} /> View resume</a>
            </div>
            <div className="mt-8 flex gap-4">
              <a aria-label="GitHub profile" href="https://github.com/dhanush-1704" target="_blank" rel="noopener noreferrer" className="card flex h-12 w-12 items-center justify-center rounded-2xl hover:text-black"><FaGithub size={21} /></a>
              <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/dhanush-1704-" target="_blank" rel="noopener noreferrer" className="card flex h-12 w-12 items-center justify-center rounded-2xl hover:text-[#0A66C2]"><FaLinkedin size={20} /></a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.12 }} className="relative">
            <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-blue-100/70 via-cyan-100/30 to-violet-100/50 blur-3xl" />
            <div className="relative card rounded-[32px] p-8 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div><p className="text-sm font-medium text-gray-500">A little about my work</p><h2 className="mt-2 text-3xl font-black">Dhanush</h2><p className="mt-2 text-gray-600">AI & Data Science</p></div>
                <span className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700">Building & learning</span>
              </div>
              <div className="mt-9 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <div className="rounded-xl bg-blue-100 p-3"><GraduationCap size={22} className="text-blue-600" /></div>
                  <div><p className="text-xs uppercase tracking-wider text-gray-500">Education</p><h4 className="mt-1 font-semibold">IIT Madras</h4><p className="text-sm text-gray-500">Data Science & Engineering</p></div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <div className="rounded-xl bg-violet-100 p-3"><Briefcase size={22} className="text-violet-600" /></div>
                  <div><p className="text-xs uppercase tracking-wider text-gray-500">Experience</p><h4 className="mt-1 font-semibold">AI Intern · Hogist</h4><p className="text-sm text-gray-500">AI models, voice chatbot & automation</p></div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <div className="rounded-xl bg-cyan-100 p-3"><Code2 size={22} className="text-cyan-700" /></div>
                  <div><p className="text-xs uppercase tracking-wider text-gray-500">Focus</p><h4 className="mt-1 font-semibold">End-to-end engineering</h4><p className="text-sm text-gray-500">From data and models to usable applications</p></div>
                </div>
              </div>
              <div className="mt-9"><p className="mb-4 text-sm font-semibold tracking-wide text-gray-500">TOOLS I WORK WITH</p><div className="flex flex-wrap gap-2">{technologies.map((tech) => <span key={tech} className="tag">{tech}</span>)}</div></div>
              <div className="mt-9 rounded-3xl bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.25em] text-gray-400">My approach</p>
                <p className="mt-3 text-lg leading-8 text-white">Build thoughtfully. Evaluate honestly. Turn technical ideas into software that solves real problems.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}