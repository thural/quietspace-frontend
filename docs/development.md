# Development — QuietSpace Frontend

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_BACKEND_HOST` | `localhost` | Backend API host |
| `VITE_BACKEND_PORT` | `8080` | Backend API port |

These are used to construct the base URL `http://{VITE_BACKEND_HOST}:{VITE_BACKEND_PORT}/api/v1`.

In development, Vite reads them from the shell environment at dev/build time. In Docker, they must be passed as build args (see [deployment guide](deployment.md)).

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

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Browser shows blank page | Backend unreachable | Ensure `VITE_BACKEND_HOST` points to a running backend |
| `npm run dev` fails on port 5000 | Port in use | Kill the process using port 5000 or change the port in `vite.config.ts` |
| Tests fail with `import.meta.env` | Jest + Vite env mismatch | A pre-existing config limitation; run `npm run build` instead to verify |
| WebSocket connection fails | Backend not running or wrong URL | Verify the backend is up and `VITE_BACKEND_HOST` is correct |
