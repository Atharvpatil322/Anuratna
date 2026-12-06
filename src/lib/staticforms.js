/**
 * Static Forms submission (no backend required). https://www.staticforms.dev
 * Configure NEXT_PUBLIC_STATICFORMS_API_KEY with the API key from the Static
 * Forms dashboard. The key is public by design: it can only send submissions
 * to your form, not read them or change settings.
 */
const ENDPOINT = "https://api.staticforms.dev/submit";
// Only reject obvious mistakes (empty, contains spaces); key formats vary.
const KEY_PATTERN = /^\S{6,512}$/;

export function getStaticFormsKey() {
  const key = process.env.NEXT_PUBLIC_STATICFORMS_API_KEY?.trim() ?? "";
  return KEY_PATTERN.test(key) ? key : null;
}

const STATUS_MESSAGES = {
  403: "This form isn’t accepting submissions from this website right now. Please email us instead.",
  429: "We’re receiving a lot of enquiries at the moment. Please try again in a few minutes.",
};

/**
 * Sends the fields as JSON (multipart is reserved for file uploads, which the
 * free plan does not include). Resolves { ok: true } only when Static Forms
 * confirms receipt: HTTP 2xx and no `success: false` in the body. Any other
 * outcome resolves { ok: false, message }.
 */
export async function submitToStaticForms(apiKey, fields) {
  let res;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, apiKey }),
    });
  } catch {
    return { ok: false, message: "We couldn’t reach our server. Please check your connection and try again." };
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // Non-JSON body: judge by the status code alone.
  }

  if (res.ok && data?.success !== false) return { ok: true };

  const serverText = [data?.error, data?.message].find((v) => typeof v === "string" && v.trim());
  const message =
    STATUS_MESSAGES[res.status] || serverText || "Something went wrong while sending your enquiry. Please try again.";
  return { ok: false, message };
}
