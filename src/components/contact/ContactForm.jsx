"use client";

import { useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { getStaticFormsKey, submitToStaticForms } from "@/lib/staticforms";
import { trackEvent } from "@/lib/analytics";
import { businessTypes, enquiryPathways } from "@/content/contact";
import { productCategories, productsInCategory } from "@/content/products";
import { site } from "@/content/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

function validate(data, pathway) {
  const errors = {};
  const name = data.get("name")?.trim() ?? "";
  const email = data.get("email")?.trim() ?? "";
  const phone = data.get("phone")?.trim() ?? "";
  const company = data.get("company")?.trim() ?? "";
  const message = data.get("message")?.trim() ?? "";

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Please enter a valid email address, e.g. name@example.com.";
  if (phone && !PHONE.test(phone)) errors.phone = "Please enter a valid phone number, or leave this blank.";
  if (pathway === "b2b" && !company) errors.company = "Please enter your company or business name.";
  if (!message) errors.message = "Please tell us about your enquiry.";
  else if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters).";
  else if (message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";
  return errors;
}

const FIELD_ORDER = ["name", "email", "phone", "company", "message"];

const inputClass = (invalid) =>
  cn(
    "block w-full rounded-sm border bg-cream px-4 py-3 text-ink transition-colors placeholder:text-ink-soft/60 hover:border-ink-soft/60 focus:border-chilli",
    invalid ? "border-chilli" : "border-line",
  );

/**
 * Product choices: every listed product, plus each category that has no
 * listed products yet (e.g. Agricultural Products), so the form keeps up with
 * the catalogue as it grows.
 */
const productChoices = productCategories.flatMap((c) => {
  const items = productsInCategory(c.slug);
  return items.length
    ? items.map((p) => ({ key: p.slug, value: p.name, label: p.name, product: p.slug }))
    : [{ key: c.slug, value: c.name, label: c.name, category: c.slug }];
});

/** A product checkbox styled as a pill. */
const productPillClass =
  "flex cursor-pointer items-center gap-2.5 rounded-full border border-line bg-cream px-4 py-2.5 text-sm transition-colors hover:border-ink-soft/60 has-[:checked]:border-chilli has-[:checked]:text-chilli has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-chilli";

function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-chilli">*</span>
        ) : (
          <span className="ml-1.5 font-normal text-ink-soft">(optional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-chilli">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Enquiry form with separate business (B2B) and personal (B2C) pathways.
 * A success message is shown only after Static Forms confirms the submission.
 */
export default function ContactForm({ initialPathway = "b2b", initialProduct = null, initialCategory = null }) {
  const uid = useId();
  const id = (name) => `${uid}-${name}`;
  const formRef = useRef(null);
  const successRef = useRef(null);

  const [pathway, setPathway] = useState(initialPathway);
  const [enquiryType, setEnquiryType] = useState(() =>
    initialProduct
      ? initialPathway === "b2b"
        ? "wholesale"
        : "product"
      : enquiryPathways[initialPathway].types[0].value,
  );
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [sentName, setSentName] = useState("");

  const config = enquiryPathways[pathway];
  const isB2B = pathway === "b2b";
  const submitting = status === "submitting";

  function changePathway(next) {
    setPathway(next);
    const types = enquiryPathways[next].types;
    if (!types.some((t) => t.value === enquiryType)) setEnquiryType(types[0].value);
    if (attempted) setErrors(validate(new FormData(formRef.current), next));
  }

  function describedBy(name, hint = false) {
    return [hint && `${id(name)}-hint`, errors[name] && `${id(name)}-error`].filter(Boolean).join(" ") || undefined;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data, pathway);
    setAttempted(true);
    setErrors(found);
    setServerError("");

    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    const apiKey = getStaticFormsKey();
    if (!apiKey) {
      setStatus("error");
      setServerError("Our enquiry form isn’t connected yet, so your message could not be sent.");
      return;
    }

    // Shape the submission for a readable email. Static Forms lists every
    // field by its name; `email` also becomes the reply-to address.
    const typeLabel = config.types.find((t) => t.value === enquiryType)?.label ?? enquiryType;
    const chosen = data.getAll("products");
    const text = (name) => data.get(name)?.toString().trim() ?? "";
    const fields = {
      subject: `New ${config.label.toLowerCase()}: ${typeLabel}`,
      enquiryPathway: config.label,
      enquiryType: typeLabel,
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      ...(isB2B && { company: text("company"), businessType: text("businessType"), quantity: text("quantity") }),
      location: text("location"),
      products: chosen.length ? chosen.join(", ") : "Not specified",
      otherProducts: text("otherProducts"),
      message: text("message"),
    };
    // Drop empty optional fields.
    for (const [key, value] of Object.entries(fields)) if (!value) delete fields[key];
    // The honeypot must always be sent, even when empty.
    fields.honeypot = data.get("honeypot")?.toString() ?? "";

    setStatus("submitting");
    const result = await submitToStaticForms(apiKey, fields);

    if (result.ok) {
      // GA4 recommended event for a submitted enquiry (no personal data is sent).
      trackEvent("generate_lead", { enquiry_pathway: pathway, enquiry_type: enquiryType });
      setSentName(data.get("name")?.toString().trim().split(" ")[0] ?? "");
      setStatus("success");
      form.reset();
      requestAnimationFrame(() => successRef.current?.focus());
    } else {
      setStatus("error");
      setServerError(result.message);
    }
  }

  function startOver() {
    setStatus("idle");
    setErrors({});
    setAttempted(false);
    setServerError("");
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-sm border border-line bg-cream p-8 text-center sm:p-12">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-12 text-olive" strokeWidth={1.25} />
        <h2 ref={successRef} tabIndex={-1} className="mt-5 text-4xl focus:outline-none">
          Thank you{sentName ? `, ${sentName}` : ""}.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
          Your enquiry has been sent. We’ll read it carefully and get back to you by email.
        </p>
        <button type="button" onClick={startOver} className={buttonClasses({ variant: "secondary", className: "mt-8" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      onChange={(e) => {
        // Pathway radios re-validate in changePathway() with the *new* pathway.
        if (attempted && e.target.name !== "pathway") setErrors(validate(new FormData(formRef.current), pathway));
      }}
      aria-busy={submitting}
      className="space-y-8"
    >
      {/* Pathway */}
      <fieldset>
        <legend className="font-display text-2xl text-ink">What kind of enquiry is this?</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Object.values(enquiryPathways).map((p) => (
            <label
              key={p.value}
              className="relative flex cursor-pointer gap-3 rounded-sm border border-line bg-cream p-5 transition-colors hover:border-ink-soft/60 has-[:checked]:border-chilli has-[:checked]:bg-chilli/[0.04] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-chilli"
            >
              <input
                type="radio"
                name="pathway"
                value={p.value}
                checked={pathway === p.value}
                onChange={() => changePathway(p.value)}
                className="mt-1 size-4 shrink-0 accent-chilli focus-visible:outline-none"
              />
              <span>
                <span className="block font-medium text-ink">{p.label}</span>
                <span className="mt-1 block text-sm text-ink-soft">{p.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="text-sm text-ink-soft">
        Fields marked <span className="text-chilli">*</span> are required.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("type")} label="Enquiry type" required>
          <select
            id={id("type")}
            name="enquiryTypeValue"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className={inputClass(false)}
          >
            {config.types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field id={id("email")} label="Email address" required error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={inputClass(errors.email)}
          />
        </Field>

        <Field id={id("phone")} label="Phone / WhatsApp" error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={inputClass(errors.phone)}
          />
        </Field>

        {isB2B && (
          <>
            <Field id={id("company")} label="Company / business name" required error={errors.company}>
              <input
                id={id("company")}
                name="company"
                type="text"
                autoComplete="organization"
                aria-required="true"
                aria-invalid={!!errors.company}
                aria-describedby={describedBy("company")}
                className={inputClass(errors.company)}
              />
            </Field>

            <Field id={id("businessType")} label="Type of business">
              <select id={id("businessType")} name="businessType" defaultValue="" className={inputClass(false)}>
                <option value="">Select…</option>
                {businessTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          </>
        )}

        <Field id={id("location")} label="City / country">
          <input id={id("location")} name="location" type="text" autoComplete="address-level2" className={inputClass(false)} />
        </Field>

        {isB2B && (
          <Field id={id("quantity")} label="Estimated quantity" hint="e.g. 500 kg per month, or one 20 ft container">
            <input id={id("quantity")} name="quantity" type="text" aria-describedby={describedBy("quantity", true)} className={inputClass(false)} />
          </Field>
        )}
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-ink">
          Products you’re interested in <span className="font-normal text-ink-soft">(optional)</span>
        </legend>
        <p className="mt-1 text-sm text-ink-soft">
          Choose any that apply. You’re not limited to these: describe anything else below.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {productChoices.map((c) => (
            <label key={c.key} className={productPillClass}>
              <input
                type="checkbox"
                name="products"
                value={c.value}
                defaultChecked={(c.product && c.product === initialProduct) || (c.category && c.category === initialCategory)}
                className="size-4 accent-chilli focus-visible:outline-none"
              />
              {c.label}
            </label>
          ))}
        </div>

        <div className="mt-6">
          <Field
            id={id("otherProducts")}
            label="Other products or requirements"
            hint="Looking for something not listed, including other food or non-food products? Tell us what it is and we’ll let you know whether we can source it."
          >
            <input
              id={id("otherProducts")}
              name="otherProducts"
              type="text"
              maxLength={300}
              placeholder="Product name, grade or specification"
              aria-describedby={describedBy("otherProducts", true)}
              className={inputClass(false)}
            />
          </Field>
        </div>
      </fieldset>

      <Field id={id("message")} label="Your message" required error={errors.message}>
        <textarea
          id={id("message")}
          name="message"
          rows={6}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          placeholder={
            isB2B
              ? "Tell us about your requirements: products, specification, quantities, packaging, destination and timelines."
              : "How can we help?"
          }
          className={inputClass(errors.message)}
        />
      </Field>

      {/* Spam honeypot (Static Forms checks any field named "honeypot"): hidden from people, filled in by bots */}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this field empty
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-sm border border-chilli/40 bg-chilli/[0.05] p-5 text-ink">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-chilli" strokeWidth={1.75} />
          <div>
            <p className="font-medium text-chilli">Your enquiry was not sent.</p>
            <p className="mt-1 text-ink-soft">{serverError}</p>
            {site.contact.email && (
              <p className="mt-2 text-ink-soft">
                You can also email us at{" "}
                <a href={`mailto:${site.contact.email}`} className="text-chilli underline underline-offset-4">
                  {site.contact.email}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* aria-disabled (not disabled) keeps keyboard focus on the button while
            sending; handleSubmit ignores repeat submissions. */}
        <button
          type="submit"
          aria-disabled={submitting}
          className={buttonClasses({ size: "lg", className: "sm:min-w-56 aria-disabled:cursor-wait aria-disabled:opacity-70" })}
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" strokeWidth={2} />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>Send enquiry</span>
              <Send aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </>
          )}
        </button>
        <p className="text-sm text-ink-soft">We only use your details to respond to this enquiry.</p>
      </div>
      <p aria-live="polite" className="sr-only">
        {submitting ? "Sending your enquiry…" : ""}
      </p>
    </form>
  );
}
