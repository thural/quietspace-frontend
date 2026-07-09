# CI/CD Recommendations — QuietSpace Frontend

## Current Maturity: 2.5 / 5

Baseline CI is functional (lint, type-check, test, build, push Docker image) but lacks automation, security, and reliability features expected in a production-grade pipeline.

---

## Recommended Improvements (Priority-Ordered)

### P0 — High Impact, Low Effort

| # | Improvement | Why |
|---|---|---|
| 1 | **Dependabot config** | Auto-creates PRs for outdated/malicious deps. Minutes to set up. |
| 2 | **Concurrency control** | Cancels stale workflow runs on the same branch, saving minutes and runner quota. |
| 3 | **`actions/cache` between jobs** | Caches `node_modules` and Vite's transform cache so `npm ci` isn't repeated in every job. |
| 4 | **`workflow_dispatch` trigger** | Allows manually triggering a build/deploy from the GitHub UI — essential for ad-hoc releases. |
| 5 | **Job timeouts** | Prevents jobs from running indefinitely (e.g., stalled test). |

### P1 — Security & Quality Gates

| # | Improvement | Why |
|---|---|---|
| 6 | **`trivy` vulnerability scan** | Scans the built Docker image for CVEs before pushing. Industry standard for container security. |
| 7 | **Commit message linting** | Enforces conventional commits (`feat:`, `fix:`, `ci:`, etc.) for auto-changelog and semantic releases. |
| 8 | **Branch protection rules** | Requires CI checks to pass before merge. Blocks direct pushes to `monolith-web`. |

### P2 — Reliability & Performance

| # | Improvement | Why |
|---|---|---|
| 9 | **Matrix Node.js testing** | Tests across Node 18, 20, 22 to catch compatibility issues early. |
| 10 | **Test sharding** | Splits test suites across parallel workers for faster feedback. |
| 11 | **Smoke test on Docker image** | Spins up the built nginx container and curls it to verify it serves correctly. |

### P3 — Automation & Observability

| # | Improvement | Why |
|---|---|---|
| 12 | **Semantic release / auto-tag** | Automatically bumps version, creates git tag, and publishes GitHub Release on merge to main. |
| 13 | **Deployment stage** | SSH into VPS or trigger k8s rollout after successful Docker push. |
| 14 | **Status badges in README** | Shows build/test/coverage status at a glance. |
| 15 | **Slack/Discord notifications** | Alerts the team on pipeline failures. |

---

## Suggested Phasing

| Phase | Items | Timeline |
|---|---|---|
| **Phase 1 — Quick wins** | Dependabot, concurrency, caching, workflow_dispatch, timeouts | Now |
| **Phase 2 — Security** | Trivy scan, commit linting, branch protection | Next sprint |
| **Phase 3 — Resilience** | Matrix testing, test sharding, smoke test | Next sprint |
| **Phase 4 — Maturity** | Semantic release, deployment, badges, notifications | Future |

---

## Secrets Inventory

| Secret | Used by | Required? |
|---|---|---|
| `DOCKER_USERNAME` | Docker push | Yes |
| `DOCKER_PASSWORD` | Docker push | Yes |
| `VITE_BACKEND_HOST` | Build arg for frontend env | Optional (default: `backend-service`) |
| `VITE_BACKEND_PORT` | Build arg for frontend env | Optional (default: `8080`) |
| `DEPLOY_HOST` | Deployment job (future) | Future |
| `DEPLOY_SSH_KEY` | Deployment job (future) | Future |
