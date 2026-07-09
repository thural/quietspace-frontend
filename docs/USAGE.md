# QuietSpace Frontend — Usage Guide

## Overview

QuietSpace is a social media platform designed for distraction-free interaction. This is the frontend application built with React 19, Vite, TypeScript, and Socket.IO.

---

## Prerequisites

- Node.js 20+
- npm
- Docker + Docker Compose (optional, for containerized deployment)

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_BACKEND_HOST` | `localhost` | Backend API host |
| `VITE_BACKEND_PORT` | `8080` | Backend API port |

These are used to construct the base URL `http://{VITE_BACKEND_HOST}:{VITE_BACKEND_PORT}/api/v1`.

In development, Vite reads them from the shell environment at dev/build time. In Docker, they must be passed as build args (see [Docker Deployment](#docker-deployment)).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open `http://localhost:5000` in your browser.

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `vite --port 5000` | Start development server with HMR |
| `build` | `tsc -b && vite build` | Type-check and build for production |
| `preview` | `vite preview` | Preview the production build locally |
| `test` | `jest` | Run all test suites |
| `test:watch` | `jest --watch` | Run tests in watch mode |
| `test:coverage` | `jest --coverage` | Run tests with coverage report |
| `lint` | `eslint .` | Lint all source files |
| `serve-json` | `json-server --watch db.json --port 4000` | Mock JSON API server |
| `watch` | `vite build --watch` | Rebuild on file changes |

---

## Project Structure

```
.github/workflows/ # GitHub Actions CI/CD pipeline
docs/               # Documentation
plans/              # Implementation plans
src/
├── api/            # API request functions, schemas (Zod), inferred types
├── components/     # React UI components
├── constants/      # API paths, params, and other constants
├── services/       # Data hooks, stores (Zustand), socket hooks
├── styles/         # JSS style definitions
├── types/          # TypeScript type definitions
├── utils/          # Utility functions (auth, date, fetch, etc.)
test/               # Jest test suites
docker/             # Dockerfile and docker-compose.yaml
```

---

## Development Workflow

### Start development server

```bash
npm run dev
```

The server runs on port 5000 with hot module replacement. Changes to source files are reflected immediately.

### Run tests

```bash
# Run all tests
npm test

# Run a specific test suite
npx jest test/utils/notificationUtils.test.ts

# Run with coverage
npm run test:coverage
```

### Type checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

Output goes to `./public/`.

---

## Docker Deployment

### Build and start

```bash
cd docker
docker compose up --build -d
```

The app is served at `http://localhost:5000`.

### Custom backend URL (build args)

To point the Docker build at a different backend, pass `VITE_BACKEND_HOST` and `VITE_BACKEND_PORT` as build args:

```bash
cd docker
docker compose build \
  --build-arg VITE_BACKEND_HOST=api.example.com \
  --build-arg VITE_BACKEND_PORT=8080
docker compose up -d
```

Or build the image directly:

```bash
docker build \
  --build-arg VITE_BACKEND_HOST=api.example.com \
  --build-arg VITE_BACKEND_PORT=8080 \
  -t thural/quietspace:frontend-custom \
  -f docker/Dockerfile .
```

### Stop

```bash
cd docker
docker compose down
```

### Rebuild after changes

```bash
cd docker
docker compose build --no-cache
docker compose up -d
```

### View logs

```bash
cd docker
docker compose logs -f
```

---

## CI/CD Pipeline

GitHub Actions workflow is defined in `.github/workflows/ci.yml`.

### Current status

The pipeline is **disabled** (manual trigger only) until the full CI/CD is implemented. See `docs/ci-cd-recommendations.md` for the planned roadmap and `plans/ci-cd-implementation.md` for the step-by-step implementation guide.

### How to trigger manually

1. Go to **Actions** tab in the GitHub repository
2. Select **CI/CD** workflow
3. Click **Run workflow** → **Run workflow**

### Pipeline stages

| Job | What it does |
|---|---|
| `quality` | ESLint + TypeScript type check |
| `test` | Jest with coverage, uploads `coverage/` artifact |
| `build` | `tsc -b && vite build`, uploads `public/` artifact |
| `docker` | Builds & pushes Docker image to Docker Hub |

### Required secrets

Configure in GitHub repo → Settings → Secrets and variables → Actions:

| Secret | Description |
|---|---|
| `DOCKER_USERNAME` | Docker Hub username |
| `DOCKER_PASSWORD` | Docker Hub password or access token |
| `VITE_BACKEND_HOST` | Backend host for Docker build (optional, default: `backend-service`) |
| `VITE_BACKEND_PORT` | Backend port for Docker build (optional, default: `8080`) |

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Browser shows blank page | Backend unreachable | Ensure `VITE_BACKEND_HOST` points to a running backend |
| `npm run dev` fails on port 5000 | Port in use | Kill the process using port 5000 or change the port in `vite.config.ts` |
| Tests fail with `import.meta.env` | Jest + Vite env mismatch | A pre-existing config limitation; run `npm run build` instead to verify |
| WebSocket connection fails | Backend not running or wrong URL | Verify the backend is up and `VITE_BACKEND_HOST` is correct |
