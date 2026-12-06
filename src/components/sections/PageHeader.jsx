import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { LeafSprig } from "@/components/ui/Ornaments";

/**
 * Standard inner-page opening: breadcrumbs, eyebrow, the page's single H1
 * and an optional intro. `breadcrumbs` excludes Home (added automatically).
 */
export default function PageHeader({ breadcrumbs, eyebrow, title, intro, children }) {
  return (
    <section className="paper relative overflow-hidden border-b border-line">
      <LeafSprig className="pointer-events-none absolute -right-4 -bottom-14 h-80 rotate-[28deg] text-olive/15 max-md:hidden" />
      <Container className="relative pt-8 pb-16 sm:pb-20 lg:pb-24">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-12 max-w-3xl sm:mt-16">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{intro}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
