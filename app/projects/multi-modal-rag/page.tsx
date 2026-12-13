"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, Database, FileSearch, Layers3, Microscope, Sparkles } from "lucide-react";

const live = "https://atlas-rag-studio.onrender.com";
const github = "https://github.com/dhanush-1704/Multi-Modal-RAG";
const stack = ["Python", "Streamlit", "SentenceTransformers", "FAISS", "BM25", "Reciprocal Rank Fusion", "Scikit-learn", "PyTorch", "Pandas", "Render"];

export default function RagCaseStudy() {
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom max-w-6xl">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:gap-3"><ArrowLeft size={16}/> Back to projects</Link>
        <div className="mt-10 max-w-4xl">
          <div className="label w-fit"><Sparkles size={14}/> Project case study</div>
          <h1 className="mt-6 text-5xl font-black md:text-6xl">Multi-Modal RAG · Atlas RAG Studio</h1>
          <p className="mt-4 text-xl font-semibold text-blue-600">A document intelligence application built around hybrid retrieval and measurable search quality.</p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">I wanted to build a usable RAG application that could work with large documents instead of treating every file as one giant text block. The core idea was to split documents into manageable overlapping chunks, combine semantic search with keyword search, and show exactly which source passages support a result. I also wanted it to feel like a data science project, so retrieval settings, ranking diagnostics and evaluation are part of the application rather than hidden behind the scenes.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary">Open live application <ArrowUpRight size={18}/></a><a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary">View GitHub repo <ArrowUpRight size={18}/></a></div>
        </div>
        <div className="mt-12 overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400"/><span className="h-2.5 w-2.5 rounded-full bg-green-400"/><span className="ml-2 text-xs text-gray-400">Atlas RAG Studio · Interface concept preview</span></div>
          <img src="/atlas-rag-dashboard.svg" alt="Atlas RAG Studio hybrid retrieval dashboard preview" className="h-auto w-full"/>
        </div>

        <section className="grid gap-8 py-16 md:grid-cols-2">
          <article className="card rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><FileSearch/></div>
            <h2 className="mt-6 text-2xl font-bold">What I wanted to achieve</h2>
            <p className="mt-4 leading-8 text-gray-600">I wanted a no-login tool that lets someone upload a collection of documents, ask questions across them and inspect why a passage was retrieved. It needed to handle long inputs by chunking them, and it needed to balance semantic meaning with exact keyword matches.</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">{["Support common research and office file formats.", "Chunk large documents with adjustable overlap.", "Use FAISS for dense vector retrieval and BM25 for lexical search.", "Combine ranked results and preserve source / page provenance.", "Expose retrieval evaluation instead of claiming unmeasured accuracy."].map(x=><li key={x} className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600"/>{x}</li>)}</ul>
          </article>
          <article className="card rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Layers3/></div>
            <h2 className="mt-6 text-2xl font-bold">What I built</h2>
            <p className="mt-4 leading-8 text-gray-600">Atlas RAG Studio is an interactive workspace with four parts: document ingestion, question answering, retrieval experiments and evaluation.</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">{["PDF, DOCX, PPTX, TXT, Markdown, CSV, XLSX and JSON ingestion.", "Configurable chunk size and overlap with chunk inspection.", "SentenceTransformers embeddings indexed in FAISS.", "BM25 sparse retrieval combined using weighted Reciprocal Rank Fusion.", "Evidence passages with source and location metadata.", "Optional Gemini, OpenAI-compatible or Ollama answer generation."].map(x=><li key={x} className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600"/>{x}</li>)}</ul>
          </article>
        </section>

        <section className="py-4">
          <div className="flex items-center gap-3"><Code2 className="text-blue-600"/><h2 className="text-3xl font-black">How I built it</h2></div>
          <p className="mt-4 max-w-4xl leading-8 text-gray-600">I built the workflow as an inspectable retrieval pipeline. Each file is parsed with a format-specific extractor; text is cleaned and split into word-budget chunks with overlap; SentenceTransformers creates normalized vectors; FAISS performs dense similarity search; BM25 ranks exact-term matches; and a weighted Reciprocal Rank Fusion step merges the candidate rankings. Every retrieved chunk keeps its file and page / slide / row metadata so the answer can show its evidence.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="card rounded-2xl p-6"><h3 className="font-bold">01 · Ingestion & chunking</h3><p className="mt-3 text-sm leading-7 text-gray-600">Built parsers for common document formats and a configurable overlapping chunker so long documents can be indexed in smaller, traceable units.</p></div>
            <div className="card rounded-2xl p-6"><h3 className="font-bold">02 · Hybrid retrieval</h3><p className="mt-3 text-sm leading-7 text-gray-600">Used normalized embedding vectors with FAISS plus BM25Okapi for lexical retrieval. Weighted RRF combines ranked lists without assuming cosine and BM25 scores share a scale.</p></div>
            <div className="card rounded-2xl p-6"><h3 className="font-bold">03 · Data science evaluation</h3><p className="mt-3 text-sm leading-7 text-gray-600">Added retrieval experiments and a judged-query NDCG@k workflow. The app exposes latency, ranks and scores so the system can be tuned on a real benchmark.</p></div>
          </div>
        </section>

        <section className="grid gap-8 py-12 md:grid-cols-2">
          <article className="card rounded-3xl p-8"><div className="flex items-center gap-3"><Microscope className="text-blue-600"/><h2 className="text-2xl font-bold">Evaluation mindset</h2></div><p className="mt-4 leading-8 text-gray-600">I deliberately avoided inventing a retrieval accuracy number. The evaluation tab lets a user assign relevance grades and calculate NDCG@k for a query. A proper model comparison still needs a diverse benchmark with relevance labels, then Recall@k, MRR / NDCG, latency and indexing-cost reporting.</p></article>
          <article className="card rounded-3xl p-8"><div className="flex items-center gap-3"><Database className="text-blue-600"/><h2 className="text-2xl font-bold">Current scope & next steps</h2></div><p className="mt-4 leading-8 text-gray-600">The deployed baseline currently extracts text and tables from supported office / research files. Image embeddings, OCR for scanned PDFs and visual similarity retrieval are planned extensions, not features I am claiming as complete. The demo uses session-scoped uploads, so it is designed for public or synthetic sample data rather than private document storage.</p></article>
        </section>

        <section className="py-6"><h2 className="text-3xl font-black">Technology I used</h2><div className="mt-6 flex flex-wrap gap-3">{stack.map(x=><span className="tag" key={x}>{x}</span>)}</div></section>
        <div className="mt-8 rounded-[28px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-8 md:p-10">
          <h2 className="text-2xl font-black">What I learned</h2>
          <p className="mt-4 max-w-4xl leading-8 text-gray-600">This project made me think about RAG as more than plugging an LLM into a vector database. Document parsing, chunk boundaries, lexical recall, semantic similarity, rank fusion, provenance and evaluation all affect whether the retrieved context is useful. I built the first working application around those pieces and made the pipeline visible so it can be tested and improved with actual datasets.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary">Try Atlas RAG Studio <ArrowUpRight size={18}/></a><a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary">GitHub repository <ArrowUpRight size={18}/></a></div>
        </div>
      </div>
    </main>
  );
}
