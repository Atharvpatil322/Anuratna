import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ProductCard from "@/components/products/ProductCard";
import CategoryList from "@/components/products/CategoryList";
import { featured } from "@/content/home";
import { products } from "@/content/products";

/** Product categories, with the first few products shown as cards. */
export default function FeaturedProducts() {
  const shown = products.slice(0, 3);

  return (
    <section aria-labelledby="featured-title" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={featured.eyebrow}
          id="featured-title"
          title={featured.title}
          intro={featured.intro}
        />

        <CategoryList className="mx-auto mt-16 max-w-5xl" />

        <ul className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
          {shown.map((product, i) => (
            <li key={product.slug} className={i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-auto" : undefined}>
              <Reveal delay={i * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <LinkButton href="/products" variant="secondary">
            View all products
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
