# Thissa Ananda Gems

Next.js (App Router) + React + TypeScript + CSS Modules, converted from the Figma file
"Thissa Ananda Gems - UI Design" (Home, About Us, Mining, Contact Us).

## Run it

```bash
npm install
npm run fetch-assets   # downloads the images/icons from Figma into public/images
npm run dev            # http://localhost:3000
```

`npm run fetch-assets` reads `scripts/assets.json` (74 files). The Figma links in it expire 7 days
after export. If they have expired, re-export the assets from Figma and drop them into
`public/images/` using the same paths as the keys in `assets.json` (for example `home/hero-banner.png`).

## Structure

- `app/` routes: `/`, `/about`, `/mining`, `/contact`
- `components/` shared Header, Footer, SectionHeading, Button, PageBanner, LocationCard, LocationTabs, ContactSection, ContactForm
- `components/home/` Home page sections
- `data/site.ts` phone, email, address, nav links, social links (edit contact details here)
- `data/gem.ts` generated layer data for the faceted gem illustration

## Things to finish

- Contact form opens the visitor's email app (mailto). Swap `handleSubmit` in `components/ContactForm.tsx` for a real API call.
- The inquiry dropdown options are placeholders (the design shows it empty).
- "Location 2" tab is selectable but has no content in the design.
- Social links in `data/site.ts` are `#`; "Get Directions" uses a generic Google Maps search link.
- Footer address is the London address from the design.
- The gem's per-facet colour animation from Figma is not reproduced (static facets). Map-pin bounce and ripple are.
