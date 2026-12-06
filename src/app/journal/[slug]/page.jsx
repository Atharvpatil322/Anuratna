import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Motif, OrnamentDivider } from "@/components/ui/Ornaments";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ArticleBody from "@/components/journal/ArticleBody";
import ArticleCard from "@/components/journal/ArticleCard";
import RecipeCard from "@/components/journal/RecipeCard";
import JsonLd from "@/components/seo/JsonLd";
import { createMetadata, defaultOgImage } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import { site } from "@/content/site";
import { articleHref, articles, getArticle, journalCategories, readingTime } from "@/content/journal";
import { getProduct, productHref } from "@/content/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: article.title,
    description: article.metaDescription,
    path: articleHref(article.slug),
    type: "article",
  });
}

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const spices = article.spices.map(getProduct).filter(Boolean);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const url = absoluteUrl(articleHref(article.slug));

  // Article (not Recipe) markup: Google's Recipe rich results require a photo
  // of the finished dish, which is not available yet.
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: absoluteUrl(defaultOgImage.url),
    inLanguage: site.language,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    publisher: { "@id": absoluteUrl("/#organization") },
    ...(article.publishedAt && { datePublished: article.publishedAt }),
  };

  return (
    <>
      <article aria-labelledby="article-title">
        <header className="paper border-b border-line">
          <Container className="pt-8 pb-14 sm:pb-20">
            <Breadcrumbs
              items={[
                { name: "Recipes & Spice Journal", href: "/journal" },
                { name: article.title, href: articleHref(article.slug) },
              ]}
            />
            <div className="mx-auto mt-12 max-w-3xl text-center sm:mt-16">
              <Eyebrow rules="both" className="justify-center">
                {journalCategories[article.category]}
              </Eyebrow>
              <h1 id="article-title" className="mt-6 text-4xl sm:text-5xl lg:text-6xl">
                {article.title}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl font-display text-2xl text-ink-soft italic">{article.excerpt}</p>
              <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-ink-soft">
                <span>By {site.name}</span>
                <span aria-hidden="true">·</span>
                <span>{readingTime(article)} min read</span>
                {article.publishedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                  </>
                )}
              </p>
            </div>
          </Container>
        </header>

        <div className="bg-cream py-14 sm:py-20">
          <Container size="prose">
            <div className="prose-editorial mx-auto text-lg leading-relaxed text-ink-soft [&_h2]:text-ink [&_h3]:text-ink [&_li]:marker:text-gold">
              {article.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl text-ink" : undefined}>
                  {p}
                </p>
              ))}
              {article.recipe && <RecipeCard recipe={article.recipe} />}
              <ArticleBody blocks={article.body} />
            </div>

            {spices.length > 0 && (
              <aside aria-labelledby="spices-title" className="mt-16 border-t border-line pt-10">
                <h2 id="spices-title" className="text-3xl">
                  Spices in this article
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {spices.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={productHref(p.slug)}
                        className={`group flex h-full flex-col rounded-t-[999px] ${p.tint} px-5 pt-10 pb-5 text-center transition-transform hover:-translate-y-0.5`}
                      >
                        <Motif className="mx-auto size-4 text-gold" />
                        <span className="mt-3 font-display text-sm text-ochre-deep italic">{p.hindiName}</span>
                        <span className="font-display text-xl text-ink group-hover:text-chilli">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </Container>
        </div>
      </article>

      <section aria-labelledby="more-title" className="paper border-t border-line py-20 sm:py-24">
        <Container>
          <h2 id="more-title" className="text-4xl sm:text-5xl">
            More from the journal
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
          <OrnamentDivider className="my-14" />
          <div className="text-center">
            <LinkButton href="/journal" variant="secondary">
              All articles
            </LinkButton>
          </div>
        </Container>
      </section>

      <JsonLd data={schema} />
    </>
  );
}
