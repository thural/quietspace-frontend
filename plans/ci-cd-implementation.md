# CI/CD Implementation Plan — QuietSpace Frontend

Based on `docs/ci-cd-recommendations.md`. Implements Phase 1–4 incrementally.

---

## Phase 1 — Quick Wins

### 1.1 Dependabot

**File:** `.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 10
  - package-ecosystem: docker
    directory: /docker
    schedule:
      interval: weekly
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```

**Action:** Create file. Dependabot will start sending PRs on next schedule run.

---

### 1.2 Concurrency Control

**Edit:** `.github/workflows/ci.yml` — add at top level:

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

**Result:** If you push while a previous run is still running on the same branch, GitHub cancels the old one automatically.

---

### 1.3 Cross-Job Caching

**Edit:** `.github/workflows/ci.yml` — add a `actions/cache` step to the `quality`, `test`, and `build` jobs:

```yaml
      - uses: actions/cache@v4
        with:
          path: |
            node_modules
            .vite
          key: ${{ runner.os }}-node-${{ hashFiles('package-lock.json') }}
          restore-keys: |
            ${{ runner.os }}-node-
```

**Result:** Subsequent jobs skip `npm install` entirely (or hit a partial cache). CI time drops ~40%.

---

### 1.4 Manual Trigger

**Edit:** `.github/workflows/ci.yml` — add to the `on:` block:

```yaml
  workflow_dispatch:
    inputs:
      tag:
        description: Docker image tag (default: latest)
        required: false
        default: latest
```

**Result:** A "Run workflow" button appears in the GitHub Actions tab for manual deployments.

---

### 1.5 Job Timeouts

**Edit:** `.github/workflows/ci.yml` — add `timeout-minutes` to every job:

```yaml
jobs:
  quality:
    timeout-minutes: 10
    ...
  test:
    timeout-minutes: 15
    ...
  build:
    timeout-minutes: 10
    ...
  docker:
    timeout-minutes: 20
    ...
```

---

## Phase 2 — Security

### 2.1 Trivy Vulnerability Scan

**Edit:** `.github/workflows/ci.yml` — add step to the `docker` job before push:

```yaml
      - name: Scan Docker image for CVEs
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: thural/quietspace:frontend-${{ github.sha }}
          format: table
          exit-code: 1
          severity: HIGH,CRITICAL
```

**Result:** Blocks the Docker push if the image has high/critical CVEs.

---

### 2.2 Commit Linting

**Option A — Simple:** Add `lint` job step that checks the commit message on PR.

**Option B — Full:** Use `commitlint` + `husky` for local hooks + GitHub Action.

**Recommended (Option A):** Add to the `quality` job:

```yaml
      - name: Validate commit messages
        uses: wagoid/commitlint-github-action@v6
```

**Requires:** `commitlint.config.js` at repo root (e.g., `module.exports = {extends: ['@commitlint/config-conventional']}`).

---

### 2.3 Branch Protection

**Not a file change** — configure in GitHub repo → Settings → Branches → Add rule:

| Setting | Value |
|---|---|
| Branch name pattern | `monolith-web` |
| Require a pull request before merging | ✅ |
| Require status checks to pass | ✅ |
| Status checks | `quality`, `test`, `build` |
| Require branches to be up to date | ✅ |
| Include administrators | ✅ (recommended) |

---

## Phase 3 — Resilience

### 3.1 Matrix Testing

**Edit:** `ci.yml` — add `strategy.matrix` to the `test` job:

```yaml
test:
  strategy:
    matrix:
      node-version: [18, 20, 22]
  steps:
    - uses: actions/setup-node@v4
      with:
        node-version: ${{ matrix.node-version }}
        cache: npm
    - run: npm ci
    - run: npm test
```

**Note:** Combine with caching — cache key must include the Node version.

---

### 3.2 Test Sharding

**Edit:** Use Jest's `--shard` option:

```yaml
test:
  strategy:
    matrix:
      shard: [1, 2, 3]
  steps:
    - run: npm test -- --shard=${{ matrix.shard }}/3
```

