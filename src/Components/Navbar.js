"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  DribbbleIcon,
  GithubIcon,
  LinkedInIcon,
  MoonIcon,
  PinterestIcon,
  SunIcon,
  TwitterIcon,
} from "./Icons";
import useThemeSwitcher from "./hooks/useThemeSwitcher";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  // { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/Bishal-Saud?tab=repositories",
    icon: <GithubIcon className="h-full w-full" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bishal-saud-6a47ba235/",
    icon: <LinkedInIcon className="h-full w-full" />,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/Bishal_Saud05",
    icon: <TwitterIcon className="h-full w-full" />,
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com/Bishal15",
    icon: <DribbbleIcon className="h-full w-full" />,
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/bishalsaud15/",
    icon: <PinterestIcon className="h-full w-full" />,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useThemeSwitcher();

  const toggleTheme = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  const handleMobileNav = (href) => {
    setIsOpen(false);
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white/80 px-4 shadow-sm backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-[#090d16]/80 dark:shadow-lg">
        {/* Left: Brand / CV Pill */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
          >
           
            <span>Bishal Saud</span>
          </Link>

          <a
            href="/images/personal/v4_Bishal_resume.pdf"
            download="v4_Bishal_resume.pdf"
            className="hidden rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 transition hover:border-cyan-500/60 hover:text-zinc-950 sm:inline-flex dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:text-white"
          >
            CV
          </a>
        </div>

        {/* Center: Desktop Nav with Animated Active Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-zinc-300/80 bg-zinc-200/80 dark:border-zinc-700/70 dark:bg-zinc-800/80"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Socials (lg+) & Theme Toggle (all sizes) */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1 lg:flex">
            {SOCIAL_LINKS.map((social) => (
             <motion.a
  key={social.name}
  href={social.href}
  target="_blank"
  rel="noreferrer"
  aria-label={social.name}
  whileHover={{ y: -1.5, scale: 1.06 }}
  whileTap={{ scale: 0.95 }}
  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/70"
>
  <span className="flex h-4 w-4 items-center justify-center overflow-hidden opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 [&>svg]:h-full [&>svg]:w-full">
    {social.icon}
  </span>
</motion.a>
            ))}
            <div className="mx-1 h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-800 transition hover:border-zinc-300 hover:text-cyan-600 md:h-8 md:w-8 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-cyan-300"
          >
            <span className="flex h-4 w-4 items-center justify-center overflow-hidden [&>svg]:h-full [&>svg]:w-full">
  {mode === "dark" ? (
    <SunIcon className="h-full w-full fill-current" />
  ) : (
    <MoonIcon className="h-full w-full fill-current" />
  )}
</span>
          </button>

          {/* Hamburger Button (Mobile & Small Tablet) */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="flex h-9 w-9 flex-col items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 md:hidden dark:border-zinc-800 dark:bg-zinc-900/80"
          >
            <span
              className={`block h-0.5 w-4 rounded-sm bg-zinc-800 transition-all duration-300 dark:bg-zinc-200 ${
                isOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`my-1 block h-0.5 w-4 rounded-sm bg-zinc-800 transition-all duration-300 dark:bg-zinc-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-0.5 w-4 rounded-sm bg-zinc-800 transition-all duration-300 dark:bg-zinc-200 ${
                isOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-xl backdrop-blur-2xl md:hidden dark:border-zinc-800/90 dark:bg-[#090d16]/95 dark:shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);

                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleMobileNav(item.href)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      isActive
                        ? "bg-zinc-100 text-cyan-600 dark:bg-zinc-800/90 dark:text-cyan-300"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-3 border-t border-zinc-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800/80">
             <div className="flex flex-wrap items-center gap-2">
  {SOCIAL_LINKS.map((social) => (
    <a
      key={social.name}
      href={social.href}
      target="_blank"
      rel="noreferrer"
      aria-label={social.name}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:text-cyan-300"
    >
      <span className="flex h-4 w-4 items-center justify-center overflow-hidden opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 [&>svg]:h-full [&>svg]:w-full">
        {social.icon}
      </span>
    </a>
  ))}
</div>

              <a
                href="/images/personal/v4_Bishal_resume.pdf"
                download="v4_Bishal_resume.pdf"
                className="inline-flex w-full items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700 sm:w-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}