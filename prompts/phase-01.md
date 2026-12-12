# Phase 1 — Foundation

## Objective
Deliver responsive shell, design system, theme engine, ne/en i18n, content schema/validator, local storage, unverified seed data, tests and CI.

## Read first
CLAUDE.md, docs/PROGRESS.md, docs/MASTER_PLAN.md, docs/ARCHITECTURE.md, docs/CONTENT_FORMAT.md.

## Tasks
Implement the smallest usable shell. No unverified content may be shown to children. Seed vowels, consonants, digits 0–9 and 30 starter words with verified:false/reviewer:null. No external runtime requests or dependencies.

## Required tests
Node built-in tests; content validation; licence/dependency check; language/theme/storage smoke tests. Report tests not run.

## Definition of done
All Phase 1 files committed; tests pass; unverified content hidden; documentation and CI current; no later phase started.

## Stop and report
Update PROGRESS.md, CHANGELOG.md and DECISIONS.md. Stop and report completed work, tests, review status, blockers and next phase.
