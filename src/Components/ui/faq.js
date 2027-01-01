"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQ_ITEMS = [
  {
    id: 1,
    question:
      "How does my blend of full-stack development and QA thinking benefit your team?",
    answer:
      "I don't just ship features—I think through edge cases, responsive breakpoints, error states, and real user flows while building. That cuts down on back-and-forth bugs and helps teams ship cleaner releases faster.",
  },
  {
    id: 2,
    question:
      "What sets me apart from other Next.js and MERN developers?",
    answer:
      "Alongside hands-on work with Next.js, React, Node.js, and MongoDB, I care deeply about maintainability, clean UI motion, and catching regressions early—whether it's a state-sync bug, form validation gap, or mobile layout issue.",
  },
  {
    id: 3,
    question:
      "What kinds of projects or challenges am I ready to tackle?",
    answer:
      "End-to-end web apps (like booking platforms, dashboards, and portfolios), UI/UX modernization into responsive dark/light designs, performance optimizations, and QA audits before production launches.",
  },
  {
    id: 4,
    question: "How do I approach learning new tools or unfamiliar codebases?",
    answer:
      "Reading official docs, isolating issues methodically, and testing assumptions directly in code. I adapt quickly to existing team conventions and focus on solving the root cause rather than patching symptoms.",
  },
  {
    id: 5,
    question: "Am I available for freelance, contract, or full-time roles?",
    answer:
      "Yes—I'm open to full-stack and QA-focused roles as well as focused Next.js/MERN builds. Feel free to reach out through the Contact page with a quick summary of your timeline and goals.",
  },
];

function ChevronIcon({ isOpen }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
        isOpen ? "rotate-180 text-cyan-600 dark:text-cyan-400" : "text-zinc-500"
      }`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

export default function Faq() {
  const [openId, setOpenId] = useState(1);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id} className="py-1 first:pt-0 last:pb-0">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-4 py-4 text-left transition"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 font-mono text-[11px] font-medium transition-colors ${
                    isOpen
                      ? "text-cyan-600 dark:text-cyan-400"
                      : "text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300"
                  }`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`text-sm font-medium leading-snug transition-colors sm:text-base ${
                    isOpen
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white"
                  }`}
                >
                  {item.question}
                </span>
              </div>

              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  isOpen
                    ? "border-cyan-500/40 bg-cyan-500/10"
                    : "border-zinc-200 bg-zinc-50 group-hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:group-hover:border-zinc-700"
                }`}
              >
                <ChevronIcon isOpen={isOpen} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pl-7 pr-8 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}