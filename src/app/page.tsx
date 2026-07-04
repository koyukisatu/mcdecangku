import Link from "next/link";
import { chapters, parts, bookMeta } from "@/lib/content";
import { SearchModal } from "@/components/SearchModal";

export default function Home() {
  const getPartChapters = (partId: string) =>
    chapters.filter((ch) => ch.partId === partId);

  return (
    <>
      <SearchModal />

      {/* ═══════ COVER ═══════ */}
      <section className="cover-section">
        <h1 className="cover-title">{bookMeta.title}</h1>
        <p className="cover-subtitle">{bookMeta.subtitle}</p>
        <div className="cover-divider" />
        <p className="cover-desc">{bookMeta.desc}</p>
        <p className="cover-author">{bookMeta.author} · {bookMeta.date}</p>
      </section>

      {/* ═══════ PREFACE ═══════ */}
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-8 sm:px-10">
        <div className="text-center">
          <p className="text-[0.9rem] text-muted font-sans leading-relaxed">
            {bookMeta.timeline[0]}
            <br />
            {bookMeta.timeline[1]}
            <br />
            <span className="text-accent">{bookMeta.timeline[2]}</span>
          </p>
        </div>
        <hr className="my-10 border-hair" />
      </section>

      {/* ═══════ PARTS & CHAPTERS ═══════ */}
      <section id="chapters" className="mx-auto max-w-3xl px-6 pb-20 sm:px-10">
        {parts.map((part) => {
          const partChapters = getPartChapters(part.id);
          return (
            <div key={part.id} className="mb-16">
              <p className="microlabel mb-2">{part.title}</p>
              <h2 className="font-serif text-[1.8rem] font-bold text-ink mb-8">
                {part.subtitle}
              </h2>

              <div className="space-y-px">
                {partChapters.map((ch) => (
                  <Link
                    key={ch.id}
                    href={`/${ch.slug}`}
                    className="strata group relative block border border-hair px-6 py-5 sm:px-8 hover:bg-bg-raise transition-colors"
                  >
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="text-[0.75rem] font-sans font-bold text-accent tracking-widest">
                        {String(ch.order).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-[1.25rem] font-bold text-ink group-hover:text-link transition-colors">
                        {ch.title}
                      </h3>
                    </div>
                    <p className="text-[0.9rem] text-ink-soft ml-[2.2rem]">
                      {ch.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* ═══════ END NOTE ═══════ */}
      <section className="mx-auto max-w-3xl px-6 pb-20 sm:px-10 text-center">
        <hr className="mb-12 border-hair" />
        <p className="text-muted text-[0.85rem] mb-2 font-sans">— 全书完 —</p>
        <p className="text-accent text-[1.2rem] tracking-widest mb-4 font-serif">
          {bookMeta.title}
        </p>
        <p className="text-muted text-[0.8rem] mb-6 font-sans">{bookMeta.subtitle}</p>
        <div className="w-[60px] h-[2px] bg-accent mx-auto mb-6" />
        <p className="text-muted text-[0.85rem] max-w-md mx-auto leading-relaxed font-sans">
          「世界不是语言的修罗场，世界是你的游乐场。」<br />
          愿我们都能在自己的游乐场里——<br />
          如实地呈现，自在地活。
        </p>
        <div className="mt-8 text-muted text-[0.75rem] leading-loose font-sans space-y-1">
          {bookMeta.timeline.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
      </section>
    </>
  );
}
