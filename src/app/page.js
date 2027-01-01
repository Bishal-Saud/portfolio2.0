"use client";

import Link from "next/link";
import HomeContainer from "../Components/homecontainer";
import Faq from "@/Components/ui/faq";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-zinc-900 transition-colors selection:bg-cyan-500/20 selection:text-cyan-900 dark:bg-[#030712] dark:text-zinc-100 dark:selection:bg-cyan-500/30 dark:selection:text-cyan-200">
      {/* Subtle AI-Era Ambient Background Glows & Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[350px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-20 pb-16 sm:pt-24 lg:pt-32">
        {/* Hero Section */}
        <section className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-7">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl lg:leading-[1.1] dark:text-white">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-400 dark:to-emerald-400">
                Bishal Saud
              </span>
              .
              <br />
              Building for the{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                modern web.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Full-stack developer building fast, scalable websites with
              Next.js, React, and Node.js—backed by a strong QA mindset to
              catch edge cases early and ship reliable experiences.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                aria-label="Contact Bishal Saud"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-950 px-6 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Contact Me
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white/80 px-6 text-sm font-medium text-zinc-800 backdrop-blur-md transition hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
              >
                View Projects
              </Link>
              <Link
                href="/skills"
                className="inline-flex h-11 items-center justify-center px-3 text-sm font-medium text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                Skills →
              </Link>
            </div>
          </div>

          {/* Right: AI-Era Developer Card */}
          <div className="w-full lg:col-span-5">
            <HomeContainer />
          </div>
        </section>

        {/* Minimal Divider */}
        <div className="my-20 h-px w-full bg-gradient-to-r from-transparent via-zinc-300 to-transparent sm:my-24 dark:via-zinc-800" />

        {/* FAQ Section */}
        <section className="w-full max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Quick details on my stack, QA workflow, and availability.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/90 p-6 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/30">
            <Faq />
          </div>
        </section>
      </div>
    </main>
  );
}