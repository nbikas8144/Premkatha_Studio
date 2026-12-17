# Premkatha Studio

Nine responsive Next.js App Router pages with TypeScript, custom CSS, Framer Motion, Swiper, Lucide React and Next Image. This is a local review build. The supplied brief is the source for the services and packages. No original logo, posters, studio photos, videos or contact details were present in the project.

## Run locally

Use Node.js 22 and npm. In a fresh checkout, install the locked dependencies with `npm ci`. Run `npm run dev` and open the local URL printed by Next.js. The draft works without environment variables.

```sh
npm test
npm run typecheck
npm run build
npm run start
```

The production server uses the latest build. Run `npm run format` to format the source.

## Project map

| Location | Purpose |
| --- | --- |
| `app/` | Home, About, Services, Packages, Portfolio, Films, Gallery, Contact and Book, plus metadata routes, favicon and styles |
| `components/` | Shared navigation, footer, sections, motion, lightbox, film player and booking form |
| `lib/studio.ts` | Published copy, services, package prices and benefits |
| `lib/config.ts` | Contact information, release controls, scope and event prices |
| `lib/media.ts` | Photos, logo, album selections and films |
| `lib/enquiry.ts` | Form validation, preselection, message and WhatsApp URL |
| `lib/seo.ts` | Canonical and social metadata and LocalBusiness data |
| `public/preview/` | Illustrative WebP assets generated for this review |
| `public/studio/` | Place approved web-ready studio assets here |
| `tests/` | Node tests run by tsx |

See [reference review](docs/reference.md), [preview assets and generation prompts](docs/preview-assets.md) and [verification notes](docs/verification.md).

## Studio handover and Vercel deployment

1. **Verify the content.** Check the supplied package text against the original posters. Gold is marked Most Popular and Best Value. The five event rates show in local development with a coverage warning. Production hides these prices until the studio confirms the scope. Set `SERVICE_COVERAGE` to `both`, `photography` or `videography` only when that answer applies to all five. If it varies by event, change the per-event rate model in `lib/config.ts` before publishing. The three wedding packages are independent. Ratings, job counts and testimonials have been omitted. Set `SHOW_DEVELOPER_CREDIT=true` only with approval.
2. **Add the original logo and photographs.** Place approved assets in `public/studio/`. Set `logo` in `lib/media.ts` to the public path of the supplied logo. Replace the temporary P monogram in `app/icon.svg` with an approved favicon. Keep each existing photo key and replace its `example(...)` value with a Photo object containing `src`, `alt`, `category` and optional `focus`. Use paths starting with `/studio/`. Only remove the preview flag on approved studio work. Choose three wide hero portraits with the people on the right. Review cover crops on mobile. Remove unused preview files before launch. Keep original posters and private customer material outside `public/`.
3. **Add films.** Populate `films` in `lib/media.ts` using an approved title, one of the listed format names, a poster Photo and either a real `youtubeId` or a public `file` path. The player opens on demand. Use a studio-approved thumbnail. Until then, the films page shows format descriptions without play buttons.
4. **Connect enquiries.** For local testing copy `.env.example` to `.env.local`. Use the studio’s actual international numbers with country code for `STUDIO_PHONE` and `STUDIO_WHATSAPP`. Set public email, address and HTTPS social links where available. Blank values suppress the corresponding links. The form does not save leads or reserve dates. With a number configured, the browser opens a WhatsApp draft containing all eight fields. The visitor sends it manually. Without a number, the form only generates a local copyable draft.
5. **Prepare Vercel.** Import the project repository with the [Next.js preset](https://vercel.com/docs/frameworks/full-stack/nextjs) or run the Vercel CLI from the project root with `npx vercel` for a preview. Use the default Next.js output and `npm run build`. Add the public values from `.env.example` under [Vercel environment variables](https://vercel.com/docs/environment-variables). Rebuild after changing them. Keep indexing off on preview deployments.
6. **Check before launch.** Review all links, compare the package cards, check the contact details and confirm the WhatsApp destination and draft with the owner. Test playback of each real video on mobile and desktop. Open the lightbox and check the keyboard controls. Verify the OG image, logo and hero crops.
7. **Publish on approval.** Connect the approved domain to Vercel. Set `STUDIO_URL` to its full HTTPS origin without a path. Set `ALLOW_INDEXING=true` only in Production. Use the approved production branch or `npx vercel --prod`. With no domain, canonical links are withheld and the sitemap is empty. With indexing off, the site emits noindex and disallows crawling. Supply the real address for complete local business data. Check the deployed `/robots.txt`, `/sitemap.xml` and canonical URLs. Set `GOOGLE_SITE_VERIFICATION` to the verification meta content if using that option, verify the property, then [submit the sitemap in Search Console](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

Only publish studio imagery cleared for public use. Do not commit .env.local or add credentials to public files.
