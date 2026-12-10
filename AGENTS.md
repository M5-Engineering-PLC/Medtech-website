# MedTech website: agent guide

This file is the instruction set for any person or agent working in this
repository, Codex and Claude alike. `CLAUDE.md` imports it, so there is one
guide, not two. Read `docs/BUILD_PLAN.md` before starting work. The rules below
are carried over from M5-Engineering-PLC/CDIE and M5-Engineering-PLC/INTERNAL.

## Why this repository exists

medtech.co.ke runs on WordPress and was compromised: casino spam links were
injected into every page. This repository replaces it with a Next.js site on
Vercel. Nothing from the old install is copied in: no theme, no plugin, no
PHP, no database dump, no uploads folder. Words are retyped from approved
copy, and photographs come from the new shoot or from originals checked by
hand.

## Source authority

| Question | Ask |
|---|---|
| What pages exist, what sits under what | The MedTech site map (Lucid), once it is made |
| Every headline, button label and FAQ | The MedTech Actual Copy document |
| Every figure on the homepage dashboard | The Figures tab of the MedTech content sheet, one source per number |
| Stack, contract, branches, gates | `docs/BUILD_PLAN.md` |

If two sources disagree, do not pick one quietly. Record the conflict in
`docs/BUILD_PLAN.md` and raise it.

## Claim safety

- Never invent a date, a fee, a figure, a person, a cohort, a partner, a
  prototype, an outcome or a testimonial.
- A figure on the dashboard shows only with a named source and an as-of date.
  A missing figure is left out, never estimated.
- A fact marked `[TBD]` stays in the record's `pending` array and renders as an
  honest gap pointing at an enquiry.
- An action button exists only where its destination is live. No closed call
  is ever shown as the main action.
- A partner logo appears only with that partner's permission. A person's
  photograph appears only with their consent.
- Editorial notes such as "photo pending" are never website copy.

## Code rules

- Next.js App Router, TypeScript strict, Tailwind CSS v4.
- `app/` composes sections and declares no styles of its own.
- No component imports from `content/` directly. Routes read data and pass it
  down as props.
- No hex value, font stack or spacing number outside `app/globals.css`.
- No component file over 150 lines.
- Server components by default. `"use client"` only for state, event handlers
  or browser APIs.
- Every image goes through `next/image` with a real `sizes` value. Only the
  hero image gets `priority`.
- The 3D tour loads only when a visitor asks for it, and has a photo
  alternative.
- Next.js 16: `params` and `searchParams` are promises and must be awaited.

## Security

- Never commit a credential. Every secret is listed in
  `docs/SECRETS_CHECKLIST.md` with its owner and where it is set.
- Security headers live in `next.config.ts` and are not removed.
- `/admin` is `noindex`, and sign-in is on before the site is public.
- Forms carry a honeypot and a rate limit.

## Plain-text file style

Files with a `.txt` or `.md` extension are often pasted into email.

- No asterisk, underscore or bold emphasis.
- Bullets use `-`.
- Headings and tables are real structure. Keep them.
- Backticks only for literals: a path, a command, an identifier.

## Branches

Follow `BRANCHING.md`. In short:

- `main` is the only long-lived branch. Changes reach it by pull request or
  direct push. No named approver is required.
- Name branches `type/short-topic`, for example `feat/home-dashboard`.
- One agent, one branch, one lane. No two open branches edit the same file.
- Large binaries, such as raw photo shoots, go in GitHub Releases or Drive,
  never in a branch.

## Checks before you hand work back

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
