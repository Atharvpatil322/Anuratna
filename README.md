# Anuratna — brand website

Website for Anuratna Global Exports and Imports, an India-based international trading, sourcing, export and import company. Its first product categories are spices (currently ginger, garlic and red chilli powders) and agricultural products. The site is built to take on more categories without a redesign.

Built with Next.js (App Router, JavaScript), Tailwind CSS, Motion and Lucide icons. All pages are statically generated. There is no database or backend: enquiries go to Static Forms, and the storytelling video is hosted on Cloudinary.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

| Command         | Purpose                         |
| --------------- | ------------------------------- |
| `npm run dev`   | Development server              |
| `npm run build` | Production build                |
| `npm start`     | Serve the production build      |
| `npm run lint`  | ESLint                          |

## Configuration

All settings are environment variables (see `.env.example`). Every one is optional: the site builds and runs without them and degrades gracefully. `NEXT_PUBLIC_*` values are baked in at build time, so **rebuild or redeploy after changing them**.

| Variable | What it does when empty |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Falls back to the Vercel URL, or `http://localhost:3000` |
| `NEXT_PUBLIC_STATICFORMS_API_KEY` | The contact form shows a "not connected" error and never fakes success |
| `NEXT_PUBLIC_STORY_VIDEO_URL` | The homepage story section shows a still image |
| `NEXT_PUBLIC_STORY_VIDEO_POSTER` | A poster frame is generated from the Cloudinary video |
| `NEXT_PUBLIC_STORY_VIDEO_CAPTIONS` | The video plays without captions |
| `NEXT_PUBLIC_GA_ID` | Google Analytics is not loaded |
| `GOOGLE_SITE_VERIFICATION` | No Search Console verification tag is added |

### Contact form (Static Forms)

1. Create a free account at [staticforms.dev](https://www.staticforms.dev/register) with the address that should receive enquiries, and verify it.
2. Copy the API key from the dashboard.
3. Set `NEXT_PUBLIC_STATICFORMS_API_KEY` to that value, in `.env.local` and in Vercel → Project → Settings → Environment Variables, then redeploy.
4. Send a test enquiry from the live site and confirm it arrives.

How the form works:
- The form posts JSON to `https://api.staticforms.dev/submit` (see `src/lib/staticforms.js`). The API key is public by design: it can only send submissions.
- The visitor's `email` field becomes the reply-to address, so replying to the notification email answers the visitor.
- A `subject` field such as *New business enquiry: Wholesale / bulk supply* is included. If it shows as a plain field rather than the email subject, set the subject under the form's rules in the dashboard.
- A hidden `honeypot` field filters out simple spam bots.
- The free plan allows 250 submissions every 30 days and one form. Restricting submissions to your domain needs a paid plan (form → Security tab).
- If submissions start failing because a CAPTCHA has been enabled on the form, either turn the CAPTCHA off or add token support to `src/components/contact/ContactForm.jsx`.

### Storytelling video (Cloudinary)

1. Upload the video to your Cloudinary Media Library.
2. Copy its delivery URL, e.g.
   `https://res.cloudinary.com/<cloud-name>/video/upload/v1234567890/anuratna/story.mp4`.
3. Set `NEXT_PUBLIC_STORY_VIDEO_URL` to that URL.
4. Optional:
   - set `NEXT_PUBLIC_STORY_VIDEO_POSTER` to an image URL shown in the player while the video loads (otherwise a frame from about 1 second in is used);
   - set `NEXT_PUBLIC_STORY_VIDEO_CAPTIONS` to a WebVTT `.vtt` captions file. This is recommended if the video has speech.

How the video works:
- Two places on the homepage open the same video player: the hero's **Discover Our Story** button, and the play button over the image in the **Our Story** section (`public/images/story/our-story.webp`, set in `src/content/home.js`).
- Without a video URL, **Discover Our Story** links to the About page and the Our Story image has no play button.
- Cloudinary's `f_auto,q_auto` (automatic format and quality) is added to the URL, unless the URL already carries its own transformations.
- No video data loads with the page. The video downloads when a visitor presses play, and it opens in an accessible modal player.

### Google Analytics and Search Console

- **Analytics (GA4):**
  - Set `NEXT_PUBLIC_GA_ID` to your measurement ID (`G-…`).
  - The script loads only on the production deployment, after the page is interactive, so it doesn't slow rendering.
  - Each successful enquiry is recorded as GA4's recommended `generate_lead` event, with the pathway and enquiry type and no personal data. Mark it as a key event in GA4 to track conversions.
- **Search Console:**
  - Choose the *HTML tag* verification method.
  - Copy the `content` value into `GOOGLE_SITE_VERIFICATION` and redeploy.
  - Then submit `https://<your-domain>/sitemap.xml`.
- **Generated automatically:** `sitemap.xml`, `robots.txt` and `manifest.webmanifest`. New products and journal articles appear in the sitemap without any extra work.

## Editing content

Business content lives in `src/content/`, separate from layout code:

| File | Content |
| --- | --- |
| `site.js` | Brand name, navigation, contact details, social links, `showPlaceholders` |
| `home.js` | Homepage copy |
| `services.js` | Services, how we work, who we work with, why Anuratna (shared by several pages) |
| `products.js` | Product categories, products, uses and specifications |
| `about.js` | About Us copy, founding details |
| `quality.js` | Quality page copy, label details, certifications |
| `journal.js` | Journal articles and recipes |
| `contact.js` | Enquiry types and business types |

**Adding a product category or product:** add an entry to `productCategories` or `products` in `products.js` (each product names its `category`). The products page, homepage, footer, contact form and sitemap update automatically. A category with no products yet appears with an enquiry prompt.

**Missing information is never invented.** Any value Anuratna has not confirmed is `null`, and the page shows a "to be confirmed" marker in its place. To find every gap, search the code for `null` in `src/content/` or for `<Pending`.

Before launch:
- Fill in as many gaps as possible.
- Set `showPlaceholders: false` in `site.js` to hide any markers that remain.

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add the environment variables in Vercel.
4. Deploy.

Only the production deployment is indexable by search engines. Preview deployments are automatically set to `noindex`.
