# MedTech website: tools and resources checklist

Date: 2026-12-04
Status: to collect. Each line names who should supply it. Prices were read on
2026-12-04 and are in US dollars; check them again before paying.

Most of the tooling already exists: cdie.co.ke is M5's own build
(M5-Engineering-PLC/CDIE) and runs on the M5 Vercel team. The MedTech site
reuses that code pattern, so the main things to collect are access, content
and photographs.

## 1. Accounts and access

| Done | Item | Why | Who | Cost |
|---|---|---|---|---|
| [ ] | GitHub repository `M5-Engineering-PLC/medtech-website` (private) | Where the team works. Claude could not create it: the Claude GitHub App has no permission to create organisation repositories | nenemwaniki (org owner) | Free |
| [ ] | Vercel project in the M5 team, linked to the repository | Hosting, preview per pull request, image optimiser, analytics. CDIE already runs here | nenemwaniki | Pro: $20 per developer seat a month. Viewer seats free |
| [ ] | Control of the medtech.co.ke DNS (registrar or KENIC agent login) | Point the domain at Vercel and retire the WordPress host | MedTech programme lead | Existing |
| [ ] | List of any email on medtech.co.ke (MX records) | The DNS change must not break email | Whoever pays for the current hosting | None |
| [ ] | Access to the current WordPress hosting panel | Take an evidence backup, then shut it down after cut-over | MedTech programme lead | Existing |
| [ ] | Google Search Console ownership of medtech.co.ke | Remove the spam URLs, ask for a security review, submit the new sitemap | MedTech programme lead | Free |
| [ ] | A MedTech-owned Google Drive folder | Holds the content sheet, copy document, photo originals and consent forms | MedTech programme lead | Existing |
| [ ] | Google Cloud service account with the Sheets API on | The site and the admin dashboard read and write the content sheet | Repository admin | Free |
| [ ] | Contact-form route: Resend API key and verified medtech.co.ke domain | The enquiry form sends to the team inbox | Owner of the Resend account | Free |
| [ ] | LinkedIn page admin (optional) | News and events band, as on CDIE | Communications lead | Free |

## 2. Content the team must supply

| Done | Item | Notes |
|---|---|---|
| [ ] | Dashboard figures: people trained, prototypes built, cohorts run, partners | One number per line in the Figures tab, each with its source (register, report) and an as-of date. No source, no figure |
| [ ] | Current open call, or "register interest" wording | Replaces the closed 2025 call |
| [ ] | Approved copy for every page | One Actual Copy document, as CDIE has. Present tense, no grant-proposal wording |
| [ ] | Team and mentor list: name, role, photo | Signed photo consent for each person |
| [ ] | Cohort list and prototype list | Only what the team confirms. Short captions |
| [ ] | Partner logos as SVG or large PNG | With each partner's permission to show it |
| [ ] | MedTech logo as SVG, plus colours if there is a brand guide | If none exists, a brand pass is a separate task |
| [ ] | Facility list: room, equipment make and model, who can use it, how to book | Feeds the facility pages and the 3D tour labels |
| [ ] | One name for the programme | MedTech Accelerator, Medtech Accelerator EA and Medtech are all in use today |
| [ ] | Decision on how MedTech and CDIE relate | Open since the review. It decides the navigation and whether the 3D tour can reuse CDIE rooms |

## 3. Photo session

| Done | Item | Notes |
|---|---|---|
| [ ] | Photographer booked | Ask for a quote for one day at the facility. Local Nairobi rates were not checked |
| [ ] | Shot list | Each facility room wide and close; people at work on each machine; one hero image per page in landscape; team portraits on a plain background; prototypes on a neutral table; one 1200 x 630 crop for share cards |
| [ ] | Consent forms | Signed by every person who can be recognised |
| [ ] | Delivery format | Full-size JPEG originals to Drive; a 2400 px long-edge JPEG set for the site. The site makes WebP and AVIF itself |
| [ ] | Captions | What, who and when for every picture used |

## 4. 3D tour inputs

The CDIE tour is not a bought service. It is a Three.js room model written in
the repository (`components/studio/` in CDIE), built from a floor plan, room
videos and equipment photos, with a guided camera, a 3D or photographs toggle
and deep links per capability. It has no subscription and no external host.

| Done | Item | Notes |
|---|---|---|
| [ ] | Floor plan of each room, with measurements | CDIE had no measurements and labels its model "illustrative layout". Measuring gives a better result |
| [ ] | One slow walk-through video per room | Phone video is enough |
| [ ] | Photos of each machine with its label visible | Make and model for the labels |
| [ ] | Which station sits where | Position comes from the plan, never from free space in the model |

Alternative if the team wants a photo-real walk-through instead of a model:

| Option | What you need | Cost read on 2026-12-04 |
|---|---|---|
| 360 photo tour on Kuula | A consumer 360 camera (Insta360 X4 about $499) and a Kuula plan | Kuula Pro $20 a month, Business $36 a month |
| Matterport scan | A Matterport camera (Pro3 $1,995 plus subscription in the Pro3 Plus package) or an agency scan | Professional plan billed yearly; price not shown on the page read |
| Agency shoot | A local virtual tour provider | $499 to $2,500 for a small commercial space (Panoee guide, May 2026) |

## 5. Tools the build uses (no purchase needed)

- Next.js 16, React 19, TypeScript, Tailwind CSS v4, as on CDIE.
- Three.js for the tour; GSAP and Lenis for motion, as on CDIE.
- `next/image` for resizing and WebP or AVIF on every image.
- `next/font` so fonts are served from the site, not from Google.
- Vercel Web Analytics and Speed Insights: visitor numbers and real mobile speed.
  Free tier 50,000 analytics events and 10,000 Speed Insights events a month.
- GitHub Actions for CI and the content sync.
- Checking share previews: LinkedIn Post Inspector, the Facebook Sharing
  Debugger (WhatsApp reads the same tags), Google Rich Results Test.

## 6. Running costs, first estimate

| Item | Monthly | One-off |
|---|---|---|
| Vercel Pro, one developer seat | $20 | |
| Domain renewal | Existing | |
| Photographer | | Quote needed |
| 360 camera and Kuula, only if chosen | $20 | About $499 |

Sources: vercel.com/pricing, vercel.com/docs/plans/hobby, matterport.com/plans,
capterra.com Kuula pricing, panoee.com/virtual-tour-cost, all read 2026-12-04.
