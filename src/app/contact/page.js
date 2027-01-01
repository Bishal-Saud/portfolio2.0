"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GithubIcon, LinkedInIcon, TwitterIcon } from "@/Components/Icons";

const SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/Bishal-Saud",
    icon: <GithubIcon />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bishal-saud-6a47ba235/",
    icon: <LinkedInIcon />,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/Bishal_Saud05",
    icon: <TwitterIcon />,
  },
];

const MODES = [
  {
    id: "fullstack",
    label: "Full-Stack Build",
    badge: "Next.js & MERN",
    sla: "2–6 wk sprints",
    subject: "Full-Stack Web Build Inquiry",
    summary:
      "End-to-end App Router, React, API, and database engineering with responsive dark/light UI.",
    brief: `Hi Bishal,

We're planning a full-stack web build and would love to collaborate.
- Stack: Next.js / React / Node.js
- Target timeline:
- Key goal:

Best,`,
  },
  {
    id: "qa",
    label: "QA & Bug Audit",
    badge: "Edge-Case First",
    sla: "3–5 day audit",
    subject: "QA Review & Regression Audit",
    summary:
      "Breakpoint regressions, state-sync bugs, form/upload edge cases, and release readiness checks.",
    brief: `Hi Bishal,

Looking for a QA-minded pass over our app before release.
- URL / Repo:
- Main risk areas (auth, forms, mobile layout, API):
- Deadline:

Best,`,
  },
  {
    id: "product",
    label: "Platform & Growth",
    badge: "Product UX",
    sla: "Flexible",
    subject: "Product Engineering Collaboration",
    summary:
      "Shipping practical features like booking flows, dashboards, and search—similar to Tolpath.",
    brief: `Hi Bishal,

Saw your work on Tolpath and your portfolio—let's chat about a product initiative.
- Context:
- What we need help with:

Best,`,
  },
];

const CHECKLIST = [
  "Repro steps or Figma/URL if it's a UI/QA fix",
  "Expected launch window & timezone",
  "Whether you need ongoing maintenance",
];

export default function Page() {
  const [selectedModeId, setSelectedModeId] = useState("fullstack");
  const [copiedField, setCopiedField] = useState("");

  const activeMode = useMemo(
    () => MODES.find((m) => m.id === selectedModeId) || MODES[0],
    [selectedModeId]
  );

  const mailtoHref = useMemo(() => {
    const params = new URLSearchParams({
      subject: activeMode.subject,
      body: activeMode.brief,
    });
    return `mailto:bishalsaud15@gmail.com?${params.toString()}`;
  }, [activeMode]);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(""), 1800);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-zinc-900 transition-colors dark:bg-[#030712] dark:text-zinc-100">
      {/* Ambient Grid & Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[460px] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-20">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
           
            <span>Direct Signal &bull; Zero Form Friction</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-400 dark:to-emerald-400">
              reliable.
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Skipped the contact form—pick a collaboration track, copy a ready-to-send
            brief, or jump straight into my email or socials.
          </p>
        </div>

        {/* Split Bento Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Socials */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#090d16]/85">
              <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Direct Channels
              </p>

              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/60">
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-500">Email</p>
                    <a
                      href="mailto:bishalsaud15@gmail.com"
                      className="block truncate text-sm font-medium text-zinc-900 transition hover:text-cyan-600 dark:text-zinc-100 dark:hover:text-cyan-400"
                    >
                      bishalsaud15@gmail.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("email", "bishalsaud15@gmail.com")
                    }
                    className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-cyan-500/50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {copiedField === "email" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/60">
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-500">Phone</p>
                    <a
                      href="tel:+9779865742290"
                      className="block truncate text-sm font-medium text-zinc-900 transition hover:text-cyan-600 dark:text-zinc-100 dark:hover:text-cyan-400"
                    >
                      +9779865742290
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", "+9779865742290")}
                    className="shrink-0 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-cyan-500/50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {copiedField === "phone" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Elsewhere
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {SOCIALS.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:text-white"
                    >
                      <span className="flex h-4 w-4 items-center justify-center overflow-hidden [&>svg]:h-full [&>svg]:w-full">
                        {social.icon}
                      </span>
                      <span>{social.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white/75 p-5 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#090d16]/70">
              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>response_sla</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  &lt; 24h
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Based in Nepal &bull; Comfortable working asynchronously across
                global teams.
              </p>
            </div>
          </div>

          {/* Right: Interactive Brief Generator & QA Protocol */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-8 lg:col-span-7 dark:border-zinc-800/80 dark:bg-[#090d16]/85 dark:shadow-xl"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    Interactive Brief
                  </p>
                  <h2 className="mt-0.5 text-lg font-semibold text-zinc-950 dark:text-white">
                    Compose an instant outreach note
                  </h2>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                  {activeMode.sla}
                </span>
              </div>

              {/* Mode Selector */}
              <div className="mt-5 flex flex-wrap gap-2">
                {MODES.map((mode) => {
                  const selected = mode.id === selectedModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setSelectedModeId(mode.id)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        selected
                          ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                          : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                {activeMode.summary}
              </p>

              {/* Terminal Preview */}
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-950 text-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 font-mono text-[11px] text-zinc-400">
                  <span>subject: {activeMode.subject}</span>
                  <span className="text-cyan-400">{activeMode.badge}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-300">
                  {activeMode.brief}
                </pre>
              </div>

              {/* Helpful Context Checklist */}
              <div className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  What speeds up a reply
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  {CHECKLIST.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
              <a
                href={mailtoHref}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 sm:flex-none dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Open in Mail App →
              </a>
              <button
                type="button"
                onClick={() => handleCopy("brief", activeMode.brief)}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-800 transition hover:border-cyan-500/50 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {copiedField === "brief" ? "Brief Copied" : "Copy Brief"}
              </button>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}