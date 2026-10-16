# Balitrees Retreats — Next.js

Next.js (App Router) version of the static site in the parent folder. Same design, same CSS, same images; exported as plain static HTML.

## Run

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # preview out/
```

## Where things live

```
app/layout.tsx              <head>, header, footer, modals — shared by every page
app/page.tsx                home page
app/<route>/page.tsx        one folder per page (about, rooms, retreats, ...), each with its own title/description
components/Header.tsx       top bar, logo, navigation, mobile menu, Retreats dropdown
components/Footer.tsx       footer + floating WhatsApp button
components/SiteScripts.tsx  scroll reveal, video modal, photo lightbox, enquiry forms
components/Img.tsx          <Img name="feature" alt="..." /> — responsive image from public/assets/img
components/IconSprite.tsx   SVG icons, used as <svg><use href="#i-arrow" /></svg>
lib/site.ts                 phone, email, address, social links
app/styles/                 tokens.css (colours, fonts, spacing) and main.css (layout, components)
public/assets/              images and fonts
```

Pages are now edited directly as `.tsx`. `scripts/convert.py` (`npm run convert`) regenerated them from the old `../src/pages/*.html` once; running it again overwrites any edits made in `app/`.

Adding a picture: put `name.webp` (and optionally an 800px `name-sm.webp`) in `public/assets/img/`, add its `[width, height]` to `lib/image-sizes.json` (and the name to `lib/image-small.json` if it has a `-sm` version), then use `<Img name="name" alt="..." />`.

Interactive bits are driven by attributes in the page markup, as before: `data-video="<YouTube id>"` opens the video modal, `data-lightbox="/assets/img/x.webp"` opens the photo viewer, `className="reveal"` fades in on scroll, and `<form data-enquiry>` gets validation + email sending.

## Forms

There is no server, so each form opens the visitor's email app addressed to balitrees2@gmail.com. To receive submissions directly, create a form endpoint (e.g. Formspree) and set `data-endpoint="..."` on the form in its page file.

## Deploy

Upload the contents of `out/` to any static host, or connect the folder to Vercel/Netlify (build command `npm run build`, output directory `out`). URLs are clean: `/about/`, `/retreats/#enquiry`, etc.

`scripts/fix-export.mjs` runs after every build to work around a Next 16.4 static-export naming bug for prefetch files; without it, link prefetching 404s on plain static hosts.