**Requires:** Jest >= 28, and enough test files to benefit from sharding.

---

### 3.3 Smoke Test on Docker Image

**Edit:** Add step to `docker` job after build, before push:

```yaml
      - name: Smoke test the built image
        run: |
          docker run -d --name smoke-test -p 8081:80 thural/quietspace:frontend-${{ github.sha }}
          sleep 3
          curl -f http://localhost:8081 || exit 1
          docker stop smoke-test && docker rm smoke-test
```

**Result:** Catches broken nginx config or missing static files before pushing to registry.

---

## Phase 4 — Maturity

### 4.1 Semantic Release / Auto-Tag

**Setup:**
1. Install `semantic-release` + plugins
2. Add `release` job to `ci.yml`:
   ```yaml
   release:
     if: github.ref == 'refs/heads/monolith-web'
     runs-on: ubuntu-latest
     needs: [docker]
     steps:
       - uses: actions/checkout@v4
       - uses: cycjimmy/semantic-release-action@v4
         with:
           extra_plugins: |
             @semantic-release/changelog
             @semantic-release/git
         env:
           GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
   ```

**Requires:** Conventional commit messages (see 2.2) and a `release.config.js` file.

---

### 4.2 Deployment Stage

**Option A—SSH into VPS:**

```yaml
deploy:
  if: github.event_name == 'push' && github.ref == 'refs/heads/monolith-web'
  runs-on: ubuntu-latest
  needs: [docker]
  steps:
    - uses: appleboy/ssh-action@v1
      with:
        host: ${{ secrets.DEPLOY_HOST }}
        username: ${{ secrets.DEPLOY_USER }}
        key: ${{ secrets.DEPLOY_SSH_KEY }}
        script: |
          docker pull thural/quietspace:frontend-latest
          docker stop quietspace-frontend || true
          docker rm quietspace-frontend || true
          docker run -d --name quietspace-frontend -p 5000:80 thural/quietspace:frontend-latest
```

**Option B—Kubernetes:** Use `kubectl` with a kubeconfig secret to update the deployment image.

---

### 4.3 Status Badges

Add to `README.md`:

```markdown
![CI/CD](https://github.com/thural/QuietSpace-Frontend/actions/workflows/ci.yml/badge.svg)
![Coverage](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/...)
```

**Note:** Coverage badge requires a third-party service (Coveralls, Codecov, or a self-hosted endpoint).

---

### 4.4 Slack / Discord Notifications

Add step to critical jobs (e.g., `docker`, `deploy`):

```yaml
      - uses: rtCamp/action-slack-notify@v2
        if: failure()
        env:
          SLACK_WEBHOOK: ${{ secrets.SLACK_WEBHOOK }}
          SLACK_MESSAGE: 'CI/CD pipeline failed on ${{ github.ref }}'
```

---

## Implementation Order

| Step | Changes | Est. time |
|---|---|---|
| 1. Dependabot | New file: `.github/dependabot.yml` | 5 min |
| 2. Concurrency | 3 lines in `ci.yml` | 2 min |
| 3. Caching | 8 lines in `ci.yml` | 5 min |
| 4. Manual trigger + timeouts | 5 lines in `ci.yml` | 3 min |
| 5. Trivy scan | 6 lines in `ci.yml` | 5 min |
| 6. Commit linting | New file + action | 10 min |
| 7. Smoke test | 5 lines in `ci.yml` | 5 min |
| 8. Matrix testing | 5 lines in `ci.yml` | 5 min |
| 9. Branch protection | GitHub UI only | 3 min |
| 10. Semantic release | Config file + job | 15 min |
| 11. Deployment | SSH action in `ci.yml` | 10 min |
| 12. Notifications | 5 lines in `ci.yml` | 5 min |

**Total: ~70 min incremental work.**

---

## Verification

After each phase, verify by:

1. Pushing a commit to a feature branch and opening a PR
2. Confirming all expected checks run and pass
3. Merging and watching the `docker` job trigger
4. For deployment: confirming the VPS pulls and serves the new image
