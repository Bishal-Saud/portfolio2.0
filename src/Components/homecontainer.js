"use client";

import React from "react";

export default function HomeContainer({ className = "" }) {
  return (
    <div
      className={`relative mx-auto w-full overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#090d16]/90 p-5 shadow-2xl backdrop-blur-xl ${className}`}
    >
      {/* Subtle Top Glow */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Window Chrome */}
      <div className="relative z-10 mb-5 flex items-center justify-between border-b border-zinc-800/80 pb-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          bishal.config.js
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          All Checks Pass
        </span>
      </div>

      {/* Code Preview Block */}
      <div className="relative z-10 space-y-1.5 font-mono text-xs leading-relaxed sm:text-[13px]">
        <p>
          <span className="text-purple-400">const</span>{" "}
          <span className="text-cyan-300">developer</span>{" "}
          <span className="text-zinc-500">=</span>{" "}
          <span className="text-zinc-400">{"{"}</span>
        </p>
        <p className="pl-4">
          <span className="text-zinc-400">name:</span>{" "}
          <span className="text-emerald-300">&quot;Bishal Saud&quot;</span>
          <span className="text-zinc-500">,</span>
        </p>
        <p className="pl-4">
          <span className="text-zinc-400">role:</span>{" "}
          <span className="text-emerald-300">
            &quot;Full-Stack Developer&quot;
          </span>
          <span className="text-zinc-500">,</span>
        </p>
        <p className="pl-4">
          <span className="text-zinc-400">stack:</span>{" "}
          <span className="text-zinc-500">[</span>
          <span className="text-sky-300">&quot;Next.js&quot;</span>
          <span className="text-zinc-500">,</span>{" "}
          <span className="text-sky-300">&quot;React&quot;</span>
          <span className="text-zinc-500">,</span>{" "}
          <span className="text-sky-300">&quot;Node&quot;</span>
          <span className="text-zinc-500">,</span>{" "}
          <span className="text-sky-300">&quot;MongoDB&quot;</span>
          <span className="text-zinc-500">],</span>
        </p>
        <p className="pl-4">
          <span className="text-zinc-400">mindset:</span>{" "}
          <span className="text-amber-300">&quot;QA-First&quot;</span>
          <span className="text-zinc-500">,</span>
        </p>
        <p className="pl-4">
          <span className="text-zinc-400">shipping:</span>{" "}
          <span className="text-cyan-400">true</span>
        </p>
        <p>
          <span className="text-zinc-400">{"}"}</span>
          <span className="text-zinc-500">;</span>
        </p>
      </div>

      {/* Bottom Metric / QA Status Grid */}
      <div className="relative z-10 mt-6 grid grid-cols-3 gap-2.5 border-t border-zinc-800/80 pt-4">
        <div className="rounded-xl border border-zinc-800/70 bg-zinc-900/50 p-3 text-center transition hover:border-cyan-500/30">
          <p className="text-sm font-semibold text-white">Clean</p>
          <p className="mt-0.5 text-[10px] text-zinc-500">Architecture</p>
        </div>
        <div className="rounded-xl border border-zinc-800/70 bg-zinc-900/50 p-3 text-center transition hover:border-emerald-500/30">
          <p className="text-sm font-semibold text-emerald-400">QA</p>
          <p className="mt-0.5 text-[10px] text-zinc-500">Edge-Case Tested</p>
        </div>
        <div className="rounded-xl border border-zinc-800/70 bg-zinc-900/50 p-3 text-center transition hover:border-sky-500/30">
          <p className="text-sm font-semibold text-sky-400">Fast</p>
          <p className="mt-0.5 text-[10px] text-zinc-500">Core Web Vitals</p>
        </div>
      </div>
    </div>
  );
}