---
trigger: model_decision
description: "Apply whenever creating branches, PR descriptions, changelogs, release notes, or GitHub workflows."
---

# GitHub & Release Workflow Rules

## Trunk-Based Workflow

- Solo trunk-based development: `main` is always production and auto-deploys to Cloudflare Pages (Gear 1) or Cloudflare Workers (Gear 2), with isolated PR preview URLs (`X-Robots-Tag: noindex, nofollow`).
- Work in short-lived branches (`feat/*`, `fix/*`, `chore/*`) → open PR → **Squash & Merge** → delete branch immediately after merge.

## Commit & Tag Conventions

- Enforce strict **Conventional Commits**:
  - `feat:` new capability or user-facing feature
  - `fix:` bug fix
  - `refactor:` internal restructuring with no behavior change
  - `docs:` documentation updates
  - `chore:` tooling, dependencies, CI, or maintenance
- Use semantic stage tags for releases:
  - Alpha: `v0.1.0-alpha.1`
  - Beta: `v0.1.0-beta.1`
  - General Availability: `v1.0.0`

## Agent Git Boundary

- Never run `git commit`, `git push`, `git tag`, or release commands autonomously.
- Draft PR descriptions, commit messages, and changelog entries as text for the user to review and execute.
