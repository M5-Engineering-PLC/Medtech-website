# MedTech website: credentials and secrets checklist

Status: checklist. No value in this file is a secret. Every value is set in
Vercel or in GitHub, never committed. Adapted from the CDIE checklist.

## Where secrets live

| Place | Holds | Who sets it |
|---|---|---|
| Vercel project, Environment Variables | Everything the running site reads | The deployer, with the owner of each account |
| GitHub repository, Settings, Secrets and variables, Actions | The Google values and `CMS_PUSH_TOKEN` for the sync workflow | A repository admin |
| `.env.local` on a developer machine | Any of the above, for a dev server. Git-ignored. | Each developer |

## The checklist

| Go-live | Name | Unlocks | Owner |
|---|---|---|---|
| Yes | `VERCEL_TOKEN` (GitHub Actions secret) | The Vercel deploy workflow: a preview per pull request, production on main. Make it at vercel.com/account/tokens, scoped to the nenemwaniki's projects team | nenemwaniki |
| Yes | `NEXT_PUBLIC_SITE_URL` | Canonical links, share cards, robots, sitemap | Deployer |
| Yes | `ADMIN_AUTH=on`, `ADMIN_PASSWORD` | Sign-in on `/admin` | MedTech programme lead |
| Yes | One contact-form provider | The contact form sends | Owner of the receiving inbox |
| Yes | `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` | Dashboard figures and content come from the sheet | Owner of the MedTech Drive folder |
| No | `GITHUB_TOKEN`, `CMS_PUSH_TOKEN` | Instant snapshot sync after a dashboard save | Repository admin |
| No | `VERCEL_ANALYTICS_*` | Visitor counts inside the admin overview | Deployer |

## Rules

- No secret is ever committed. `.env.local` and `.data` are git-ignored.
- One named owner per credential, so rotation has a person.
- Rotate `ADMIN_PASSWORD` when anyone with it leaves the team.
- Every password of the old WordPress install, its hosting panel, FTP and
  database is treated as compromised. None is reused here.
- The Google sheet and service account live in a MedTech-owned Drive, not a
  personal account, so they outlive any one person.
