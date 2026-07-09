# Deployment — QuietSpace Frontend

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
