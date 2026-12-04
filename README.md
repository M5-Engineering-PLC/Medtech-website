# MedTech website

The public website of the MedTech Accelerator at Kenyatta University,
rebuilt on Next.js and Vercel to replace the compromised WordPress site at
medtech.co.ke.

The build follows the pattern of M5-Engineering-PLC/CDIE, which serves
cdie.co.ke.

## Status

Planning. The app is not scaffolded yet. Read these first:

- `AGENTS.md`: the working rules for people and agents.
- `BRANCHING.md`: the M5 branch rules.
- `docs/BUILD_PLAN.md`: the goals, the stack, the phases and the gates.
- `docs/RESOURCES_CHECKLIST.md`: every account, input and person the build needs.
- `docs/SECRETS_CHECKLIST.md`: every credential, its owner and where it is set.

## Safeguards on main

- `.github/CODEOWNERS`: nenemwaniki reviews every change.
- `.github/workflows/main-guard.yml`: a push to main that nenemwaniki did not make
  or approve is moved to a branch and main is reset.
- `.github/workflows/ci.yml`: lint, typecheck, tests and build on every pull
  request.
- `scripts/protect-main.sh`: the CDIE ruleset (pull request, passing checks, no
  force push, no deletion). GitHub only offers rulesets on a private repository
  on a paid plan (GitHub Team), so on the current free plan main-guard is the
  protection in force. Run the script if the organisation upgrades.
