import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Pending from "@/components/ui/Pending";
import SocialLinks, { getSocialProfiles } from "@/components/ui/SocialLinks";
import MotifList from "@/components/ui/MotifList";
import PageHeader from "@/components/sections/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import ContactFormFromUrl from "@/components/contact/ContactFormFromUrl";
import { createMetadata } from "@/lib/seo";
import { site, whatsappHref } from "@/content/site";
import { products, productHref } from "@/content/products";

export const metadata = createMetadata({
  title: "Contact Us — Sourcing, Export & Import Enquiries",
  description:
    "Contact Anuratna for sourcing, export, import, wholesale or partnership enquiries about spices and agricultural products from India.",
  path: "/contact",
});

function ContactDetails() {
  const { email, phone, whatsapp, address } = site.contact;
  const rows = [
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    phone && { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/\s+/g, "")}` },
    // The number itself is not shown: visitors start a chat instead.
    whatsapp && { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: whatsappHref(), external: true },
    address && { icon: MapPin, label: "Address", value: address },
  ].filter(Boolean);

  if (!rows.length) return <Pending>Email, WhatsApp and address to be confirmed</Pending>;

  return (
    <ul className="space-y-4">
      {rows.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label} className="flex gap-3">
          <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-terracotta" strokeWidth={1.5} />
          <div>
            <p className="text-xs font-medium tracking-eyebrow text-ink-soft uppercase">{label}</p>
            {href ? (
              <a
                href={href}
                className="text-ink hover:text-chilli"
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {value}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            ) : (
              <address className="text-ink not-italic">{value}</address>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "Contact Us", href: "/contact" }]}
        eyebrow="Contact Us"
        title="Let’s talk trade"
        intro="Whether you’re sourcing from India, importing into India or have a question about our products, we’d love to hear from you. Choose the type of enquiry below and tell us what you need."
      />

      <section aria-label="Enquiry form" className="bg-cream py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <Suspense fallback={<ContactForm />}>
              <ContactFormFromUrl />
            </Suspense>
          </div>

          <aside className="space-y-12 lg:col-span-5 xl:col-span-4">
            {whatsappHref() && (
              <div className="border-t-2 border-leaf pt-6">
                <Eyebrow rules="none">WhatsApp</Eyebrow>
                <h2 className="mt-3 text-3xl">Prefer to chat?</h2>
                <p className="mt-3 text-ink-soft">
                  Message us on WhatsApp for a quick conversation about your products, quantities and destination.
                </p>
                <LinkButton
                  href={whatsappHref()}
                  variant="secondary"
                  className="mt-6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </LinkButton>
              </div>
            )}
            <div className="border-t-2 border-chilli pt-6">
              <Eyebrow rules="none">For businesses</Eyebrow>
              <h2 className="mt-3 text-3xl">Sourcing, export & import</h2>
              <p className="mt-3 text-ink-soft">
                Importers, distributors, wholesalers, retailers and food manufacturers, in India and worldwide: choose{" "}
                <em>Business enquiry</em> and share the products, specifications, quantities, packaging and destination
                you need.
              </p>
            </div>
            <div className="border-t-2 border-olive pt-6">
              <Eyebrow rules="none">Everyone else</Eyebrow>
              <h2 className="mt-3 text-3xl">Product & general questions</h2>
              <p className="mt-3 text-ink-soft">
                Curious about one of our products or where to find our retail packs? Choose <em>Personal enquiry</em> and
                ask us anything.
              </p>
            </div>
            <div className="border-t border-line pt-6">
              <h2 className="text-2xl">Get in touch directly</h2>
              <div className="mt-5">
                <ContactDetails />
              </div>
            </div>
            {getSocialProfiles().length > 0 && (
              <div className="border-t border-line pt-6">
                <h2 className="text-2xl">Follow us</h2>
                <SocialLinks variant="list" className="mt-5" />
              </div>
            )}
            <div className="border-t border-line pt-6">
              <h2 className="text-2xl">Our products</h2>
              <MotifList
                className="mt-4"
                items={products.map((p) => (
                  <Link key={p.slug} href={productHref(p.slug)} className="text-chilli underline-offset-4 hover:underline">
                    {p.name}
                  </Link>
                ))}
              />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
