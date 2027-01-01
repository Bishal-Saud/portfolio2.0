"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden border-t border-zinc-200 bg-white text-zinc-600 transition-colors dark:border-zinc-800/80 dark:bg-[#030712] dark:text-zinc-400">
      {/* Subtle Ambient Top Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent dark:via-cyan-500/50" />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row">
        {/* Left: Animated Avatar + Name */}
        <div className="flex items-center gap-3.5">
          <div className="group relative flex h-10 w-10 items-center justify-center">
            {/* Animated Glow Ring */}
            <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-cyan-500/30 via-emerald-500/30 to-sky-500/30 opacity-60 blur-sm transition duration-500 group-hover:opacity-100 group-hover:blur-md dark:from-cyan-500/40 dark:via-emerald-500/40 dark:to-sky-500/40" />

            {/* Rotating/Scaling Avatar */}
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-zinc-300 bg-zinc-100 text-sm font-semibold text-zinc-900 transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-[360deg] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
              <p>B</p>
            </div>
          </div>

          <div className="text-left">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Bishal Saud
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-500">
              Full-Stack Developer &bull; QA-First Mindset
            </p>
          </div>
        </div>

        {/* Right: Quick Links + Copyright */}
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <div className="flex items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <Link
              href="/projects"
              className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              Projects
            </Link>
            <Link
              href="/skills"
              className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              Skills
            </Link>
            <Link
              href="/contact"
              className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              Contact
            </Link>
          </div>

          <p className="text-xs text-zinc-500">
            &copy; {year} All rights reserved by{" "}
            <span className="text-zinc-800 dark:text-zinc-300">
              Bishal Saud
            </span>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}