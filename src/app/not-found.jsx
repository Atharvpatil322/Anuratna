import Container from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { OrnamentDivider } from "@/components/ui/Ornaments";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="paper py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <Eyebrow rules="both" className="justify-center">Error 404</Eyebrow>
        <h1 className="mt-6 text-5xl sm:text-6xl">This page has wandered off the spice route.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          The page you were looking for doesn’t exist or may have moved. Try one of these instead.
        </p>
        <OrnamentDivider className="my-10" />
        <div className="flex flex-wrap justify-center gap-4">
          <LinkButton href="/">Back to home</LinkButton>
          <LinkButton href="/products" variant="secondary">
            Explore our products
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
