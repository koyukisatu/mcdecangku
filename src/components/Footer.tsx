import Link from "next/link";
import { chapters, parts, bookMeta } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-hair bg-bg-raise">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-[16px] font-bold text-ink">
              {bookMeta.title}
            </p>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted font-sans">
              {bookMeta.desc}
            </p>
          </div>
          <div>
            <p className="microlabel mb-3 text-muted font-sans">章节</p>
            <ul className="space-y-1.5">
              {chapters.slice(0, 5).map((ch) => (
                <li key={ch.id}>
                  <Link href={`/${ch.slug}`} className="text-[13px] text-ink-soft hover:text-link transition-colors font-sans">
                    {ch.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="microlabel mb-3 text-muted font-sans">更多</p>
            <ul className="space-y-1.5">
              {chapters.slice(5).map((ch) => (
                <li key={ch.id}>
                  <Link href={`/${ch.slug}`} className="text-[13px] text-ink-soft hover:text-link transition-colors font-sans">
                    {ch.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-hair pt-6">
          <p className="text-[11px] text-muted font-sans">© 2026 · {bookMeta.author} · {bookMeta.date}</p>
          <p className="mt-1 text-[11px] text-muted font-sans">SET IN NOTO SERIF SC · NOTO SANS SC</p>
        </div>
      </div>
    </footer>
  );
}
