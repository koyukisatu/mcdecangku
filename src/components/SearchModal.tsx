"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { chapters } from "@/lib/content";

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const openHandler = useCallback(() => setOpen(true), []);

  useEffect(() => {
    window.addEventListener("open-search", openHandler);
    return () => window.removeEventListener("open-search", openHandler);
  }, [openHandler]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  /* Strip HTML tags for search */
  const stripHtml = (html: string) => html.replace(/<[^>]*>/g, "");

  /* Build flat search index */
  const searchIndex = chapters.flatMap((ch) =>
    ch.sections.map((sec) => ({
      title: sec.title,
      body: stripHtml(sec.bodyHtml),
      chapterTitle: ch.title,
      slug: ch.slug,
      sectionId: sec.id,
    }))
  );

  const results = query.trim()
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.body.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const highlight = (text: string, q: string) => {
    if (!q.trim()) return text;
    const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === q.toLowerCase() ? (
        <mark key={i} className="bg-accent/20 text-ink rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const handleSelect = () => {
    setOpen(false);
    setQuery("");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg rounded-lg border border-hair bg-bg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-hair px-4 py-3">
          <input
            ref={inputRef}
            type="text"
            placeholder="搜索章节、关键词…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
          />
        </div>
        {results.length > 0 && (
          <div className="max-h-72 overflow-y-auto p-2">
            {results.map((item, i) => (
              <Link
                key={`${item.slug}-${item.sectionId}-${i}`}
                href={`/${item.slug}#${item.sectionId}`}
                onClick={handleSelect}
                className="block rounded px-3 py-2.5 transition-colors hover:bg-bg-raise"
              >
                <p className="text-[13px] font-medium text-ink">
                  {highlight(item.title, query)}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {item.chapterTitle}
                </p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">
                  {highlight(
                    item.body.replace(/\n/g, " ").slice(0, 120),
                    query
                  )}
                </p>
              </Link>
            ))}
          </div>
        )}
        {query.trim() && results.length === 0 && (
          <div className="p-6 text-center text-[13px] text-muted">
            没有找到匹配的内容
          </div>
        )}
        {!query.trim() && (
          <div className="p-6 text-center text-[13px] text-muted">
            输入关键词搜索全书内容
          </div>
        )}
      </div>
    </div>
  );
}
