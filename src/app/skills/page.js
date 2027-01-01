"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import htmlImg from "../../../public/images/Skills/html.png";
import cssImg from "../../../public/images/Skills/css.png";
import jsImg from "../../../public/images/Skills/js.png";
import mongoImg from "../../../public/images/Skills/mongo.png";
import nodeImg from "../../../public/images/Skills/node.png";
import reactImg from "../../../public/images/Skills/react-js.png";
import tailwindImg from "../../../public/images/Skills/tailwindcss.png";
import expressImg from "../../../public/images/Skills/express.png";
import reduxToolkit from "../../../public/images/Skills/reduxToolkit.jpg";
import postman from "../../../public/images/Skills/postman.jpg";

import nextJs from "../../../public/images/Skills/nextJS.png";
import github from "../../../public/images/Skills/github.jpeg";
import npm from "../../../public/images/Skills/npm.webp";
import Experience from "@/Components/Experience";

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend & DB", value: "backend" },
  { label: "Tools & Workflow", value: "tools" },
  

];

const SKILLS = [
  {
    name: "Next.js",
    img: nextJs,
    percentage: 70,
    category: "frontend",
    level: "App Router & SSR",
  },
  {
    name: "React",
    img: reactImg,
    percentage: 70,
    category: "frontend",
    level: "Components & Hooks",
  },
  {
    name: "JavaScript",
    img: jsImg,
    percentage: 70,
    category: "frontend",
    level: "ES6+ & Async",
  },
  {
    name: "Tailwind CSS",
    img: tailwindImg,
    percentage: 60,
    category: "frontend",
    level: "Responsive UI",
  },
  {
    name: "HTML5",
    img: htmlImg,
    percentage: 90,
    category: "frontend",
    level: "Semantic Markup",
  },
  {
    name: "CSS",
    img: cssImg,
    percentage: 80,
    category: "frontend",
    level: "Layouts & Motion",
  },
  {
    name: "Redux Toolkit",
    img: reduxToolkit,
    percentage: 50,
    category: "frontend",
    level: "State Management",
  },
  {
    name: "Node.js",
    img: nodeImg,
    percentage: 66,
    category: "backend",
    level: "Runtime & APIs",
  },
  {
    name: "Express",
    img: expressImg,
    percentage: 66,
    category: "backend",
    level: "REST Endpoints",
  },
   {
    name: "Postman",
    img: postman,
    percentage: 60,
    category: "tools",
    level: "API Testing",
  },
  {
    name: "MongoDB",
    img: mongoImg,
    percentage: 55,
    category: "backend",
    level: "NoSQL Modeling",
  },
  {
    name: "GitHub",
    img: github,
    percentage: 70,
    category: "tools",
    level: "Git & PR Workflows",
  },
  {
    name: "npm",
    img: npm,
    percentage: 60,
    category: "tools",
    level: "Packages & Scripts",
  },
];

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: "easeOut" }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-lg dark:border-zinc-800/80 dark:bg-[#090d16]/80 dark:hover:border-cyan-500/40"
    >
      <div className="flex items-center gap-4">
        {/* Clean Icon Container */}
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900">
          <Image
            src={skill.img}
            alt={skill.name}
            fill
            sizes="48px"
            className="object-contain p-1.5 transition duration-300 group-hover:scale-110"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
              {skill.name}
            </h3>
            <span className="font-mono text-xs font-medium text-cyan-600 dark:text-cyan-400">
              {skill.percentage}%
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
            {skill.level}
          </p>
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.percentage}%` }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500"
        />
      </div>
    </motion.div>
  );
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = useMemo(() => {
    if (activeTab === "all") return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeTab);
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
           
            <span>Full-Stack Toolkit &bull; QA-First Mindset</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Skills &amp; Stack
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Technologies I use to design, build, and test reliable web
            applications—from responsive UIs to backend APIs.
          </p>
        </div>

        {/* Category Filter Pills */}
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

        {/* Skills Grid */}
        <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </section>

        {/* Honest Note */}
        <p className="mt-6 text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
          *Percentages are self-assessments—if something&apos;s unfamiliar,
          reading the docs and testing thoroughly always wins.
        </p>

        {/* Divider */}
        <div className="my-20 h-px w-full bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-zinc-800" />

        {/* Experience Section */}
        {/* <section>
          <Experience />
        </section> */}
      </div>
    </main>
  );
}