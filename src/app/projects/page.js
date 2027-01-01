"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GithubIcon } from "@/Components/Icons";

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Featured", value: "featured" },
  { label: "Next.js", value: "next" },
  { label: "MERN / App", value: "mern" },
  { label: "React", value: "react" },
  { label: "HTML / CSS / JS", value: "web" },
];

const PROJECTS = [
  {
    id: "tolpath",
    title: "Tolpath — Home Tuition",
    summary:
      "Home tuition platform connecting students and parents with verified tutors, built with a QA-first booking and search flow.",
    img: "/images/projects/tolpath.png",
    alt: "Tolpath Home Tuition platform",
    link: "https://www.tolpath.com/",
    githubLink: "https://github.com/Bishal-Saud/Dealdoko-",
    categories: ["featured", "next", "mern"],
    stack: ["Next.js", "Full-Stack", "QA-Tested"],
    featured: true,
  },
  {
    id: "lms",
    title: "Learning Management System",
    summary:
      "Course and student workflow app built with full-stack patterns and structured UI states.",
    img: "/images/projects/lms.png",
    alt: "LMS",
    link: "https://learning-mangement.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud?tab=repositories",
    categories: ["mern"],
    stack: ["MERN", "REST API"],
  },
  {
    id: "hamropasal",
    title: "Haamropasal",
    summary:
      "Commerce-inspired storefront experience with product browsing and responsive layouts.",
    img: "/images/projects/hamropasal.png",
    alt: "Haamropasal",
    link: "https://haamropasal.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud/portfolio2.0",
    categories: ["react"],
    stack: ["React", "UI"],
  },
  {
    id: "movies-homepage",
    title: "Movies Homepage",
    summary:
      "Streaming discovery landing page focused on card grids, visual hierarchy, and fast load.",
    img: "/images/projects/moviesHomepage.png",
    alt: "MoviesHomePage Task",
    link: "https://movieshomepage.netlify.app/",
    githubLink:
      "https://github.com/Bishal-Saud/Movie_Streaming_Platform_Homepage",
    categories: ["react"],
    stack: ["React", "CSS"],
  },
  {
    id: "search-movie",
    title: "Movie Search App",
    summary:
      "Interactive search interface for filtering titles with clean empty and loading states.",
    img: "/images/projects/searchMovie.png",
    alt: "searchMovie",
    link: "https://moviesearchassignment.netlify.app/",
    githubLink:
      "https://github.com/Bishal-Saud/MileStone-2Exam.Solution/tree/main/Project%202%20Build%20Simple%20Movie%20Search%20Web%20App%20Using%20HTML%2C%20CSS%20%26%20JavaScript%20Only",
    categories: ["react", "web"],
    stack: ["JavaScript", "API"],
  },
  {
    id: "pokedex",
    title: "Pokédex",
    summary:
      "Pokémon lookup app displaying stats, types, and responsive cards.",
    img: "/images/projects/pokedex.png",
    alt: "pokedex",
    link: "https://pokemonpic.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud/pokedex",
    categories: ["react", "web"],
    stack: ["React", "PokéAPI"],
  },
  {
    id: "todo",
    title: "Todo Workspace",
    summary:
      "Task tracking utility built for everyday productivity and state validation.",
    img: "/images/projects/todo.png",
    alt: "todo",
    link: "https://todoworkapp.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud/MileStone-2Exam.Solution",
    categories: ["react", "web"],
    stack: ["JavaScript", "Storage"],
  },
  {
    id: "premium-hub",
    title: "PremiumHub",
    summary:
      "E-commerce layout crafted with semantic HTML, CSS, and vanilla JavaScript.",
    img: "/images/projects/premiumHub.png",
    alt: "premiumHub",
    link: "https://premiumhub.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud/ECommerce_OnLy_HTLM_CSS_JS",
    categories: ["web"],
    stack: ["HTML", "CSS", "JS"],
  },
  {
    id: "netflix-clone",
    title: "Streaming UI Concept",
    summary:
      "Editorial streaming front-end layout emphasizing dark contrast and row carousels.",
    img: "/images/projects/netflix.png",
    alt: "netflix",
    link: "https://netfliss.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud",
    categories: ["web"],
    stack: ["HTML", "CSS"],
  },
  {
    id: "blog",
    title: "Technical Blog",
    summary:
      "Article layout focused on readability, typography, and structured sections.",
    img: "/images/projects/blog.png",
    alt: "Blog",
    link: "https://pwskillsblog.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud/PwSkills.blogs.github.io",
    categories: ["web"],
    stack: ["HTML", "CSS"],
  },
  {
    id: "image-show",
    title: "ImageShow Gallery",
    summary:
      "Lightweight media gallery experimenting with framing and transitions.",
    img: "/images/projects/imageShow.png",
    alt: "imageShow",
    link: "https://imageshow.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud",
    categories: ["web"],
    stack: ["HTML", "JS"],
  },
  {
    id: "first-portfolio",
    title: "Portfolio v1",
    summary:
      "Earlier iteration of my personal site—kept as a milestone archive.",
    img: "/images/projects/firstportfolio.png",
    alt: "first Portfolio",
    link: "https://bishalsaud.netlify.app/",
    githubLink: "https://github.com/Bishal-Saud?tab=repositories",
    categories: ["web"],
    stack: ["HTML", "CSS", "JS"],
  },
];

function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-lg dark:border-zinc-800/80 dark:bg-[#090d16]/80 dark:hover:border-cyan-500/40"
    >
      {/* Preview Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900">
        <Image
          src={project.img}
          alt={project.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-[#090d16]/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300 backdrop-blur-md">
          
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.summary}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between border-t border-zinc-200/80 pt-3.5 dark:border-zinc-800/80">
          <Link
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            <span>Live Site</span>
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <span className="flex h-3.5 w-3.5 items-center justify-center overflow-hidden [&>svg]:h-full [&>svg]:w-full">
              <GithubIcon />
            </span>
            <span>Code</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeTab === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeTab));
  }, [activeTab]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-zinc-900 transition-colors dark:bg-[#030712] dark:text-zinc-100">
      {/* Ambient Grid & Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-20">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            
            <span>Shipped Builds &bull; QA-Verified</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Projects
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Full-stack platforms, React interfaces, and foundational web builds
            by Bishal Saud—including{" "}
            <a
              href="https://www.tolpath.com/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-cyan-600 underline-offset-4 hover:underline dark:text-cyan-400"
            >
              Tolpath (Home Tuition)
            </a>
            .
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeTab === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setActiveTab(cat.value)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                    : "border-zinc-200 bg-white/70 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      </div>
    </main>
  );
}