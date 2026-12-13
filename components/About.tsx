"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Rocket, Brain, Briefcase, Workflow } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <div className="label mx-auto"><Sparkles size={15} /> About me</div>
          <h2 className="mt-6 text-5xl font-black tracking-tight">Curious by nature. <span className="gradient-text">Builder by practice.</span></h2>
          <p className="mt-7 text-lg leading-8 text-gray-600">I’m a Data Science and Engineering student at IIT Madras interested in applied machine learning and AI engineering. I like working across the stack: understanding data, experimenting with models, designing backend services and connecting everything into useful applications.</p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card rounded-[30px] p-8">
            <div className="flex items-center gap-4"><div className="rounded-2xl bg-blue-50 p-4 text-blue-600"><Briefcase size={27} /></div><div><h3 className="text-2xl font-black">Experience</h3><p className="text-gray-500">Applied AI development</p></div></div>
            <div className="mt-8 border-l-2 border-blue-100 pl-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">AI Intern · Hogist</p>
              <h4 className="mt-2 text-xl font-bold">AI models, voice experiences & automation</h4>
              <p className="mt-3 leading-7 text-gray-600">Working on introducing automations and developing and fine-tuning an AI model for a voice chatbot. The work brings together applied AI, model iteration and practical workflow improvements.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="card rounded-[30px] p-8">
            <div className="flex items-center gap-4"><div className="rounded-2xl bg-blue-50 p-4 text-blue-600"><GraduationCap size={27} /></div><div><h3 className="text-2xl font-black">Education</h3><p className="text-gray-500">Academic background</p></div></div>
            <div className="mt-8"><h4 className="text-xl font-bold">IIT Madras</h4><p className="mt-2 text-gray-600">Data Science & Engineering</p><p className="mt-4 leading-7 text-gray-600">Building a foundation in data science, machine learning, programming and analytical problem-solving.</p></div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="card mt-8 rounded-[30px] p-8 sm:p-10">
          <div className="flex items-center gap-4"><div className="rounded-2xl bg-violet-50 p-4 text-violet-600"><Brain size={27} /></div><div><h3 className="text-2xl font-black">What I enjoy working on</h3><p className="text-gray-500">Areas I’m actively building in</p></div></div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="flex gap-3"><Rocket className="mt-1 shrink-0 text-blue-600" /><div><h4 className="font-bold">Applied AI & LLMs</h4><p className="mt-1 text-sm">RAG pipelines, model integration and AI-powered applications.</p></div></div>
            <div className="flex gap-3"><Workflow className="mt-1 shrink-0 text-blue-600" /><div><h4 className="font-bold">Automation & agents</h4><p className="mt-1 text-sm">Tools and workflows that connect reasoning with useful actions.</p></div></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}