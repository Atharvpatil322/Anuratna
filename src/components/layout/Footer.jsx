import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Pending from "@/components/ui/Pending";
import SocialLinks from "@/components/ui/SocialLinks";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import { enquiryPaths, mainNav, site } from "@/content/site";
import { categoryHref, productCategories, productHref, productsInCategory } from "@/content/products";

function FooterHeading({ children }) {
  return <h2 className="font-sans text-xs font-medium uppercase tracking-eyebrow text-ink-soft">{children}</h2>;
}

function FooterLink({ href, children }) {
  return (
    <Link href={href} className="text-ink transition-colors hover:text-chilli hover:underline hover:underline-offset-4">
      {children}
    </Link>
  );
}

function ContactLines() {
  const { email, phone, whatsapp, address } = site.contact;
  if (!email && !phone && !whatsapp && !address) {
    return <Pending>Contact details to be confirmed</Pending>;
  }
  return (
    <ul className="space-y-2 text-[0.95rem]">
      {email && (
        <li className="flex items-start gap-2.5">
          <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-terracotta" strokeWidth={1.5} />
          <a href={`mailto:${email}`} className="hover:text-chilli">{email}</a>
        </li>
      )}
      {phone && (
        <li className="flex items-start gap-2.5">
          <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-terracotta" strokeWidth={1.5} />
          <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-chilli">{phone}</a>
        </li>
      )}
      {whatsapp && (
        <li className="flex items-start gap-2.5">
          <MessageCircle aria-hidden="true" className="mt-1 size-4 shrink-0 text-terracotta" strokeWidth={1.5} />
          <a
            href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-chilli"
          >
            {whatsapp === phone ? "Chat on WhatsApp" : `WhatsApp ${whatsapp}`}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      )}
      {address && (
        <li className="flex items-start gap-2.5">
          <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-terracotta" strokeWidth={1.5} />
          <address className="not-italic">{address}</address>
        </li>
      )}
    </ul>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-sand">
      <LeafSprig className="pointer-events-none absolute -right-6 -bottom-6 h-72 rotate-12 text-gold/35 max-sm:hidden" />

      <Container className="relative pt-14 pb-10 lg:pt-20">
        <OrnamentDivider className="mb-14" />

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/anuratna-logo.png"
                alt={`${site.name} — ${site.logoTagline}`}
                width={841}
                height={576}
                sizes="224px"
                className="h-auto w-56"
              />
            </Link>
            <p className="mt-6 max-w-xs font-display text-xl italic text-ink-soft">{site.motto}</p>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Sourcing, export &amp; import from India, beginning with {site.category.toLowerCase()}.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              {mainNav
                .filter((item) => item.href !== "/")
                .map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Products</FooterHeading>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              {productCategories.map((c) => {
                const items = productsInCategory(c.slug);
                return (
                  <li key={c.slug}>
                    <FooterLink href={categoryHref(c.slug)}>{c.name}</FooterLink>
                    {items.length > 0 && (
                      <ul className="mt-2.5 space-y-2 border-l border-line pl-4 text-[0.9rem]">
                        {items.map((p) => (
                          <li key={p.slug}>
                            <FooterLink href={productHref(p.slug)}>{p.name}</FooterLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Enquiries</FooterHeading>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              <li>
                <FooterLink href={enquiryPaths.b2b.href}>{enquiryPaths.b2b.label}</FooterLink>
              </li>
              <li>
                <FooterLink href={enquiryPaths.b2c.href}>{enquiryPaths.b2c.label}</FooterLink>
              </li>
            </ul>
            <div className="mt-6">
              <ContactLines />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName ?? site.name}. All rights reserved.
          </p>
          <p>{site.fullName}</p>
        </div>
      </Container>
    </footer>
  );
}
