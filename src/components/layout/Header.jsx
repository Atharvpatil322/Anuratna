import Container from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { enquiryCta, headerNav, site } from "@/content/site";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-parchment/90 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <NavLinks items={headerNav} />
        </nav>

        <div className="flex items-center gap-3">
          {/* Wrapper controls visibility; LinkButton's own display class would override `hidden`. */}
          <div className="hidden sm:block">
            <LinkButton href={enquiryCta.href}>{enquiryCta.label}</LinkButton>
          </div>
          <MobileMenu items={headerNav} cta={enquiryCta} tagline={site.tagline} />
        </div>
      </Container>
    </header>
  );
}
