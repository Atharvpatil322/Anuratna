"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "./ContactForm";
import { enquiryPathways } from "@/content/contact";
import { getCategory, getProduct } from "@/content/products";

/**
 * Pre-fills the form from links such as /contact?type=b2b&product=garlic-powder
 * or /contact?type=b2b&category=agricultural-products.
 * Rendered inside <Suspense> so the page stays statically generated; the
 * fallback is the same form with default values.
 */
export default function ContactFormFromUrl() {
  const params = useSearchParams();
  const type = params.get("type");
  const product = params.get("product");
  const category = params.get("category");

  const pathway = enquiryPathways[type] ? type : "b2b";
  const productSlug = getProduct(product)?.slug ?? null;
  const categorySlug = getCategory(category)?.slug ?? null;

  return (
    <ContactForm
      key={`${pathway}-${productSlug}-${categorySlug}`}
      initialPathway={pathway}
      initialProduct={productSlug}
      initialCategory={categorySlug}
    />
  );
}
