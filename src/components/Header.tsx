"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("parallel-notes-theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("parallel-notes-theme", next);
  };

  const handleSearch = () => {
    const e = new CustomEvent("open-search");
    window.dispatchEvent(e);
  };

  useEffect(() => {
    const handler = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key === "k") {
        ev.preventDefault();
        handleSearch();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="border-b border-hair bg-bg">
      <div className="mx-auto flex max-w-6xl items-baseline justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="font-serif text-[18px] font-bold tracking-wider text-ink hover:text-link transition-colors">
          如实所现·平行笔记
        </Link>
        <nav className="flex items-baseline gap-5 text-[13px] font-sans">
          <Link href="/#chapters" className="text-ink-soft hover:text-ink transition-colors">
            章节
          </Link>
          <Link href="/01-身体" className="text-ink-soft hover:text-ink transition-colors">
            从第一章读起
          </Link>
          <button
            aria-label="搜索"
            onClick={handleSearch}
            className="microlabel cursor-pointer hover:text-ink transition-colors"
          >
            搜索 ⌘K
          </button>
          {mounted && (
            <button
              aria-label="切换主题"
              onClick={toggleTheme}
              className="text-sm cursor-pointer hover:text-ink transition-colors"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
