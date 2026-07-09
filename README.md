# QuietSpace — Social Media Without the Distraction

## Overview

QuietSpace is a user-friendly, privacy-focused social media application designed for meaningful digital interactions through a minimalist and intuitive interface. Built with modern web technologies, the platform prioritizes user experience, performance, and developer extensibility.

## Key Features

### User Experience
- **Secure Authentication**: Token-based registration and login with JWT access/refresh tokens
- **Responsive Design**: Responsive UI supporting multiple device sizes
- **Dark Mode**: Intelligent theme switching with user preferences persistence

### Communication Capabilities
- **Feed Management**: Create, edit, and delete posts with text, poll, and image support
- **Real-Time Updates**: Socket.IO-based chat and notifications with event-driven updates
- **Infinite Scrolling**: Efficient data loading using cursor-based pagination

## Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript 5.5 |
| **State** | Zustand + TanStack Query v5 |
| **UI** | Mantine UI v7.7 + React-JSS |
| **Real-Time** | Socket.IO |
| **Validation** | Zod |
| **Build** | Vite 5.4 + ESLint 9 |
| **Test** | Jest + ts-jest |
| **Auth** | Custom JWT (access + refresh tokens) |
| **Container** | Docker + Nginx (multi-stage build) |

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5000`.

## Project Structure

```
.github/workflows/   # GitHub Actions CI/CD pipeline
docs/                # Documentation
plans/               # Implementation plans
src/
├── api/             # API queries, requests, and Zod schemas
├── components/      # React UI components
├── constants/       # API paths and configuration
├── pages/           # Route-based page components (auth, chat, feed, etc.)
├── services/        # Data, hooks, socket, and Zustand stores
├── styles/          # JSS style definitions
├── types/           # TypeScript type definitions
└── utils/           # Utility functions (auth, date, fetch, etc.)
test/                # Jest test suites
docker/              # Dockerfile and docker-compose.yaml
nginx.conf           # Nginx configuration for production deployment
db.json              # Mock data for json-server
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run watch` | Vite build in watch mode |
| `npm test` | Run all test suites |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run serve-json` | Start json-server with mock data |
| `npm run lint` | Lint all source files |
| `npm run preview` | Preview production build locally |

## Documentation

Comprehensive guides are available in `docs/`:

- [Getting Started](docs/getting-started.md) — prerequisites, quick start
- [Development](docs/development.md) — env vars, scripts, workflow, troubleshooting
- [Deployment](docs/deployment.md) — Docker, CI/CD pipeline, secrets

## Docker

```bash
cd docker
docker compose up --build -d
```

See the [deployment guide](docs/deployment.md) for custom backend URLs and build args.

## CI/CD

GitHub Actions workflow runs lint, type-check, tests, production build, and Docker push. Currently set to manual trigger. See [deployment guide](docs/deployment.md) for details.

## Prerequisites

- Node.js 20+
- npm
- Docker + Docker Compose (optional)

## Contributing

- Follow existing code style
- Maintain TypeScript type safety
- Add or update tests for new functionality
- Run `npm run lint` before submitting

## Contact

Reach out via GitHub issues or discussions for queries, bug reports, or feature requests.
