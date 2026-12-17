# 4X Agency — Completion Checklist

Last full review: 11 Dec 2026. Every check below was run in the browser on a local preview.

Key: ✅ complete · 🟡 built, waiting on your content (clearly labelled "to be added / to be announced") · ⬜ not started

---

## Pages (19)

| Page | File | Status | Still needs from you |
|---|---|---|---|
| Home | `index.html` | ✅ hero (unchanged), intro, services overview, why us, process, courses, team, CTA, contact form · 🟡 featured projects, testimonials, team photos | Projects, testimonials, team photos |
| About Us | `about.html` | ✅ founder story & vision, Hafsa's photo, team · 🟡 team photos & bios | 4 team photos + short bios |
| Our Services | `services.html` | ✅ all 8 services: description, what's included, tools, aims, Get started button | — |
| Courses & Learning | `courses.html` | ✅ 5 course cards, how courses work, FAQ, course inquiry form | Student testimonials (section stays hidden until added) |
| Digital Marketing | `courses/digital-marketing.html` | ✅ intro, topics, 5-module curriculum, outcomes, audience, skills, FAQ, enroll button · 🟡 course details | Duration, format, schedule, fee, certificate, instructor |
| E-commerce & Online Business | `courses/ecommerce.html` | ✅ same structure, 5 modules · 🟡 course details | Same as above |
| Personal Branding (course) | `courses/personal-branding.html` | ✅ same structure, 5 modules · 🟡 course details | Same as above |
| Content Creation & Storytelling | `courses/content-storytelling.html` | ✅ same structure, 4 modules · 🟡 course details | Same as above |
| Personal Branding (service) | `personal-branding.html` | ✅ who it's for, 9 ways we help, 5-step process, CTA | — |
| Portfolio | `portfolio.html` | ✅ 5 case studies (real estate, skincare, clothing, tech, cosmetics): 6 steps, charts from real results, compact source screenshots with no names or dates. Live 18 Dec 2026 | More approved client projects |
| Our Process | `process.html` | ✅ 5-step animated timeline | — |
| Tools & Technologies | `tools.html` | ✅ 12 tools in 4 groups (9 logos, initials for Canva, Photoshop, CapCut) | Optional: logo files for those 3 |
| Why Choose Us | `why-us.html` | ✅ all 8 reasons | — |
| Results & Achievements | `results.html` | ✅ "At a glance" facts, highlights · 🟡 5 number slots | Real numbers |

| Consultation | `consultation.html` | ✅ 2 packages (30 min PKR 2,000 · 60 min PKR 3,000), booking form, EasyPaisa & Bank Alfalah cards with copy buttons, screenshot upload, pending-verification flow · 🟡 bookings backend | Connect the Google Sheet backend (see `4x-agency-booking-backend/SETUP.md`) |
| Contact Us | `contact.html` | ✅ form (name, email, phone, service, message) · 🟡 contact details | Email, phone, socials, form service |
| Footer (every page) | `site.js` | ✅ logo, description, tagline, links, services, courses, copyright · 🟡 contact & socials | Email, Facebook |

## Features

- ✅ Menu bar on every page + full-screen menu with all 13 pages (opens, closes with Esc, locks scrolling)
- ✅ No "Coming soon" labels anywhere; all 47 internal links checked and working
- ✅ Every page has its own search title and description
- ✅ "Get started" / "Enquire" buttons open the Contact form with the right service already selected
- ✅ Forms: validation, any valid email address (Gmail-only rule removed 13 Dec 2026), loading ("Sending…") and error states, and an honest "not sent" message until a form service is connected
- ✅ Motion on every page: word-by-word headings, scroll reveals, cards that rise into place, scroll-lit text, cursor glow, magnetic buttons, tilt, timeline that fills as you scroll, animated accordions, page transitions, hiding menu bar, scroll progress bar
- ✅ Respects "reduce motion" settings
- ✅ Mobile (375 px): no page is wider than the screen on any of the 18 pages
- ✅ Existing features kept: hero, dot wave, founder photo, all earlier animations

## Still needed from you (asked one at a time)

1. ➖ Contact email: none for now, hidden everywhere (18 Dec 2026)
2. ✅ Phone number: +92 302 4646313 (added 18 Dec 2026)
3. ⏳ Facebook URL (Instagram added; no LinkedIn profile, so LinkedIn is not shown)
4. ✅ Form service: FormSubmit connected and activated (13 Dec 2026) for all 4 forms; a test booking arrived with the screenshot attached. Optional: replace the address in `site.js` with FormSubmit's random string to hide it from spam bots.
4b. ✅ Bookings go through FormSubmit too, with the payment screenshot attached (Google Sheet backend in `4x-agency-booking-backend/` is now optional, not used).
5. ⏳ Team photos and short bios
6. ⏳ Course details: duration, format, schedule, fee, certificate, instructor (per course)
7. ⏳ Approved client projects as case studies (brand, category, objective, strategy, execution, actual results, screenshots/proofs)
8. ➖ Content & Creative page retired (18 Dec 2026): its services were removed
9. ⏳ Real numbers for Results
10. ➖ Client testimonials section and page removed (18 Dec 2026, at your request). Student testimonials on the Courses page stay hidden until real ones are added
11. ✅ Official logo: browser-tab favicon (transparent ICO + PNG) and Apple/Android home-screen icons (white background). Header and footer show the logo mark: the original in light mode (`images/brand/4x-logo-mark.png`), and in dark mode a reversed version with the black parts in white and the wine X unchanged (`images/brand/4x-logo-mark-reversed.png`, approved 13 Dec 2026). Original kept at `images/4x-logo-original.webp`.

- ✅ Instagram: https://www.instagram.com/4xagency.co/ (13 Dec 2026)
- Team cards show initials, name and role only; a photo or bio appears automatically once added in `content.js` (`TEAM`).

## Where to edit

- **Consultation prices & payment details:** `content.js` (`PACKAGES`, `PAYMENT_METHODS`) and `PACKAGES` in `4x-agency-booking-backend/Code.gs` top of `site.js` (`SITE_CONFIG`)
- **All services, courses, process, tools, team, projects, testimonials, numbers:** `content.js`
- **Images:** put them in `images/` and reference them in `content.js`

## Publishing (Netlify serves the `docs/` folder from `main`; each push costs 15 of 300 monthly free credits)

Edit the source files as usual, then rebuild and push. Changes reach the live site only after this:

```powershell
powershell -ExecutionPolicy Bypass -File build\build.ps1
```

The build opens every page in headless Edge and saves the finished HTML into `docs/` (readable by search engines and AI crawlers without JavaScript), compiles the styles into `docs/assets/site.css`, and writes `sitemap.xml`, `robots.txt` and `llms.txt`. `seo.js` adds the canonical link, link-preview tags and schema.org data during the build, from the content in `content.js`. Never edit files inside `docs/`: the next build replaces them.

- **Domain:** change `siteUrl` at the top of `site.js`, then rebuild.
- **Images:** `build/make-images.ps1` makes the founder JPEG and the 1200×630 share image (`build/share-image.html`).

## Before going live

- ✅ Compiled CSS instead of the Tailwind CDN script (13 Dec 2026)
- ✅ Founder photo compressed (354 KB PNG → 41 KB JPEG)
- ✅ Form service connected (FormSubmit)
- ✅ Schema markup, canonical links, link previews, sitemap, robots.txt, llms.txt, 404 page
- ⬜ Verify the site in Google Search Console and Bing Webmaster Tools, then submit `sitemap.xml`
- ✅ Service area: Worldwide (`areaServed` in `site.js`)
