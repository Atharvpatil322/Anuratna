import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Pending from "@/components/ui/Pending";
import SocialLinks, { getSocialProfiles } from "@/components/ui/SocialLinks";
import MotifList from "@/components/ui/MotifList";
import PageHeader from "@/components/sections/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import ContactFormFromUrl from "@/components/contact/ContactFormFromUrl";
import { createMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { products, productHref } from "@/content/products";

export const metadata = createMetadata({
  title: "Contact Us — Wholesale, Distribution & Product Enquiries",
  description:
    "Contact Anuratna for wholesale, distribution, partnership or product enquiries about our ginger, garlic and red chilli powders.",
  path: "/contact",
});

function ContactDetails() {
  const { email, phone, whatsapp, address } = site.contact;
  const rows = [
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    phone && { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/\s+/g, "")}` },
    whatsapp && { icon: MessageCircle, label: "WhatsApp", value: whatsapp, href: `https://wa.me/${whatsapp.replace(/\D/g, "")}` },
    address && { icon: MapPin, label: "Address", value: address },
  ].filter(Boolean);

  if (!rows.length) return <Pending>Email, phone and address to be confirmed</Pending>;

  return (
    <ul className="space-y-4">
      {rows.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex gap-3">
          <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-terracotta" strokeWidth={1.5} />
          <div>
            <p className="text-xs font-medium tracking-eyebrow text-ink-soft uppercase">{label}</p>
            {href ? (
              <a href={href} className="text-ink hover:text-chilli">
                {value}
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
        title="Let’s talk spices"
        intro="Whether you’re sourcing for a business or cooking at home, we’d love to hear from you. Choose the type of enquiry below and tell us what you need."
      />

      <section aria-label="Enquiry form" className="bg-cream py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <Suspense fallback={<ContactForm />}>
              <ContactFormFromUrl />
            </Suspense>
          </div>

          <aside className="space-y-12 lg:col-span-5 xl:col-span-4">
            <div className="border-t-2 border-chilli pt-6">
              <Eyebrow rules="none">For businesses</Eyebrow>
              <h2 className="mt-3 text-3xl">Wholesale, export & partnerships</h2>
              <p className="mt-3 text-ink-soft">
                Importers, distributors, retailers, restaurants and food manufacturers, in India and worldwide — choose{" "}
                <em>Business enquiry</em> and share your products, quantities, packaging needs and destination.
              </p>
            </div>
            <div className="border-t-2 border-olive pt-6">
              <Eyebrow rules="none">For home kitchens</Eyebrow>
              <h2 className="mt-3 text-3xl">Product questions & retail</h2>
              <p className="mt-3 text-ink-soft">
                Curious about a spice or where to find it? Choose <em>Personal enquiry</em> and ask us anything.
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
              <h2 className="text-2xl">Our spices</h2>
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
