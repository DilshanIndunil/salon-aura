import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/blog";
import { ArticleBookingCallout } from "@/components/ArticleBookingCallout";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function SingleBlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article className="bg-white">
        {/* Editorial Article Header */}
        <header className="lavender-wash py-16 sm:py-22 border-b border-[var(--line)]">
          <div className="wrap max-w-4xl">
            <div className="mb-7">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> The Glow Edit
              </Link>
            </div>

            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> {article.category} · {article.date} ·{" "}
              {article.readTime}
            </div>

            <h1
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(36px, 5vw, 60px)",
                lineHeight: 1.04,
                fontWeight: 400,
              }}
              className="text-[var(--ink)] mt-4 mb-5"
            >
              {article.title}
            </h1>

            <p className="lead text-base sm:text-lg max-w-2xl">{article.excerpt}</p>
          </div>
        </header>

        {/* Feature Image */}
        <div className="wrap max-w-4xl -mt-8 relative z-10">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-[var(--line)] aspect-[16/9] bg-[#1a1019]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Single-Column Editorial Body */}
        <div className="wrap max-w-3xl py-14 sm:py-18 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(26px, 3vw, 34px)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                }}
                className="text-[var(--ink)]"
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[16px] leading-[1.85] text-[#3a3039]"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}

          {/* Editorial Takeaways */}
          <div className="bg-[var(--warm)] border-l-2 border-[var(--aub)] p-7 space-y-3">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> KEY TAKEAWAYS
            </div>
            <ul className="space-y-2 text-sm text-[var(--ink)] list-disc pl-5">
              {article.takeaways.map((t) => (
                <li key={t} className="leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Booking Callout */}
          <ArticleBookingCallout
            service={article.recommendedService}
            href={article.recommendedHref}
          />
        </div>
      </article>

      {/* Related Articles Grid */}
      <section className="lavender-wash py-20 border-t border-[var(--line)]">
        <div className="wrap">
          <div className="mb-10">
            <div className="eyebrow">
              <span className="eyebrow-spark">✦</span> KEEP READING
            </div>
            <h2
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 4vw, 48px)" }}
              className="text-[var(--ink)] mt-2"
            >
              More from <span className="text-[var(--aub)]">The Glow Edit.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((rel) => (
              <article
                key={rel.slug}
                className="journal-card bg-white border border-[var(--line)] flex flex-col justify-between overflow-hidden group"
              >
                <Link href={`/blog/${rel.slug}`} className="block aspect-[16/10] overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="space-y-2">
                    <div className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[var(--purple)]">
                      ✦ {rel.category} · {rel.date}
                    </div>
                    <h3
                      style={{ fontFamily: "var(--serif)", fontSize: "23px", lineHeight: 1.2 }}
                      className="text-[var(--ink)] group-hover:text-[var(--aub)] transition-colors"
                    >
                      <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                  </div>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--aub)] inline-flex items-center gap-1.5"
                  >
                    READ ARTICLE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
