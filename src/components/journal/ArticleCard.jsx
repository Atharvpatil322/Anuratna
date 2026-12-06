import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Motif } from "@/components/ui/Ornaments";
import { cn } from "@/components/ui/cn";
import { articleHref, journalCategories, readingTime } from "@/content/journal";

/** Typographic article teaser; the whole card is one link. */
export default function ArticleCard({ article, headingLevel: Heading = "h3", size = "md", className }) {
  return (
    <article className={cn("group relative flex h-full flex-col border-t-2 border-chilli pt-6", className)}>
      <p className="flex items-center gap-2 text-xs font-medium tracking-eyebrow text-terracotta uppercase">
        <Motif className="size-3.5 text-gold" />
        {journalCategories[article.category]}
        <span aria-hidden="true" className="text-ink-soft/50">·</span>
        <span className="text-ink-soft">{readingTime(article)} min read</span>
      </p>
      <Heading className={cn("mt-4", size === "lg" ? "text-4xl sm:text-5xl" : "text-2xl sm:text-[1.75rem]")}>
        <Link
          href={articleHref(article.slug)}
          className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-chilli focus-visible:outline-none"
        >
          {article.title}
        </Link>
      </Heading>
      <p className={cn("mt-3 flex-1 text-ink-soft", size === "lg" && "text-lg")}>{article.excerpt}</p>
      <span aria-hidden="true" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-chilli">
        Read more
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 top-0 rounded-sm opacity-0 outline-2 outline-chilli group-has-[a:focus-visible]:opacity-100"
      />
    </article>
  );
}
