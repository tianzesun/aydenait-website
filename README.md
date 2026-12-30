# AydenAIT Website

Company website for [AydenAIT Solutions](https://www.aydenait.com), a Toronto software company and the maker of Hey Markham. It has Home, About, For municipalities (how Hey Markham is sold, and the pilot request form), Careers and the policy pages. The product itself is on its own site, [heymarkham.aydenait.com](https://heymarkham.aydenait.com) (the HeyMarkham-website repo), for residents.

Built with React 19, TypeScript, Vite and Tailwind CSS, prerendered to static HTML and deployed on Vercel. Two Vercel functions send the pilot request form (`api/contact.ts`) and job applications (`api/apply.ts`).

## Getting started

Requires Node.js 20.19 or later (needed by Vite 7).

```bash
npm ci            # install dependencies from the lockfile
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the built site locally
npm run lint      # run ESLint
npm test          # run the tests (tests/)
```

## Project structure

```
src/
  pages/            One file per route (Home, About, Municipalities, Careers, Privacy, Terms, Security, Accessibility, NotFound)
  components/       Navbar, Footer, SEO, StructuredData, LegalPage (layout for the policy pages) and other shared parts
  data/projects.ts  Hey Markham's facts and screens, and its links (heyMarkhamLinks)
  data/businessModel.ts  How Hey Markham is sold (the Municipalities page)
  data/careers.ts   Open roles
api/
  contact.ts        Pilot requests, sent by email
  apply.ts          Job applications: stored in private Vercel Blob, emailed with the résumé
  lib/              Helpers (head tags, product helpers)
public/             Static assets: logo, og-image.png, robots.txt, sitemap.xml
docs/nda/           NDA templates (not part of the website)
```

Routes are defined in `src/App.tsx`. Old URLs redirect in `vercel.json`: `/products/hey-markham` to the Hey Markham site, `/contact` to the pilot form, the rest to Home or About.

## Common edits

- **Team:** add people to `src/data/team.ts` (photos in `public/team/`). The About page's "Our Team" section stays hidden until the list has entries. Only add people who have agreed to appear.
- **Product:** edit `src/data/projects.ts`. Hey Markham's summary, highlights, screens, how it works (`approach`), where people decide (`checkpoint`) and its offer to municipalities (`forOrganizations`) feed Home, About and the closing panel. Links to its site are in `heyMarkhamLinks`. Only publish what has been approved for public use.
- **Page text:** edit the matching file in `src/pages/`.
- **Policy pages** (Privacy, Terms, Security, Accessibility): each section is a `<LegalSection id title>` and the "On this page" list is built from them. Change `updated` to the date of any change to the wording. The security contact in `public/.well-known/security.txt` expires each year; renew its `Expires` date before it passes.
- **Logo and share images:** the logo is `public/logo.svg`. After changing it or the home page headline, run `node scripts/og-images.mjs` (needs Chrome) to regenerate `public/og-image.png` and `public/apple-touch-icon.png`, then commit them.
- **Colours and fonts:** the colour tokens (paper, ink, accent and so on) and the serif heading font are set in `tailwind.config.js`.
- **Search and sharing:** each page sets its title and description through the `SEO` component. Site-wide defaults are in `index.html` and `src/components/SEO.tsx`, and organization details for search engines are in `src/components/StructuredData.tsx`. When you add or rename a page, update `public/sitemap.xml`.

## Form email

Both forms send email from the Google Workspace account in `GMAIL_USER`, through Gmail's SMTP server. Set these in **Vercel → Project → Settings → Environment Variables**, never in the repository, then redeploy:

| Variable | Required | Notes |
|----------|----------|-------|
| `GMAIL_USER` | Yes | The Workspace account that sends the email, e.g. `admin@aydenait.com` |
| `GMAIL_APP_PASSWORD` | Yes | An app password for that account (needs 2-Step Verification). Mark it Sensitive in Vercel |
| `ADMIN_EMAIL` | No | Where pilot requests go; defaults to `admin@aydenait.com` |
| `CAREERS_EMAIL` | No | Where applications go; defaults to `GMAIL_USER` |
| `BLOB_READ_WRITE_TOKEN` | Yes (Careers) | Added by Vercel when a Blob store is connected. Applications are kept 12 months, then deleted |

Without the email variables, the pilot form shows an error with a reference ID (a careers application is still saved). Spam: a hidden honeypot field, plus Vercel Firewall rate-limit rules for `/api/contact` and `/api/apply`.

## Tests

`npm test` runs the Vitest suite in `tests/`:

- `site.test.tsx` renders every page in `public/sitemap.xml` and checks it has a title, canonical URL and heading, that unknown URLs get the 404 page, that product links go to the Hey Markham site, and that no page describes the company as a consultancy or agency. `contact.test.ts`, `apply.test.ts` and `sendContact.test.ts` cover the two forms and their functions.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, the build and `npm audit` on every push and pull request, and Vercel runs the tests before every deploy. A failing test stops the deploy and the previous version stays live.

## Deployment

Vercel builds every push to `main` using `vercel.json`: it runs `npm run build`, publishes `dist/`, and deploys the functions in `api/`. Every route is prerendered to its own HTML file (`scripts/prerender.mjs`); `cleanUrls` serves `/about` from `about.html`, and any other path gets `404.html`.

`vercel.json` also sets the security headers. Before loading any new third-party script, font, image or API, add its source to the Content-Security-Policy there.
