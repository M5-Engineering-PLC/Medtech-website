# MedTech website: credentials and secrets checklist

Status: checklist. No value in this file is a secret. Every value is set in
Vercel or in GitHub, never committed. Adapted from the CDIE checklist.

## Where secrets live

| Place | Holds | Who sets it |
|---|---|---|
| Vercel project, Environment Variables | The two admin sign-in values, and anything not set in the dashboard | The deployer, with the owner of each account |
| The dashboard, `/admin/integrations` | The Resend key, the two contact-form addresses and the analytics token, encrypted in the project's private Blob store | The central admin |
| GitHub repository, Settings, Secrets and variables, Actions | The Google values and `CMS_PUSH_TOKEN` for the sync workflow | A repository admin |
| `.env.local` on a developer machine | Any of the above, for a dev server. Git-ignored. | Each developer |

## The checklist

| Go-live | Name | Unlocks | Owner |
|---|---|---|---|
| Yes | `VERCEL_TOKEN` (GitHub Actions secret) | The Vercel deploy workflow: a preview per pull request, production on main. Make it at vercel.com/account/tokens, scoped to the nenemwaniki's projects team | nenemwaniki |
| Yes | `NEXT_PUBLIC_SITE_URL` | Canonical links, share cards, robots, sitemap | Deployer |
| No | `GOOGLE_SITE_VERIFICATION` | Google Search Console ownership check. Not a secret; paste the content of the HTML tag Search Console gives | Owner of the Search Console property |
| Yes | `ADMIN_PASSWORD` (at least 12 characters) | Sign-in on `/admin`. Without it nobody gets in | MedTech programme lead |
| Yes | `ADMIN_SECRET` (at least 32 random characters) | Signs sessions and encrypts the saved keys. Changing it means pasting the keys again | Deployer |
| Yes | A private Vercel Blob store connected to the project | Where the dashboard saves. Adds `BLOB_STORE_ID` by itself | Deployer |
| Yes | One contact-form provider | The contact form sends | Owner of the receiving inbox |
| Yes | `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` | Dashboard figures and content come from the sheet | Owner of the MedTech Drive folder |
| No | `GITHUB_TOKEN`, `CMS_PUSH_TOKEN` | Instant snapshot sync after a dashboard save | Repository admin |
| No | A Vercel access token and the project ID, pasted in the dashboard (or `VERCEL_ANALYTICS_*`) | Visitor counts inside the admin overview | Deployer |

## Rules

- No secret is ever committed. `.env.local` and `.data` are git-ignored.
- One named owner per credential, so rotation has a person.
- Rotate `ADMIN_PASSWORD` when anyone with it leaves the team.
- Every password of the old WordPress install, its hosting panel, FTP and
  database is treated as compromised. None is reused here.
- The Google sheet and service account live in a MedTech-owned Drive, not a
  personal account, so they outlive any one person.

## Switching the dashboard on

1. Vercel, project `medtech-website`, Storage, create a Blob store with access Private, and connect it to the project.
2. Settings, Environment Variables: add `ADMIN_PASSWORD` and `ADMIN_SECRET` for Production. A random secret: `openssl rand -base64 32`.
3. Analytics tab: enable Web Analytics.
4. Redeploy.
5. Open `/admin`, sign in, open Integrations, paste each key, save, and press its test button.

Blob is free on the Hobby plan within 1 GB of storage, 10,000 reads and 2,000 writes a month. Past that, Vercel stops Blob access for up to 30 days instead of charging. The contact form then falls back to the environment variables, and nobody can save in the dashboard until access returns.

## Contact form email (Resend)

The contact form posts to `/api/enquiry`, which sends through Resend from the server. The site builds the email; replying to it answers the visitor. Setup:

1. In Resend, add the domain `medtech.co.ke` and copy its DNS records into Truehost (see `docs/DOMAIN_TRANSFER.md`, section 5).
2. In Resend, create an API key with sending access for that domain only.
3. Save it in `/admin/integrations`, or set `RESEND_API_KEY` in Vercel. Press the test button.

Before the domain is verified, Resend delivers only from `onboarding@resend.dev` to the account's own address. Ask KU IT to allow mail from `medtech.co.ke`.

## Limits of the sign-in

- One shared password. Change it when anyone who has it leaves; that signs everyone out.
- Five wrong attempts from one address block it for 15 minutes. The count is kept per server instance, so add a Vercel Firewall rate limit on `/admin/login` if the address is attacked.
