"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import demoImg from "../../../public/images/projects/blog.png";
import CreateArticle from "@/Components/CreateArticles/CreateArticles";
import DeleteArticle from "@/Components/DeleteArticle/deleteArticle";
import { FRONTEND_URL } from "@/untill/frontEnd_Url";

const fetchArticleData = async () => {
  try {
    const res = await fetch(`${FRONTEND_URL}/api/article`, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.data) ? data.data : [];
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
};

function ArticleCard({ article, index, featured, onRefresh }) {
  const router = useRouter();
  const imgSrc = article?.image?.secure_url || demoImg;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-lg dark:border-zinc-800/80 dark:bg-[#090d16]/80 dark:hover:border-cyan-500/40 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Top Image Frame */}
      <div
        className={`relative w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900 ${
          featured ? "aspect-[21/10]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={imgSrc}
          alt={article?.title || "Article cover"}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 66vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          priority={index < 2}
          className="object-cover object-center transition duration-500 group-hover:scale-105"
        />

        {/* Delete Action */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 z-10 rounded-xl border border-zinc-200/80 bg-white/90 p-1 shadow-sm backdrop-blur-md dark:border-zinc-700/80 dark:bg-[#090d16]/90"
        >
          <DeleteArticle id={article._id} onDeleted={onRefresh} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Engineering Note</span>
          </div>

          <h2 className="line-clamp-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
            {article.title}
          </h2>

          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
            {article.description}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
          <Link
            href={`/articles/${article._id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            <span>Read More</span>
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            onClick={() => router.push(`/articles/${article._id}`, { scroll: false })}
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-cyan-500/50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:text-white"
          >
            Edit
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ArticlesPage() {
  const [showCreateArticle, setShowCreateArticle] = useState(false);
  const [articleData, setArticleData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    const articles = await fetchArticleData();
    setArticleData(articles);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articleData;
    return articleData.filter(
      (item) =>
        item?.title?.toLowerCase().includes(q) ||
        item?.description?.toLowerCase().includes(q)
    );
  }, [articleData, query]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-zinc-900 transition-colors dark:bg-[#030712] dark:text-zinc-100">
      {/* Ambient Grid & Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-20">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
              <span>Writing &bull; Architecture &amp; QA Notes</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
              Articles
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Notes on full-stack Next.js builds, debugging edge cases, and
              shipping reliable software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="h-10 w-full rounded-xl border border-zinc-200 bg-white/85 px-3.5 text-xs text-zinc-900 placeholder-zinc-400 backdrop-blur-md transition focus:border-cyan-500 focus:outline-none sm:w-56 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500"
            />

            <button
              type="button"
              onClick={() => setShowCreateArticle((prev) => !prev)}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {showCreateArticle ? "Close Editor" : "+ Add New Article"}
            </button>
          </div>
        </div>

        {/* Collapsible Create Article Panel */}
        <AnimatePresence>
          {showCreateArticle && (
            <motion.section
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-8 rounded-2xl border border-zinc-200/90 bg-white/90 p-6 shadow-lg backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#090d16]/90"
            >
              <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 pb-3 dark:border-zinc-800/80">
                <h2 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Publish New Article
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCreateArticle(false)}
                  className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                >
                  Cancel
                </button>
              </div>
              <CreateArticle
                onSuccess={() => {
                  setShowCreateArticle(false);
                  fetchArticles();
                }}
              />
            </motion.section>
          )}
        </AnimatePresence>

        {/* States & Bento Grid */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-zinc-200/80 bg-zinc-100/80 dark:border-zinc-800/80 dark:bg-zinc-900/50"
              />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {query
                ? `No articles matched "${query}".`
                : "No articles found yet."}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                fetchArticles();
              }}
              className="mt-4 rounded-lg border border-zinc-300 px-4 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Reset &amp; Retry
            </button>
          </div>
        ) : (
          <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, i) => (
              <ArticleCard
                key={article._id}
                article={article}
                index={i}
                featured={i === 0 && filteredArticles.length >= 3}
                onRefresh={fetchArticles}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}