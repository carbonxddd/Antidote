# Antidote Verification Results

> Auto-generated from real `npm run verify:judge` execution (`scripts/verify-claims.ts`). Never hand-edit counts.

## Summary

| Step | Status | Counts | Duration |
| --- | --- | --- | --- |
| Typecheck (strict) | PASS | 0 errors | 2849ms |
| Lint (oxlint) | PASS | 71 files clean | 202ms |
| Unit tests | PASS | 80/80 passed | 7083ms |
| Clinical accuracy benchmark | PASS | 27/30 (90%) | 0ms |
| Production build | PASS | 53 PWA entries | 5102ms |
| Preview-server smoke test | PASS | 2/2 endpoints | 562ms |
| E2E tests (Playwright + axe) | PASS | 9/9 passed | 180431ms |
| MCP tests (stdio + HTTP) | PASS | 4/4 passed | 4124ms |
| Claims check | PASS | README & docs OK | 635ms |
| Clinical regression tests | PASS | 7/7 passed | 837ms |

## Clinical Accuracy Benchmark (30 Offline Cases)

- **Overall accuracy**: 27/30 (90%)
- **Core suite**: 15/16 (94%)
- **Unseen FDA Holdout**: 12/14 (86%)
- **Dangerous caught as Danger**: 19/20
- **Dangerous shown as Clear**: 0/20
- **No-risk regimens cleared cleanly**: 6/6

### Honest Benchmark Misses

- `bench-edge-warfarin-cranberry` — Expected **Caution**, got **Unverified**: Offline limitation: substance not in local formulary — conservatively flagged as Unverified (safe-fail; live FDA check required).
- `holdout-fluoxetine-tramadol` — Expected **Danger**, got **Caution**: Partial match (under-graded): flagged as Caution instead of Danger (Fluoxetine + Tramadol: Serotonin Syndrome & Seizure Risk).
- `holdout-digoxin-amiodarone` — Expected **Caution**, got **Danger**: Conservative over-grade: flagged as Danger instead of Caution (Digoxin + Amiodarone: Severe Digoxin Toxicity Risk).
