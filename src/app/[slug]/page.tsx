import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, parts } from "@/lib/content";
import { SearchModal } from "@/components/SearchModal";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return chapters.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const ch = chapters.find((c) => c.slug === decoded);
  if (!ch) return { title: "未找到 · 如实所现·平行笔记" };
  return { title: `${ch.title} · 如实所现·平行笔记`, description: ch.subtitle };
}

export default async function ChapterPage({ params }: Props) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const chapter = chapters.find((ch) => ch.slug === decoded);
  if (!chapter) notFound();

  const currentIdx = chapters.findIndex((ch) => ch.id === chapter.id);
  const prev = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const next = currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : null;
  const part = parts.find((p) => p.id === chapter.partId);

  return (
    <>
      <SearchModal />
      <article className="mx-auto max-w-3xl px-6 py-12 sm:px-10">
        {/* Breadcrumb */}
        <nav className="mb-8 text-[13px] text-muted font-sans">
          <Link href="/" className="hover:text-link">如实所现·平行笔记</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-soft">{part?.title} · {part?.subtitle}</span>
        </nav>

        {/* Chapter header */}
        <p className="microlabel mb-3 text-accent">
          {part?.title} · {part?.subtitle}
        </p>
        <h1 className="font-serif text-[2rem] font-bold leading-tight text-ink">
          {chapter.title}
        </h1>
        <p className="mt-3 text-[1.1rem] font-light text-ink-soft font-sans">
          {chapter.subtitle}
        </p>
        <p className="mt-2 text-[13px] text-muted font-sans">
          {chapter.sections.length} 节
        </p>

        <hr className="my-10 border-hair" />

        {/* Content sections with rich HTML */}
        <div className="chapter-content">
          {chapter.sections.map((section) => (
            <section key={section.id} id={section.id} className="chapter-section">
              <h2 className="font-serif">{section.title}</h2>
              <div
                className="mt-4"
                dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
              />
            </section>
          ))}
        </div>

        {/* Navigation */}
        <hr className="my-12 border-hair" />
        <div className="flex items-baseline justify-between text-[13px] font-sans">
          <div>
            {prev ? (
              <Link href={`/${prev.slug}`} className="text-ink-soft hover:text-link transition-colors">
                ← {prev.title}
              </Link>
            ) : (
              <span className="text-muted">全书开头</span>
            )}
          </div>
          <div>
            {next ? (
              <Link href={`/${next.slug}`} className="text-ink-soft hover:text-link transition-colors">
                {next.title} →
              </Link>
            ) : (
              <Link href="/" className="text-ink-soft hover:text-link transition-colors">
                回目录 →
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
