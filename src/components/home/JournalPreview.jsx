import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import ArticleCard from "@/components/journal/ArticleCard";
import Reveal from "@/components/motion/Reveal";
import { journalPreview } from "@/content/home";
import { articles } from "@/content/journal";

export default function JournalPreview() {
  const latest = articles.slice(0, 3);

  return (
    <section aria-labelledby="journal-title" className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={journalPreview.eyebrow} id="journal-title"
          title={journalPreview.title} />
          <TextLink href={journalPreview.cta.href} className="shrink-0">
            {journalPreview.cta.label}
          </TextLink>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {latest.map((article, i) => (
            <li key={article.slug}>
              <Reveal delay={i * 0.08} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
