"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, Database, FileSearch, Layers3, Sparkles } from "lucide-react";

const live = "https://jobgenie-ai-dhanush1704.vercel.app";
const github = "https://github.com/dhanush-1704/jobgenie-ai";

const stack = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "SQLAlchemy", "SQLite / PostgreSQL", "Gemini API", "Vercel", "Render"];

export default function JobGenieCaseStudy() {
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom max-w-6xl">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:gap-3"><ArrowLeft size={16} /> Back to projects</Link>
        <div className="mt-10 max-w-4xl">
          <div className="label w-fit"><Sparkles size={14} /> Project case study</div>
          <h1 className="mt-6 text-5xl font-black md:text-6xl">JobGenie AI</h1>
          <p className="mt-4 text-xl font-semibold text-blue-600">A career copilot that brings the job search into one workspace.</p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">I started JobGenie AI with a simple thought: applying for jobs is more than writing a resume. You have to understand job descriptions, figure out where your skills fit, tailor your application and keep track of every opportunity. I wanted to bring those steps together in one practical tool.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary">Open live application <ArrowUpRight size={18} /></a>
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary">View source on GitHub <ArrowUpRight size={18} /></a>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400"/><span className="h-2.5 w-2.5 rounded-full bg-green-400"/><span className="ml-2 text-xs text-gray-400">JobGenie AI · Product interface preview</span></div>
          <img src="/jobgenie-dashboard.svg" alt="JobGenie AI dashboard interface preview" className="h-auto w-full" />
        </div>

        <section className="grid gap-8 py-16 md:grid-cols-2">
          <article className="card rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><FileSearch /></div>
            <h2 className="mt-6 text-2xl font-bold">What I wanted to achieve</h2>
            <p className="mt-4 leading-8 text-gray-600">I did not want to stop at a tool that rewrites resumes. My goal was to make a career workspace that can help someone move from a resume to a more focused job application.</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
              {["Keep resumes and job opportunities organised.", "Understand how well a resume fits a job description.", "Highlight relevant skills and potential gaps.", "Make it easier to manage applications from one dashboard.", "Use AI where it adds value, while keeping matching logic explainable."].map(x => <li key={x} className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600"/>{x}</li>)}
            </ul>
          </article>
          <article className="card rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Layers3 /></div>
            <h2 className="mt-6 text-2xl font-bold">What I built</h2>
            <p className="mt-4 leading-8 text-gray-600">The application brings together a responsive career dashboard and a modular API backend.</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
              {["Email and password registration and login.", "Resume upload, library and analysis workflow.", "Job tracking and a central view of opportunities.", "Resume-to-job matching with fit insights.", "API health endpoint and interactive FastAPI documentation."].map(x => <li key={x} className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600"/>{x}</li>)}
            </ul>
          </article>
        </section>

        <section className="py-4">
          <div className="flex items-center gap-3"><Code2 className="text-blue-600"/><h2 className="text-3xl font-black">How I built it</h2></div>
          <p className="mt-4 max-w-3xl leading-8 text-gray-600">I split the product into a Next.js frontend and a FastAPI backend. The frontend handles the workspace and user interactions; the backend exposes API routes, validates requests, manages data through SQLAlchemy and connects the resume and matching workflows.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="card rounded-2xl p-6"><h3 className="font-bold">01 · Frontend</h3><p className="mt-3 text-sm leading-7 text-gray-600">Built the responsive interface with Next.js 16, React 19, TypeScript and Tailwind CSS, including authentication state and API integration.</p></div>
            <div className="card rounded-2xl p-6"><h3 className="font-bold">02 · Backend</h3><p className="mt-3 text-sm leading-7 text-gray-600">Created a FastAPI service with modular routes, SQLAlchemy data access, authentication, resume handling and job-matching logic.</p></div>
            <div className="card rounded-2xl p-6"><h3 className="font-bold">03 · AI & deployment</h3><p className="mt-3 text-sm leading-7 text-gray-600">Integrated a hosted Gemini parsing path with a local Ollama fallback in development, then deployed the web app on Vercel and API on Render.</p></div>
          </div>
        </section>

        <section className="py-12">
          <div className="flex items-center gap-3"><Database className="text-blue-600"/><h2 className="text-3xl font-black">Technology I used</h2></div>
          <div className="mt-6 flex flex-wrap gap-3">{stack.map(x => <span className="tag" key={x}>{x}</span>)}</div>
        </section>

        <div className="mt-8 rounded-[28px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-8 md:p-10">
          <h2 className="text-2xl font-black">What I learned</h2>
          <p className="mt-4 max-w-3xl leading-8 text-gray-600">This project pushed me to think beyond an AI feature and design a complete product: frontend state, API boundaries, authentication, database migrations, file handling, AI provider integration and deployment all have to work together. It is a working deployed project, and I am continuing to improve its production setup and end-to-end reliability.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary">Try JobGenie AI <ArrowUpRight size={18}/></a><a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary">GitHub repository <ArrowUpRight size={18}/></a></div>
        </div>
      </div>
    </main>
  );
}
