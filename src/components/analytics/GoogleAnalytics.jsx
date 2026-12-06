import Script from "next/script";

/**
 * Google Analytics 4 via gtag.js, loaded after the page is interactive so it
 * never delays rendering. Rendered only when a valid ID is configured on the
 * production deployment (see lib/analytics.js).
 */
export default function GoogleAnalytics({ id }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
