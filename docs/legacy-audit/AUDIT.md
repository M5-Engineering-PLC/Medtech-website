# Legacy site audit: medtech.co.ke

Date: 2026-12-10

## What this is

A page-by-page review of the old WordPress site, to decide what the new site
removes, improves or keeps. The raw text of each page is in `raw/`.

The text in `raw/` is reference only. It is not approved copy. Website copy
still comes from the MedTech Actual Copy document, as `AGENTS.md` requires.

## How it was collected

- The live site refuses connections on ports 80 and 443, so every page comes
  from the Wayback Machine.
- For each page, the last snapshot before the casino spam was used. Snapshots
  date from January to August 2025. Each raw file names its source URL and
  snapshot timestamp.
- The Wayback index lists about 270 page URLs. 25 are real MedTech pages. The
  rest are spam posts or unused theme-demo pages.
- No casino or betting text was found in the 25 chosen snapshots.

## Remove

| Page | Reason |
|---|---|
| About 200 spam posts | Casino, betting and forex posts in many languages, plus test posts such as `test123123` |
| About 40 theme-demo pages | Portfolio, pricing, legal-billing, home-1 to home-7, my-account, typography, header and footer builders |
| `our-team` | Theme demo only: eight fictional staff, a fictional testimonial, "15+ Countries", a contact button to `localhost`, the typo "Teem" |
| `faqs` | Every question is theme demo text about SEO and web design |
| `blog` | Shows "Nothing Found" |
| `contacts` | Theme demo page. `contact-us` replaces it |
| `east-africa-biodesignq` | Duplicate of `east-africa-biodesign` |
| Shared footer | Seattle address, `engitech@oceanthemes.net`, a US phone number, "Over 10 years ... Engitech ...", "Copyright 2024" |

## Improve

| Page | What to fix |
|---|---|
| `home` | Theme slogans ("Get creative", "Get started today"), gallery images without alt text, `#` links, an empty `tel:` link, the unsourced claim "Over 10 years" |
| `eabapplications` | The heading says the 2025 call is closed, but the text says "open" and shows "Apply now" with an August 2024 deadline. Show the closed state or an interest form, never Apply |
| `medtech-accelerator-programs` | Three "LEARN MORE" buttons link to `#` |
| `about-us` | Project dates end 31 December 2025, which has passed. "Our Philosophy" has no text. Named people need consent |
| `cnc-machining` | Heading and image only. It needs real copy |
| `3d-printing`, `co-working-space`, `design`, `electrical-electronics`, `metalworking` | Images have no alt text. Copy needs an edit |
| `contact-us` | Confirm each contact detail is current |

## Keep, after source checks

| Page | Notes |
|---|---|
| `east-africa-biodesign` | Names Stanford Byers Center for Biodesign, UGHE, University of Rwanda and Kenyatta University. Each partner logo needs permission |
| `newsletter-events` and 8 news posts | A clear record of the 2025 fellowship cohort. Merge the two Dr George Otieno posts. Each person, hospital and figure ("10-month", "four-week", "eight fellows") needs a source and consent |

## Claims to verify before reuse

- "Over 10 years" (home)
- "10 months", "eight fellows", "two teams, four at each location", tuition
  "Fully covered", "modest stipend" (fellowship pages)
- Project period 15 August 2023 to 31 December 2025 (about-us)
- All named people and partner institutions
