# QuietSpace Frontend — Documentation

This guide has been split into topic-specific pages:

| Guide | Contents |
|---|---|
| [Getting Started](getting-started.md) | Overview, prerequisites, quick start |
| [Development](development.md) | Env vars, scripts, project structure, dev workflow, troubleshooting |
| [Deployment](deployment.md) | Docker, CI/CD pipeline, secrets |

## Quick Links

- **Prerequisites:** Node.js 20+, npm
- **Start dev server:** `npm install` → `npm run dev` → `http://localhost:5000`
- **Build:** `npm run build` → `./public/`
- **Docker:** `cd docker && docker compose up --build -d`
- **CI/CD:** `.github/workflows/ci.yml` (manual trigger only)
