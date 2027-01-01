"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import uploadPhoto from "@/Actions/uploadAction";
import CrossIcon from "../Icons";

export default function CreateArticle({ onArticleCreated, onSuccess, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: "error" | "success", message: "" }

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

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
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!title.trim() || !description.trim()) {
      setStatus({ type: "error", message: "Title and description are required." });
      return;
    }

    if (!image) {
      setStatus({ type: "error", message: "Please upload a thumbnail image." });
      return;
    }

    const formData = new FormData();
    formData.append("file", image);
    formData.append("title", title.trim());
    formData.append("description", description.trim());

    try {
      setIsLoading(true);
      const res = await uploadPhoto(formData);

      if (res && res.success) {
        setStatus({
          type: "success",
          message: res.message || "Article created successfully.",
        });
        const notify = onArticleCreated || onSuccess;
        if (notify) notify(res.data);

        setTimeout(() => {
          handleClose();
        }, 450);
      } else {
        setStatus({
          type: "error",
          message: res?.message || "Failed to publish article. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      setStatus({
        type: "error",
        message: "Something went wrong while uploading.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200/90 bg-white/95 p-6 text-zinc-900 shadow-2xl backdrop-blur-xl sm:p-7 dark:border-zinc-800/90 dark:bg-[#090d16]/95 dark:text-zinc-100"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>New Entry</span>
                </div>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Create Article
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-white"
              >
                <span className="flex h-4 w-4 items-center justify-center overflow-hidden [&>svg]:h-full [&>svg]:w-full">
                  <CrossIcon />
                </span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="space-y-1.5">
                <label
                  htmlFor="create-title"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Title
                </label>
                <input
                  id="create-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your title"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-zinc-900"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="create-description"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Description
                </label>
                <textarea
                  id="create-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write a concise summary or engineering note..."
                  className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-2.5 text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-zinc-900"
                />
              </div>

              {/* Thumbnail Upload */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Thumbnail
                </span>

                <label
                  htmlFor="create-thumbnail"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 px-4 py-5 text-center transition hover:border-cyan-500/60 hover:bg-zinc-100/60 dark:border-zinc-700 dark:bg-zinc-900/40 dark:hover:border-cyan-500/50 dark:hover:bg-zinc-900/70"
                >
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {image
                      ? `Selected: ${image.name}`
                      : "Click to upload a cover thumbnail"}
                  </span>
                  <span className="mt-1 text-[11px] text-zinc-500">
                    PNG, JPG, or WebP
                  </span>
                  <input
                    id="create-thumbnail"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>

                {previewUrl && (
                  <div className="relative mt-3 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900">
                    <img
                      src={previewUrl}
                      alt="Thumbnail preview"
                      className="max-h-48 w-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-cyan-500/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                      Preview
                    </span>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-5 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {isLoading ? "Publishing..." : "Publish Article"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}