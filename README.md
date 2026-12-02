# The Closing Company

Marketing site for The Closing Company — a San Juan, Puerto Rico law practice
devoted to real estate transactions. Single page, statically generated.

Live at <https://theclosingcompany.legal>.

## Stack

- **Next.js 15** (pages router) with React 19 and TypeScript
- **Tailwind CSS** for styling, with the design tokens in `tailwind.config.js`
- **EmailJS** for the contact form — no backend, no database
- **sharp** for the build-time image pipeline

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script                    | What it does                                |
| ------------------------- | ------------------------------------------- |
| `npm run dev`             | Development server                          |
| `npm run build`           | Production build                            |
| `npm run lint`            | ESLint via `next lint`                      |
| `npm run format`          | Prettier over the repo                      |
| `npm run optimize:images` | Rebuild the portraits, OG card and icon set |

## Editing the content

Almost all copy lives in two files, so text changes need no component edits:

- **`src/content/site.ts`** — firm name, address, email, phone, social links,
  hero copy, the attorney section, the process steps and the legal disclaimer.
- **`src/content/services.ts`** — the six closing services, their descriptions
  and icons. This list also feeds the contact form's category dropdown and the
  `knowsAbout` field in the page's structured data.

Two fields are intentionally left blank and hide their own UI until filled in:

- `site.phone` — set it and the number appears automatically in the header,
  hero, contact list, footer and structured data.
- `site.hours` — set it and an Hours row appears in the contact list.

`attorney.name` is currently just `Jhansel`; replace it with the full name as
it should appear publicly and it updates the photo caption and both image
alt texts.

## Images

The source portraits in `public/images/jhanselProfile1` are 2736×4104 camera
files of 3–5 MB each and are never served directly. `npm run optimize:images`
crops and converts them into `public/images/optimized`, and also builds
`og.jpg`, `icon.svg`, `favicon.ico`, `apple-touch-icon.png` and `icon-512.png`
from the keyhole mark. Re-run it after swapping a source photo; the crop
offsets are the `top` values in `scripts/optimize-images.mjs`.

## Contact form

The form posts straight to EmailJS from the browser. It needs three values:

```
NEXT_PUBLIC_SERVICE_ID
NEXT_PUBLIC_TEMPLATE_ID
NEXT_PUBLIC_PUBLIC_ID
```

They live in `.env` (committed) and are documented in `.env.example`. All three
are inlined into the client bundle at build time and are public by design —
EmailJS expects the browser to hold them. The account's **private** key is a
real secret, is not used here, and must never be added as a `NEXT_PUBLIC_`
variable.

If any of the three is missing the form does not fail silently: it skips the
network call and shows a message pointing visitors at the firm's email address.

## Deployment

Deployed on Vercel from `main`. `engines.node` in `package.json` is set to
`>=22.0.0`, which is what Vercel reads to pick a build runtime — it overrides
whatever Node version the Vercel project settings have pinned.
