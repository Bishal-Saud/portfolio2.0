"use client";

import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FRONTEND_URL } from "@/untill/frontEnd_Url";

export default function ArticlePage() {
  const params = useParams();
  const id = params.articlesId;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success" | "error", message: "" }

  const fetchArticleDetails = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${FRONTEND_URL}/api/article/${id}`);
      const result = await response.json();

      if (result.success) {
        const data = result.data;
        setTitle(data.title || "");
        setDescription(data.description || "");
        setExistingImage(data.image?.secure_url || "");
      } else {
        setStatus({
          type: "error",
          message: "Could not load article details.",
        });
      }
    } catch (error) {
      console.error("Error fetching article details:", error);
      setStatus({
        type: "error",
        message: "Network error while loading article.",
      });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) fetchArticleDetails();
  }, [id, fetchArticleDetails]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const updateArticle = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      if (image) {
        formData.append("file", image);
      }

      const response = await fetch(`${FRONTEND_URL}/api/article/${id}`, {
        method: "PUT",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          message: "Article updated successfully.",
        });
        if (result.data?.image?.secure_url) {
          setExistingImage(result.data.image.secure_url);
          setImage(null);
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl("");
          }
        }
      } else {
        setStatus({
          type: "error",
          message: result.message || "Failed to update article.",
        });
      }
    } catch (error) {
      console.error("Error updating article:", error);
      setStatus({
        type: "error",
        message: "Something went wrong while saving.",
      });
    } finally {
      setSaving(false);
    }
  };

  const displayedImage = previewUrl || existingImage;

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-zinc-900 transition-colors dark:bg-[#030712] dark:text-zinc-100">
      {/* Ambient Grid & Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />

      <div className="relative z-10 mx-auto max-w-2xl px-6 pt-16 pb-20 sm:pt-20">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition hover:text-cyan-600 dark:text-zinc-400 dark:hover:text-cyan-400"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Articles</span>
          </Link>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Update Article
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Edit the title, description, or cover image for this article.
          </p>
        </div>

        {/* Glass Form Card */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-8 dark:border-zinc-800/80 dark:bg-[#090d16]/85 dark:shadow-xl">
          {loading ? (
            <div className="space-y-5 animate-pulse">
              <div className="h-11 w-full rounded-xl bg-zinc-200/80 dark:bg-zinc-800/80" />
              <div className="h-36 w-full rounded-xl bg-zinc-200/80 dark:bg-zinc-800/80" />
              <div className="h-44 w-full rounded-xl bg-zinc-200/80 dark:bg-zinc-800/80" />
            </div>
          ) : (
            <form onSubmit={updateArticle} className="space-y-6">
              {/* Inline Status Banner */}
              {status && (
                <div
                  className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* Title */}
              <div className="space-y-2">
                <label
                  htmlFor="title"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your title"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-zinc-900"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter your description"
                  className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-zinc-900"
                />
              </div>

              {/* Image Upload + Live Preview */}
              <div className="space-y-2">
                <label
                  htmlFor="image"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Cover Image
                </label>

                <label
                  htmlFor="image"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-4 py-6 text-center transition hover:border-cyan-500/60 hover:bg-zinc-100/60 dark:border-zinc-700 dark:bg-zinc-900/40 dark:hover:border-cyan-500/50 dark:hover:bg-zinc-900/70"
                >
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {image
                      ? `Selected: ${image.name}`
                      : "Click to upload a new cover image"}
                  </span>
                  <span className="mt-1 text-[11px] text-zinc-500">
                    PNG, JPG, or WebP
                  </span>
                  <input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>

                {displayedImage && (
                  <div className="relative mt-3 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900">
                    <img
                      src={displayedImage}
                      alt="Article cover preview"
                      className="max-h-64 w-full object-cover"
                    />
                    {previewUrl && (
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-cyan-500/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                        New Preview
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                <Link
                  href="/articles"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-6 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}